#!/usr/bin/env python3
"""Initialize Bilibili silent motion-graphics project (video/storyboard.json + video/scene.html)."""
import argparse
import json
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    yaml = None


SCENE_HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>Bilibili Motion Scene</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1920px; height: 1080px; overflow: hidden; background: #F4F1EA; }
  canvas { display: block; width: 1920px; height: 1080px; }
</style>
</head>
<body>
<canvas id="stage" width="1920" height="1080"></canvas>
<script>
const STORYBOARD = __STORYBOARD_JSON__;

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const W = 1920, H = 1080;

const PALETTE = {
  light: { bg: "#F4F1EA", grid: "rgba(24,26,31,0.06)", ink: "#181A1F", muted: "#5A606D", accent: "#D9381E", blue: "#1E56A0", card: "#FFFFFF", border: "#181A1F" },
  dark:  { bg: "#111317", grid: "rgba(244,241,234,0.06)", ink: "#F4F1EA", muted: "#9AA1AE", accent: "#FF5A36", blue: "#5B9BFF", card: "#1A1D24", border: "#353B48" }
};

const FONT = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", "Fira Code", monospace';

function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }
function clamp01(x) { return Math.max(0, Math.min(1, x)); }

// Compute cumulative timestamps
const scenes = [];
let cursor = 0;
for (const s of STORYBOARD.scenes) {
  const dur = Number(s.duration || 6);
  scenes.push({ ...s, start: cursor, end: cursor + dur, dur });
  cursor += dur;
}
window.__TOTAL_DURATION = cursor;

function drawGrid(pal) {
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  for (let x = 120; x < W; x += 120) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 120; y < H; y += 120) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // Top editorial rule
  ctx.fillStyle = pal.ink;
  ctx.fillRect(120, 72, W - 240, 2);
  ctx.font = `600 22px ${MONO}`;
  ctx.fillStyle = pal.muted;
  ctx.textAlign = "left";
  ctx.fillText(STORYBOARD.kicker || "FIELD NOTE // ANALYSIS", 120, 56);
  ctx.textAlign = "right";
  ctx.fillText(STORYBOARD.tag || "CONTEXT / SYSTEM", W - 120, 56);
}

function wrapText(text, x, y, maxW, lineH, align = "left") {
  ctx.textAlign = align;
  const chars = Array.from(String(text || ""));
  let line = "", lines = [];
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
  return lines.length;
}

function renderHook(s, p, pal) {
  const e = easeOutCubic(clamp01(p * 3.2));
  ctx.save();
  ctx.globalAlpha = e;
  ctx.translate(0, (1 - e) * 32);

  // Badge
  if (s.badge) {
    ctx.fillStyle = pal.accent;
    ctx.fillRect(120, 200, 14, 48);
    ctx.font = `700 32px ${FONT}`;
    ctx.fillStyle = pal.accent;
    ctx.textAlign = "left";
    ctx.fillText(s.badge, 152, 236);
  }

  // Headline
  ctx.font = `900 92px ${FONT}`;
  ctx.fillStyle = pal.ink;
  const lines = wrapText(s.headline || "", 120, 370, W - 240, 118, "left");

  // Underline wipe
  const wipe = easeOutCubic(clamp01((p - 0.15) * 2.5));
  ctx.fillStyle = pal.accent;
  ctx.fillRect(120, 370 + lines * 118 - 50, (W - 240) * 0.42 * wipe, 10);

  if (s.sub) {
    ctx.font = `500 40px ${FONT}`;
    ctx.fillStyle = pal.muted;
    wrapText(s.sub, 120, 410 + lines * 118, W - 240, 56, "left");
  }
  ctx.restore();
}

