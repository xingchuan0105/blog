#!/usr/bin/env python3
"""Generate a clean, royalty-free minimal editorial lo-fi/electronic BGM bed (104 BPM).

Uses pure Python circular-buffer synthesis (zero external Python deps) + FFmpeg mastering.
"""
import argparse
import math
import os
import subprocess
import tempfile
import wave
from array import array
from pathlib import Path

SR = 48000
BPM = 104.0
BEAT_SEC = 60.0 / BPM
BAR_SEC = BEAT_SEC * 4.0
BARS = 16
LOOP_SAMPLES = round(SR * BAR_SEC * BARS)


def add_rhodes_note(buf_l, buf_r, start_s: float, dur_s: float, freq: float, amp: float, pan: float = 0.0):
    n0 = int(start_s * SR)
    n_len = int((dur_s + 0.65) * SR)
    gain_l = amp * math.sqrt(0.5 * (1.0 - pan))
    gain_r = amp * math.sqrt(0.5 * (1.0 + pan))
    w1 = 2.0 * math.pi * freq / SR
    w2 = 2.0 * math.pi * (freq * 2.0) / SR
    w3 = 2.0 * math.pi * (freq * 3.0) / SR
    attack_n = max(1, int(0.018 * SR))

    for i in range(n_len):
        t = i / SR
        if i < attack_n:
            env = i / attack_n
        elif t < dur_s:
            env = math.exp(-(t - 0.018) * 1.15)
        else:
            env = math.exp(-(dur_s - 0.018) * 1.15) * math.exp(-(t - dur_s) * 7.5)
        if env < 1e-4:
            continue
        # Warm electric piano tone: strong fundamental + gentle bell 2nd/3rd harmonics that decay faster
        bell = math.exp(-t * 5.0)
        sig = (
            math.sin(w1 * i)
            + 0.22 * bell * math.sin(w2 * i)
            + 0.08 * bell * math.sin(w3 * i)
        ) * env
        idx = (n0 + i) % LOOP_SAMPLES
        buf_l[idx] += sig * gain_l
        buf_r[idx] += sig * gain_r


def add_sub_bass(buf_l, buf_r, start_s: float, dur_s: float, freq: float, amp: float):
    n0 = int(start_s * SR)
    n_len = int(dur_s * SR)
    w1 = 2.0 * math.pi * freq / SR
    w2 = 2.0 * math.pi * (freq * 2.0) / SR
    attack_n = max(1, int(0.015 * SR))
    for i in range(n_len):
        t = i / SR
        env = (i / attack_n) if i < attack_n else math.exp(-(t - 0.015) * 2.4)
        if t > dur_s - 0.05:
            env *= max(0.0, (dur_s - t) / 0.05)
        sig = (math.sin(w1 * i) + 0.18 * math.sin(w2 * i)) * env * amp
        idx = (n0 + i) % LOOP_SAMPLES
        buf_l[idx] += sig
        buf_r[idx] += sig


def add_soft_kick(buf_l, buf_r, start_s: float, amp: float):
    n0 = int(start_s * SR)
    n_len = int(0.18 * SR)
    phase = 0.0
    for i in range(n_len):
        t = i / SR
        f = 42.0 + 62.0 * math.exp(-t * 36.0)
        phase += 2.0 * math.pi * f / SR
        env = min(1.0, i / 120.0) * math.exp(-t * 17.0)
        sig = math.sin(phase) * env * amp
        idx = (n0 + i) % LOOP_SAMPLES
        buf_l[idx] += sig
        buf_r[idx] += sig


def add_soft_tick(buf_l, buf_r, start_s: float, amp: float, pan: float, seed: int):
    n0 = int(start_s * SR)
    n_len = int(0.045 * SR)
    gain_l = amp * (1.0 - pan * 0.4)
    gain_r = amp * (1.0 + pan * 0.4)
    prev = 0.0
    x = (seed * 1664525 + 1013904223) & 0xFFFFFFFF
    for i in range(n_len):
        t = i / SR
        x = (x * 1664525 + 1013904223) & 0xFFFFFFFF
        noise = ((x >> 16) / 32768.0) - 1.0
        # Gentle high-pass + smooth damping
        hp = noise - prev * 0.65
        prev = noise
        env = min(1.0, i / 48.0) * math.exp(-t * 75.0)
        sig = hp * env
        idx = (n0 + i) % LOOP_SAMPLES
        buf_l[idx] += sig * gain_l
        buf_r[idx] += sig * gain_r


