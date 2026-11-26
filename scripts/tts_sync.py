#!/usr/bin/env python3
"""Audio-First (以音定画) TTS synthesis & storyboard synchronization.

Synthesizes per-scene narration using your enrolled Bailian cloned voice
(or dry-runs to estimate cost/timing), measures exact clip duration with ffprobe,
writes updated durations back into video/storyboard.json, rebuilds scene.html,
and stitches a master video/narration.wav track.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path


def load_env(path: Path):
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"\''))


def clean_for_tts(text: str) -> str:
    # Strip parenthetical remarks or markdown symbols that read awkwardly aloud
    t = re.sub(r'[`*_#>]', '', text)
    t = re.sub(r'\s+', ' ', t).strip()
    return t


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
        text=True,
    ).strip()
    return float(out)


def synthesize_scene(text: str, out_mp3: Path, model: str, voice_id: str, rate: float, hot_fix: dict):
    """Call DashScope Python SDK (via current python or `uv run --with dashscope`)."""
    helper = (
        "import os, json, sys, dashscope\n"
        "cfg = json.loads(sys.stdin.read())\n"
        "ws = os.environ.get('DASHSCOPE_WORKSPACE_ID', '').strip()\n"
        "region = os.environ.get('DASHSCOPE_REGION', 'cn-beijing').strip()\n"
        "kwargs = {'api_key': os.environ['DASHSCOPE_API_KEY'], 'region': region}\n"
        "if ws: kwargs['workspace'] = ws\n"
        "client = dashscope.Client(**kwargs)\n"
        "params = {'enable_aigc_tag': True}\n"
        "if cfg.get('hot_fix'): params['hot_fix'] = cfg['hot_fix']\n"
        "audio = client.audio.tts.synthesize(\n"
        "  cfg['text'], model=cfg['model'], voice=cfg['voice'],\n"
        "  format='mp3', sample_rate=24000, rate=cfg['rate'],\n"
        "  language_hints=['zh'], parameters=params\n"
        ")\n"
        "open(cfg['out'], 'wb').write(audio)\n"
    )
    payload = json.dumps({
        "text": text,
        "model": model,
        "voice": voice_id,
        "rate": rate,
        "hot_fix": hot_fix,
        "out": str(out_mp3),
    }, ensure_ascii=False)

    # Clear proxy vars for domestic DashScope endpoint
    env = dict(os.environ)
    for pk in ("HTTP_PROXY", "HTTPS_PROXY", "http_proxy", "https_proxy", "ALL_PROXY", "all_proxy"):
        env.pop(pk, None)

    try:
        __import__("dashscope")
        cmd = [sys.executable, "-c", helper]
    except ImportError:
        cmd = ["uv", "run", "--no-project", "--with", "dashscope", "python", "-c", helper]

    subprocess.run(cmd, input=payload, text=True, env=env, check=True)


def stitch_narration(scene_files: list, pad_sec: float, out_wav: Path):
    """Pad each scene mp3 with trailing silence and concat into 48kHz stereo WAV."""
    parts = []
    tmp_dir = out_wav.parent / "audio" / "_padded"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    list_file = tmp_dir / "concat.txt"
    lines = []
    for idx, (clip, target_dur) in enumerate(scene_files):
        seg = tmp_dir / f"seg_{idx:02d}.wav"
        subprocess.run([
            "ffmpeg", "-y", "-i", str(clip),
            "-af", f"apad=whole_dur={target_dur:.3f}",
            "-ar", "48000", "-ac", "2", str(seg),
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        lines.append(f"file '{seg}'")
    list_file.write_text("\n".join(lines) + "\n", encoding="utf-8")
    subprocess.run([
        "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file),
        "-c:a", "pcm_s16le", str(out_wav),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    load_env(Path.home() / ".config" / "blog-publish.env")
    load_env(Path("/home/chuan/context-osv6/avrag-rs/.env"))

    ap = argparse.ArgumentParser(description="Synthesize per-scene cloned voice & sync storyboard durations")
    ap.add_argument("--post", required=True, help="Post directory (e.g. posts/2026-11-13-...)")
    ap.add_argument("--voice-id", default=os.environ.get("BAILIAN_VOICE_ID", ""))
    ap.add_argument("--model", default=os.environ.get("BAILIAN_TTS_MODEL", "cosyvoice-v3.5-plus"))
    ap.add_argument("--rate", type=float, default=1.08, help="Speech rate (default 1.08 for crisp pacing)")
    ap.add_argument("--pad", type=float, default=0.5, help="Breathing pause added after each scene (seconds)")
    ap.add_argument("--dry-run", action="store_true", help="Inspect narration texts & char count without API call")
    args = ap.parse_args()

    post_dir = Path(args.post).resolve()
    sb_path = post_dir / "video" / "storyboard.json"
    if not sb_path.exists():
        print(f"Error: {sb_path} not found. Run scripts/init_bili_video.py first.", file=sys.stderr)
        sys.exit(1)

    sb = json.loads(sb_path.read_text(encoding="utf-8"))
    hot_fix = sb.get("hot_fix") or {}
    scenes = sb.get("scenes", [])
    narrations = []
    total_chars = 0
    for i, s in enumerate(scenes):
        raw_nar = s.get("narration") or "。".join(s.get("captions") or [])
        txt = clean_for_tts(raw_nar)
        narrations.append(txt)
        total_chars += len(txt)

    if args.dry_run:
        est_sec = round(total_chars / (4.3 * args.rate) + len(scenes) * args.pad, 1)
        print(f"=== DRY-RUN tts_sync ({len(scenes)} scenes, {total_chars} chars, ~{est_sec}s) ===")
        print(f"Model    : {args.model}")
        print(f"Voice ID : {args.voice_id or '(MISSING - run voice_clone.py enroll --save)'}")
        for i, txt in enumerate(narrations):
            print(f"  [{i:02d}] ({len(txt):3d}c) {txt}")
        return

    if not args.voice_id:
        print("Error: --voice-id or BAILIAN_VOICE_ID required. Enroll first with voice_clone.py.", file=sys.stderr)
        sys.exit(1)
    if not os.environ.get("DASHSCOPE_API_KEY"):
        print("Error: DASHSCOPE_API_KEY missing.", file=sys.stderr)
        sys.exit(1)

    audio_dir = post_dir / "video" / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    scene_files = []

    for i, (s, txt) in enumerate(zip(scenes, narrations)):
        clip = audio_dir / f"scene_{i:02d}.mp3"
        print(f"[{i:02d}/{len(scenes)-1:02d}] Synthesizing ({len(txt)} chars)...")
        synthesize_scene(txt, clip, args.model, args.voice_id, args.rate, hot_fix)
        dur = ffprobe_duration(clip)
        aligned_dur = round(dur + args.pad, 2)
        s["duration"] = aligned_dur
        s["narration"] = txt
        scene_files.append((clip, aligned_dur))
        print(f"    audio={dur:.2f}s -> scene duration={aligned_dur:.2f}s")

    sb_path.write_text(json.dumps(sb, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    narration_wav = post_dir / "video" / "narration.wav"
    stitch_narration(scene_files, args.pad, narration_wav)

    init_script = Path(__file__).resolve().parent / "init_bili_video.py"
    subprocess.run([sys.executable, str(init_script), "--post", str(post_dir)], check=True)
    print(f"Synced storyboard + scene.html + {narration_wav}")


if __name__ == "__main__":
    main()