function renderMetric(s, p, pal) {
  const items = s.items || [];
  const headP = easeOutCubic(clamp01(p * 3.5));
  ctx.save();
  ctx.globalAlpha = headP;
  ctx.font = `800 54px ${FONT}`;
  ctx.fillStyle = pal.ink;
  ctx.textAlign = "left";
  ctx.fillText(s.headline || "", 120, 190);
  ctx.restore();

  const cols = Math.max(1, items.length);
  const gap = 48;
  const totalW = W - 240 - gap * (cols - 1);
  const cardW = totalW / cols;

  items.forEach((it, idx) => {
    const enter = easeOutCubic(clamp01((p - 0.08 * idx) * 2.8));
    const x = 120 + idx * (cardW + gap);
    const y = 260;
    const cardH = 520;
    ctx.save();
    ctx.globalAlpha = enter;
    ctx.translate(0, (1 - enter) * 40);
    ctx.fillStyle = pal.card;
    ctx.fillRect(x, y, cardW, cardH);
    ctx.strokeStyle = it.highlight ? pal.accent : pal.border;
    ctx.lineWidth = it.highlight ? 4 : 2;
    ctx.strokeRect(x, y, cardW, cardH);

    ctx.font = `700 32px ${FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.textAlign = "left";
    ctx.fillText(it.label || "", x + 44, y + 76);

    // Animated counter if numeric prefix exists
    const valStr = String(it.value || "");
    const numMatch = valStr.match(/^([+-]?\d+(?:\.\d+)?)(.*)$/);
    let displayVal = valStr;
    if (numMatch) {
      const target = parseFloat(numMatch[1]);
      const suffix = numMatch[2];
      const cur = target * easeOutCubic(clamp01((p - 0.1) * 2.0));
      displayVal = (Number.isInteger(target) ? Math.round(cur) : cur.toFixed(1)) + suffix;
    }
    ctx.font = `900 128px ${MONO}`;
    ctx.fillStyle = it.highlight ? pal.accent : pal.blue;
    ctx.fillText(displayVal, x + 44, y + 260);

    ctx.font = `500 32px ${FONT}`;
    ctx.fillStyle = pal.ink;
    wrapText(it.note || "", x + 44, y + 350, cardW - 88, 48, "left");
    ctx.restore();
  });
}

function renderDiagram(s, p, pal) {
  const steps = s.steps || [];
  ctx.font = `800 52px ${FONT}`;
  ctx.fillStyle = pal.ink;
  ctx.textAlign = "left";
  ctx.fillText(s.headline || "", 120, 185);

  const n = Math.max(1, steps.length);
  const gap = 80;
  const boxW = (W - 240 - gap * (n - 1)) / n;
  const boxH = 380;
  const y = 310;

  steps.forEach((st, idx) => {
    const active = easeOutCubic(clamp01((p * (n + 0.5) - idx) * 1.6));
    const x = 120 + idx * (boxW + gap);
    ctx.save();
    ctx.globalAlpha = 0.2 + 0.8 * active;
    ctx.fillStyle = pal.card;
    ctx.fillRect(x, y, boxW, boxH);
    ctx.strokeStyle = active > 0.7 ? pal.accent : pal.border;
    ctx.lineWidth = active > 0.7 ? 4 : 2;
    ctx.strokeRect(x, y, boxW, boxH);

    ctx.font = `700 26px ${MONO}`;
    ctx.fillStyle = pal.accent;
    ctx.textAlign = "left";
    ctx.fillText(`0${idx + 1}`, x + 32, y + 58);

    ctx.font = `800 38px ${FONT}`;
    ctx.fillStyle = pal.ink;
    wrapText(st.title || "", x + 32, y + 128, boxW - 64, 52, "left");

    ctx.font = `400 28px ${FONT}`;
    ctx.fillStyle = pal.muted;
    wrapText(st.desc || "", x + 32, y + 235, boxW - 64, 42, "left");
    ctx.restore();

    if (idx < n - 1) {
      const arrowP = easeOutCubic(clamp01((p * (n + 0.5) - idx - 0.5) * 2.0));
      const ax1 = x + boxW + 12;
      const ax2 = ax1 + (gap - 24) * arrowP;
      const ay = y + boxH / 2;
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(ax1, ay); ctx.lineTo(ax2, ay); ctx.stroke();
    }
  });
}

function renderChart(s, p, pal) {
  ctx.font = `800 52px ${FONT}`;
  ctx.fillStyle = pal.ink;
  ctx.textAlign = "left";
  ctx.fillText(s.headline || "", 120, 185);

  const bars = s.bars || [];
  const baseLineY = 760;
  const maxBarH = 440;
  const maxVal = Math.max(1, ...bars.map(b => Number(b.value || 0)));
  const availW = W - 320;
  const slot = availW / Math.max(1, bars.length);
  const barW = Math.min(180, slot * 0.55);

  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(160, baseLineY); ctx.lineTo(W - 160, baseLineY); ctx.stroke();

  bars.forEach((b, idx) => {
    const grow = easeOutCubic(clamp01((p - idx * 0.08) * 2.2));
    const h = (Number(b.value || 0) / maxVal) * maxBarH * grow;
    const x = 160 + idx * slot + (slot - barW) / 2;
    const y = baseLineY - h;

    ctx.fillStyle = b.highlight ? pal.accent : pal.blue;
    ctx.fillRect(x, y, barW, h);

    ctx.font = `800 36px ${MONO}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = "center";
    ctx.fillText(b.display || String(b.value), x + barW / 2, y - 20);

    ctx.font = `600 30px ${FONT}`;
    ctx.fillStyle = pal.muted;
    ctx.fillText(b.label || "", x + barW / 2, baseLineY + 52);
  });
}