def build_bgm(out_mp3: Path, total_sec: float = 180.0):
    buf_l = [0.0] * LOOP_SAMPLES
    buf_r = [0.0] * LOOP_SAMPLES

    # 8-bar progression repeated twice across 16 bars: Am9 -> Fmaj7 -> Dm9 -> Em7
    chords = [
        (55.00, [220.00, 261.63, 329.63, 392.00, 493.88]),  # Am9
        (43.65, [174.61, 220.00, 261.63, 329.63, 440.00]),  # Fmaj7
        (36.71, [146.83, 220.00, 261.63, 329.63, 392.00]),  # Dm9
        (41.20, [164.81, 246.94, 293.66, 392.00, 440.00]),  # Em7
    ]

    for bar in range(BARS):
        bar_t = bar * BAR_SEC
        bass_f, notes = chords[(bar // 2) % len(chords)]

        # Soft chord swell on beat 1 of every odd/even bar
        if bar % 2 == 0:
            for k, nf in enumerate(notes):
                pan = -0.35 + 0.7 * (k / max(1, len(notes) - 1))
                add_rhodes_note(buf_l, buf_r, bar_t + k * 0.015, BAR_SEC * 1.85, nf, 0.085, pan=pan)
        else:
            # Gentle melodic top-voice arpeggio on second bar of each chord
            arp_idx = [2, 4, 3, 2]
            for beat_i, ni in enumerate(arp_idx):
                if (bar // 2) % 2 == 1 and beat_i == 2:
                    continue
                add_rhodes_note(
                    buf_l, buf_r,
                    bar_t + (beat_i + 0.5) * BEAT_SEC,
                    BEAT_SEC * 1.2,
                    notes[ni],
                    0.065,
                    pan=0.22 if beat_i % 2 == 0 else -0.22,
                )

        # Warm sub bass pulse on beats 1 and 3
        add_sub_bass(buf_l, buf_r, bar_t, BEAT_SEC * 1.75, bass_f, 0.16)
        add_sub_bass(buf_l, buf_r, bar_t + 2.0 * BEAT_SEC, BEAT_SEC * 1.5, bass_f * 1.5 if bar % 4 == 3 else bass_f, 0.12)

        # Minimal documentary drum pulse: soft kick on 1 & 3, subtle rim/tick on 2 & 4 + light 8ths in bars 8..15
        add_soft_kick(buf_l, buf_r, bar_t, 0.24)
        add_soft_kick(buf_l, buf_r, bar_t + 2.0 * BEAT_SEC, 0.20)
        add_soft_tick(buf_l, buf_r, bar_t + 1.0 * BEAT_SEC, 0.055, -0.15, bar * 10 + 1)
        add_soft_tick(buf_l, buf_r, bar_t + 3.0 * BEAT_SEC, 0.055, 0.15, bar * 10 + 2)
        if bar >= 8:
            for sub in range(8):
                if sub % 2 == 1:
                    add_soft_tick(buf_l, buf_r, bar_t + sub * 0.5 * BEAT_SEC, 0.025, 0.22 if sub % 4 == 1 else -0.22, bar * 20 + sub)

    # Normalize safely before writing 16-bit WAV
    peak = max(1e-6, max(max(abs(v) for v in buf_l), max(abs(v) for v in buf_r)))
    scale = 0.78 * 32767.0 / peak
    pcm = array("h")
    for i in range(LOOP_SAMPLES):
        pcm.append(int(max(-32767, min(32767, buf_l[i] * scale))))
        pcm.append(int(max(-32767, min(32767, buf_r[i] * scale))))

    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_wav = Path(tmp.name)
    try:
        with wave.open(str(tmp_wav), "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(pcm.tobytes())

        subprocess.run([
            "ffmpeg", "-y",
            "-stream_loop", "-1",
            "-i", str(tmp_wav),
            "-t", f"{total_sec:.2f}",
            "-af", "lowpass=f=4200,highpass=f=35,aecho=0.8:0.7:40:0.16,loudnorm=I=-19:TP=-2:LRA=6",
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(out_mp3),
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()
    print(f"Generated BGM: {out_mp3} ({total_sec:.0f}s @ {BPM:.0f} BPM)")


def main():
    ap = argparse.ArgumentParser(description="Synthesize royalty-free 104 BPM editorial BGM")
    ap.add_argument("--out", default="/home/chuan/blog/assets/bgm/editorial-pulse-104bpm.mp3")
    ap.add_argument("--dur", type=float, default=180.0)
    args = ap.parse_args()
    build_bgm(Path(args.out), args.dur)


if __name__ == "__main__":
    main()
