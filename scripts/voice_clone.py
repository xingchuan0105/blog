#!/usr/bin/env python3
"""Manage Alibaba Bailian (DashScope) personal voice cloning via HTTP API.

Credentials are read from ~/.config/blog-publish.env or
/home/chuan/context-osv6/avrag-rs/.env (never stored in repo).
"""
import argparse
import base64
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import requests


def load_env(path: Path):
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"\''))


def endpoint_url() -> str:
    ws = os.environ.get("DASHSCOPE_WORKSPACE_ID", "").strip()
    region = os.environ.get("DASHSCOPE_REGION", "cn-beijing").strip()
    if ws:
        return f"https://{ws}.{region}.maas.aliyuncs.com/api/v1/services/audio/tts/customization"
    if region == "ap-southeast-1":
        return "https://dashscope-intl.aliyuncs.com/api/v1/services/audio/tts/customization"
    return "https://dashscope.aliyuncs.com/api/v1/services/audio/tts/customization"


def call_api(payload: dict) -> dict:
    api_key = os.environ.get("DASHSCOPE_API_KEY", "").strip()
    if not api_key:
        print("Error: DASHSCOPE_API_KEY not found in environment or .env", file=sys.stderr)
        sys.exit(1)
    # Bypass local proxy for domestic DashScope API
    resp = requests.post(
        endpoint_url(),
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        json=payload,
        proxies={"http": None, "https": None},
        timeout=60,
    )
    if resp.status_code >= 400:
        print(f"HTTP {resp.status_code}: {resp.text}", file=sys.stderr)
        sys.exit(1)
    return resp.json()


def prepare_wav_data_uri(audio_path: Path, max_sec: float) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_wav = Path(tmp.name)
    try:
        cmd = [
            "ffmpeg", "-y", "-i", str(audio_path),
            "-t", str(max_sec),
            "-ac", "1", "-ar", "24000", "-sample_fmt", "s16",
            str(tmp_wav),
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        raw = tmp_wav.read_bytes()
        b64 = base64.b64encode(raw).decode("ascii")
        return f"data:audio/wav;base64,{b64}"
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()


def save_voice_to_user_env(voice_id: str, target_model: str):
    env_path = Path.home() / ".config" / "blog-publish.env"
    env_path.parent.mkdir(parents=True, exist_ok=True)
    lines = env_path.read_text(encoding="utf-8").splitlines() if env_path.exists() else []
    kv = {"BAILIAN_VOICE_ID": voice_id, "BAILIAN_TTS_MODEL": target_model}
    out = []
    seen = set()
    for line in lines:
        if "=" in line and not line.strip().startswith("#"):
            k = line.split("=", 1)[0].strip()
            if k in kv:
                out.append(f"{k}={kv[k]}")
                seen.add(k)
                continue
        out.append(line)
    for k, v in kv.items():
        if k not in seen:
            out.append(f"{k}={v}")
    env_path.write_text("\n".join(out).strip() + "\n", encoding="utf-8")
    os.chmod(env_path, 0o600)
    print(f"Saved BAILIAN_VOICE_ID & BAILIAN_TTS_MODEL to {env_path}")


def main():
    load_env(Path.home() / ".config" / "blog-publish.env")
    load_env(Path("/home/chuan/context-osv6/avrag-rs/.env"))

    ap = argparse.ArgumentParser(description="Manage personal cloned voice on Alibaba Bailian")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_en = sub.add_parser("enroll", help="Enroll a 10-20s clean voice sample")
    p_en.add_argument("--audio", required=True, help="Local clean voice file (.wav/.mp3/.m4a)")
    p_en.add_argument("--prefix", default="chuan", help="Alphanumeric prefix <=10 chars")
    p_en.add_argument("--model", default="cosyvoice-v3.5-plus",
                      help="cosyvoice-v3.5-plus | cosyvoice-v3-plus | qwen-audio-3.1-tts-plus")
    p_en.add_argument("--max-sec", type=float, default=18.0, help="Trim sample to max seconds (3-30)")
    p_en.add_argument("--preprocess", action="store_true", help="Enable Bailian denoise (skip if studio clean)")
    p_en.add_argument("--save", action="store_true", help="Save resulting voice_id to ~/.config/blog-publish.env")

    p_ls = sub.add_parser("list", help="List enrolled voices")
    p_ls.add_argument("--prefix", default="")

    p_st = sub.add_parser("status", help="Query status of a voice_id")
    p_st.add_argument("--voice-id", required=True)

    args = ap.parse_args()

    if args.cmd == "enroll":
        src = Path(args.audio).resolve()
        if not src.exists():
            print(f"Error: {src} not found", file=sys.stderr)
            sys.exit(1)
        data_uri = prepare_wav_data_uri(src, args.max_sec)
        payload = {
            "model": "voice-enrollment",
            "input": {
                "action": "create_voice",
                "target_model": args.model,
                "prefix": args.prefix[:10],
                "audio": data_uri,
                "language_hints": ["zh"],
                "max_prompt_audio_length": min(30.0, max(3.0, args.max_sec)),
                "enable_preprocess": bool(args.preprocess),
            },
        }
        res = call_api(payload)
        vid = (res.get("output") or {}).get("voice_id", "")
        print(json.dumps(res, ensure_ascii=False, indent=2))
        if vid and args.save:
            save_voice_to_user_env(vid, args.model)
    elif args.cmd == "list":
        inp = {"action": "list_voice", "page_index": 0, "page_size": 20}
        if args.prefix:
            inp["prefix"] = args.prefix
        res = call_api({"model": "voice-enrollment", "input": inp})
        print(json.dumps(res, ensure_ascii=False, indent=2))
    elif args.cmd == "status":
        res = call_api({"model": "voice-enrollment", "input": {"action": "query_voice", "voice_id": args.voice_id}})
        print(json.dumps(res, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