function renderQuote(s, p, pal) {
  const e = easeOutCubic(clamp01(p * 3.0));
  ctx.save();
  ctx.globalAlpha = e;
  ctx.fillStyle = pal.accent;
  ctx.fillRect(120, 290, 12, 340);

  ctx.font = `800 66px ${FONT}`;
  ctx.fillStyle = pal.ink;
  const lines = wrapText(s.headline || "", 170, 370, W - 320, 96, "left");

  if (s.sub) {
    ctx.font = `500 36px ${FONT}`;
    ctx.fillStyle = pal.muted;
    wrapText(s.sub, 170, 410 + lines * 96, W - 320, 52, "left");
  }
  ctx.restore();
}

function drawCaptionAndProgress(s, t) {
  const pal = PALETTE[s.theme === "dark" ? "dark" : "light"];
  // Progress bar
  const ratio = clamp01(t / Math.max(0.01, window.__TOTAL_DURATION));
  ctx.fillStyle = "rgba(128,128,128,0.2)";
  ctx.fillRect(0, H - 10, W, 10);
  ctx.fillStyle = pal.accent;
  ctx.fillRect(0, H - 10, W * ratio, 10);

  // Beat-synced short captions (<=12 chars per beat recommended)
  const caps = s.captions || [];
  if (!caps.length) return;
  const localT = t - s.start;
  const step = s.dur / caps.length;
  const idx = Math.min(caps.length - 1, Math.max(0, Math.floor(localT / step)));
  const cap = caps[idx];
  const localP = (localT - idx * step) / step;
  const alpha = easeOutCubic(clamp01(localP * 6));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = pal.ink;
  ctx.font = `700 46px ${FONT}`;
  const measuredW = Math.min(W - 200, Math.max(360, ctx.measureText(cap).width + 110));
  ctx.fillRect((W - measuredW) / 2, H - 148, measuredW, 84);
  ctx.fillStyle = pal.bg;
  ctx.textAlign = "center";
  ctx.fillText(cap, W / 2, H - 90);
  ctx.restore();
}

window.__renderAt = function(t) {
  const clamped = Math.max(0, Math.min(window.__TOTAL_DURATION - 0.001, t));
  const s = scenes.find(sc => clamped >= sc.start && clamped < sc.end) || scenes[scenes.length - 1];
  const p = clamp01((clamped - s.start) / Math.max(0.01, s.dur));
  const pal = PALETTE[s.theme === "dark" ? "dark" : "light"];

  drawGrid(pal);
  if (s.type === "hook") renderHook(s, p, pal);
  else if (s.type === "metric") renderMetric(s, p, pal);
  else if (s.type === "diagram") renderDiagram(s, p, pal);
  else if (s.type === "chart") renderChart(s, p, pal);
  else renderQuote(s, p, pal);

  drawCaptionAndProgress(s, clamped);
};

// Preview mode when opened directly in browser
if (location.search.includes("preview=1") || !navigator.webdriver) {
  let startTs = null;
  function tick(ts) {
    if (!startTs) startTs = ts;
    const t = ((ts - startTs) / 1000) % window.__TOTAL_DURATION;
    window.__renderAt(t);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
} else {
  window.__renderAt(0);
}
</script>
</body>
</html>
"""


def parse_frontmatter(text: str):
    if not text.startswith("---"):
        return {}, text
    parts = text.split("---", 2)
    if len(parts) != 3:
        return {}, text
    fm = yaml.safe_load(parts[1]) or {} if yaml else {}
    return fm, parts[2]


def main():
    ap = argparse.ArgumentParser(description="Initialize Bilibili silent motion-graphics project")
    ap.add_argument("--post", required=True, help="Post directory (e.g. posts/2026-11-13-...)")
    ap.add_argument("--force", action="store_true", help="Overwrite existing storyboard.json/scene.html")
    args = ap.parse_args()

    post_dir = Path(args.post).resolve()
    idx_path = post_dir / "index.md"
    if not idx_path.exists():
        print(f"Error: {idx_path} not found", file=sys.stderr)
        sys.exit(1)

    fm, body = parse_frontmatter(idx_path.read_text(encoding="utf-8"))
    title = str(fm.get("title") or post_dir.name).strip('"\'')
    h2s = re.findall(r'^##\s+(.+)$', body, re.M)[:4]

    video_dir = post_dir / "video"
    video_dir.mkdir(exist_ok=True)
    sb_path = video_dir / "storyboard.json"
    scene_path = video_dir / "scene.html"

    if sb_path.exists() and not args.force:
        storyboard = json.loads(sb_path.read_text(encoding="utf-8"))
        print(f"Using existing {sb_path} (pass --force to overwrite)")
    else:
        storyboard = {
            "title": title,
            "kicker": "FIELD NOTE // 实证拆解",
            "tag": post_dir.name[:10],
            "description": f"全文与参考数据见 blog.contextlm.top | 讨论：{title}",
            "scenes": [
                {
                    "type": "hook",
                    "theme": "dark",
                    "duration": 8,
                    "badge": "反直觉实测",
                    "headline": title[:28],
                    "sub": "用 120 秒看清底层机制",
                    "captions": ["直奔核心冲突", "先看反直觉结论"]
                },
                {
                    "type": "metric",
                    "theme": "light",
                    "duration": 18,
                    "headline": h2s[0] if len(h2s) > 0 else "两组关键对照数据",
                    "items": [
                        {"label": "常规想象 / 预期", "value": "95%", "note": "替换为文章中反方/主流预期数字", "highlight": False},
                        {"label": "实测真实留存", "value": "5%", "note": "替换为文章中一手实测或研究数字", "highlight": True}
                    ],
                    "captions": ["主流预期往往失真", "把实测数字摆出来", "差距出在机制底层"]
                },
                {
                    "type": "diagram",
                    "theme": "light",
                    "duration": 24,
                    "headline": h2s[1] if len(h2s) > 1 else "机制为什么会卡住？",
                    "steps": [
                        {"title": "输入源头", "desc": "替换为环节 1 事实描述"},
                        {"title": "中间失真", "desc": "替换为环节 2 损耗或噪音"},
                        {"title": "最终结果", "desc": "替换为环节 3 真实产出"}
                    ],
                    "captions": ["第一步看似合理", "真正损耗发生在中段", "结果必然偏离目标", "这不是工具快慢问题"]
                },
                {
                    "type": "chart",
                    "theme": "light",
                    "duration": 20,
                    "headline": h2s[2] if len(h2s) > 2 else "不同路径的真实表现",
                    "bars": [
                        {"label": "传统做法", "value": 24, "display": "23.6%", "highlight": False},
                        {"label": "错误堆砌", "value": 14, "display": "14.0%", "highlight": False},
                        {"label": "重构机制", "value": 33, "display": "33.4%", "highlight": True}
                    ],
                    "captions": ["横向拉齐在同一口径", "堆规模未必有效", "找准瓶颈才拉升结果"]
                },
                {
                    "type": "quote",
                    "theme": "dark",
                    "duration": 15,
                    "headline": "回到你手头的工作：别用旧流程装新模型。",
                    "sub": "完整实验数据与方法说明，见评论区置顶链接。",
                    "captions": ["记住这一个判断标准", "评论区留你的实战案例"]
                }
            ]
        }
        sb_path.write_text(json.dumps(storyboard, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Created {sb_path}")

    sb_json = json.dumps(storyboard, ensure_ascii=False)
    if scene_path.exists() and not args.force:
        existing = scene_path.read_text(encoding="utf-8")
        pattern = re.compile(
            r'(<script\s+id=["\']storyboard-data["\']\s+type=["\']application/json["\']\s*>)(.*?)(</script>)',
            re.DOTALL,
        )
        if pattern.search(existing):
            updated = pattern.sub(lambda m: f"{m.group(1)}{sb_json}{m.group(3)}", existing, count=1)
            scene_path.write_text(updated, encoding="utf-8")
            print(f"Updated storyboard data in custom {scene_path}")
            return

    html = SCENE_HTML_TEMPLATE.replace("__STORYBOARD_JSON__", sb_json)
    scene_path.write_text(html, encoding="utf-8")
    print(f"Built {scene_path}")


if __name__ == "__main__":
    main()
