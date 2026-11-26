#!/usr/bin/env node
/**
 * Deterministic frame-by-frame renderer for Bilibili motion-graphics scenes.
 * Drives scene.html via Playwright + Google Chrome (with WebGL + local static HTTP)
 * and pipes frames into FFmpeg for either MP4 output or 4x4 contact sheets.
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const playwrightPath =
  process.env.PLAYWRIGHT_PATH ||
  "/home/chuan/.nvm/versions/node/v24.13.0/lib/node_modules/playwright";
const { chromium } = require(playwrightPath);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

function resolveBrowserExecutable(explicitChrome) {
  if (explicitChrome) {
    if (!fs.existsSync(explicitChrome)) {
      throw new Error(`Requested --chrome executable not found: ${explicitChrome}`);
    }
    return explicitChrome;
  }

  const candidates = ["/usr/bin/google-chrome", chromium.executablePath()];
  const pwCache = path.join(os.homedir(), ".cache", "ms-playwright");
  if (fs.existsSync(pwCache)) {
    const dirs = fs
      .readdirSync(pwCache)
      .filter((d) => d.startsWith("chromium-"))
      .sort()
      .reverse();
    for (const d of dirs) {
      candidates.push(path.join(pwCache, d, "chrome-linux64", "chrome"));
      candidates.push(path.join(pwCache, d, "chrome-linux", "chrome"));
    }
  }

  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }
  throw new Error("No working Chrome or Playwright Chromium executable found.");
}

function parseArgs(argv) {
  const args = {
    fps: 30,
    chrome: "",
    bgm: "",
    narration: "",
    bgmVol: 0.12,
    contactSheet: false,
    sheetCols: 4,
    sheetRows: 4,
    sheetStep: 0,
  };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--scene") args.scene = argv[++i];
    else if (k === "--out") args.out = argv[++i];
    else if (k === "--fps") args.fps = Number(argv[++i]);
    else if (k === "--bgm") args.bgm = argv[++i];
    else if (k === "--narration") args.narration = argv[++i];
    else if (k === "--bgm-vol") args.bgmVol = Number(argv[++i]);
    else if (k === "--chrome") args.chrome = argv[++i];
    else if (k === "--contact-sheet") args.contactSheet = true;
    else if (k === "--sheet-cols") args.sheetCols = Number(argv[++i]);
    else if (k === "--sheet-rows") args.sheetRows = Number(argv[++i]);
    else if (k === "--sheet-step") args.sheetStep = Number(argv[++i]);
  }
  if (!args.scene || (!args.out && !args.contactSheet)) {
    console.error(
      "Usage: node scripts/render_bili_video.mjs --scene <scene.html> [--out <out.mp4|sheet.png>] [--contact-sheet] [--sheet-step 0] [--fps 30] [--narration <narration.wav>] [--bgm <audio.mp3>] [--bgm-vol 0.12]"
    );
    process.exit(1);
  }
  args.chrome = resolveBrowserExecutable(args.chrome);
  return args;
}

function commonAncestor(dirA, dirB) {
  const partsA = path.resolve(dirA).split(path.sep);
  const partsB = path.resolve(dirB).split(path.sep);
  const shared = [];
  for (let i = 0; i < Math.min(partsA.length, partsB.length); i++) {
    if (partsA[i] !== partsB[i]) break;
    shared.push(partsA[i]);
  }
  return shared.join(path.sep) || path.sep;
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const cleanUrl = decodeURIComponent((req.url || "/").split("?")[0]);
        if (cleanUrl === "/favicon.ico") {
          res.writeHead(204);
          res.end();
          return;
        }
        const rel = cleanUrl.replace(/^\/+/, "");
        const filePath = path.resolve(rootDir, rel);
        if (!filePath.startsWith(rootDir + path.sep) && filePath !== rootDir) {
          res.writeHead(403);
          res.end("Forbidden");
          return;
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchWebGLBrowser(chromePath) {
  const profiles = [
    {
      name: "gpu-vulkan",
      args: [
        "--no-sandbox",
        "--disable-gpu-sandbox",
        "--ignore-gpu-blocklist",
        "--use-gl=angle",
        "--use-angle=vulkan",
        "--enable-features=Vulkan",
        "--disable-dev-shm-usage",
        "--allow-file-access-from-files",
      ],
    },
    {
      name: "swiftshader-angle",
      args: [
        "--no-sandbox",
        "--disable-gpu-sandbox",
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
        "--disable-dev-shm-usage",
        "--allow-file-access-from-files",
      ],
    },
  ];

  for (const prof of profiles) {
    let browser;
    try {
      browser = await chromium.launch({
        executablePath: chromePath,
        headless: true,
        args: prof.args,
      });
      const probePage = await browser.newPage();
      const info = await probePage.evaluate(() => {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl2") || c.getContext("webgl");
        if (!gl) return { ok: false };
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        return {
          ok: true,
          version: gl.getParameter(gl.VERSION),
          renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
        };
      });
      await probePage.close();
      if (info.ok) {
        console.log(`WebGL ready [${prof.name}]: ${info.version} | ${info.renderer}`);
        return browser;
      }
      await browser.close();
    } catch (err) {
      if (browser) await browser.close().catch(() => {});
      console.warn(`WebGL profile ${prof.name} unavailable: ${err.message.split("\n")[0]}`);
    }
  }
  throw new Error("Fatal: WebGL context unavailable in headless Chrome across all profiles.");
}

async function renderTimestamp(page, t) {
  await page.evaluate(
    (ts) =>
      new Promise((resolve) => {
        window.__renderAt(ts);
        requestAnimationFrame(() => resolve());
      }),
    t
  );
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const ff = spawn("ffmpeg", args, { stdio: ["ignore", "pipe", "pipe"] });
    let errLog = "";
    ff.stderr.on("data", (d) => {
      errLog += d.toString();
    });
    ff.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg exited ${code}:\n${errLog.slice(-1200)}`));
    });
  });
}

async function buildContactSheets(page, totalDur, sceneAbs, args) {
  const cols = Math.max(1, args.sheetCols);
  const rows = Math.max(1, args.sheetRows);
  const perSheet = cols * rows;

  const defaultOut = path.join(path.dirname(sceneAbs), "contact-sheet.png");
  let sheetBaseOut = defaultOut;
  if (args.out) {
    const outAbs = path.resolve(args.out);
    sheetBaseOut = outAbs.toLowerCase().endsWith(".png")
      ? outAbs
      : path.join(path.dirname(outAbs), "contact-sheet.png");
  }
  fs.mkdirSync(path.dirname(sheetBaseOut), { recursive: true });

  const timestamps = [];
  if (args.sheetStep > 0) {
    for (let t = 0.25; t < totalDur - 0.1; t += args.sheetStep) {
      timestamps.push(Number(t.toFixed(2)));
    }
  } else {
    const startT = Math.min(0.4, totalDur * 0.02);
    const endT = Math.max(startT, totalDur - 0.25);
    for (let i = 0; i < perSheet; i++) {
      const ratio = perSheet === 1 ? 0 : i / (perSheet - 1);
      timestamps.push(Number((startT + ratio * (endT - startT)).toFixed(2)));
    }
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bili-sheet-"));
  try {
    console.log(`Capturing ${timestamps.length} contact-sheet frames across 0..${totalDur.toFixed(2)}s...`);
    const sheetCount = Math.ceil(timestamps.length / perSheet);
    const outputs = [];

    for (let s = 0; s < sheetCount; s++) {
      const slice = timestamps.slice(s * perSheet, (s + 1) * perSheet);
      const subDir = path.join(tmpDir, `s${s}`);
      fs.mkdirSync(subDir, { recursive: true });

      for (let idx = 0; idx < slice.length; idx++) {
        const ts = slice[idx];
        await renderTimestamp(page, ts);
        const frameFile = path.join(subDir, `raw-${String(idx).padStart(2, "0")}.png`);
        const labeledFile = path.join(subDir, `frame-${String(idx).padStart(2, "0")}.png`);
        await page.screenshot({ path: frameFile, type: "png" });

        const labelText = `t=${ts.toFixed(1)}s`;
        await runFfmpeg([
          "-y",
          "-i",
          frameFile,
          "-vf",
          `scale=640:360,drawtext=text='${labelText}':x=14:y=14:fontsize=20:fontcolor=white:box=1:boxcolor=0x111317@0.78:boxborderw=6`,
          labeledFile,
        ]);
      }

      const targetOut =
        sheetCount === 1
          ? sheetBaseOut
          : sheetBaseOut.replace(/\.png$/i, `-${String(s + 1).padStart(2, "0")}.png`);

      await runFfmpeg([
        "-y",
        "-framerate",
        "1",
        "-i",
        path.join(subDir, "frame-%02d.png"),
        "-filter_complex",
        `tile=${cols}x${rows}:padding=6:color=0x181A1F`,
        "-frames:v",
        "1",
        targetOut,
      ]);
      outputs.push(targetOut);
    }

    for (const o of outputs) {
      console.log(`Contact sheet saved: ${o}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function renderVideo(page, totalDur, outAbs, args) {
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  const totalFrames = Math.max(1, Math.round(totalDur * args.fps));
  console.log(`Rendering ${totalDur}s @ ${args.fps}fps (${totalFrames} frames) -> ${outAbs}`);

  const ffArgs = [
    "-y",
    "-f",
    "image2pipe",
    "-vcodec",
    "png",
    "-r",
    String(args.fps),
    "-i",
    "-",
  ];
  const hasBgm = Boolean(args.bgm && fs.existsSync(args.bgm));
  const hasNar = Boolean(args.narration && fs.existsSync(args.narration));
  const fadeStart = Math.max(0, totalDur - 1.5).toFixed(2);

  if (hasNar && hasBgm) {
    ffArgs.push("-i", path.resolve(args.narration));
    ffArgs.push("-stream_loop", "-1", "-i", path.resolve(args.bgm));
    ffArgs.push(
      "-filter_complex",
      `[1:a]apad=whole_dur=${totalDur},loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000,asplit=2[nar1][nar2];[2:a]atrim=0:${totalDur},volume=${args.bgmVol},afade=t=in:st=0:d=0.8,afade=t=out:st=${fadeStart}:d=1.5[bgm_raw];[bgm_raw][nar2]sidechaincompress=threshold=0.025:ratio=2.8:attack=35:release=380[bgm_duck];[nar1][bgm_duck]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[aout]`
    );
    ffArgs.push("-map", "0:v", "-map", "[aout]", "-c:a", "aac", "-ar", "48000", "-b:a", "192k");
  } else if (hasNar) {
    ffArgs.push("-i", path.resolve(args.narration));
    ffArgs.push("-filter_complex", `[1:a]apad=whole_dur=${totalDur},loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[aout]`);
    ffArgs.push("-map", "0:v", "-map", "[aout]", "-c:a", "aac", "-ar", "48000", "-b:a", "192k");
  } else if (hasBgm) {
    ffArgs.push("-stream_loop", "-1", "-i", path.resolve(args.bgm));
    ffArgs.push(
      "-filter_complex",
      `[1:a]atrim=0:${totalDur},afade=t=in:st=0:d=0.8,afade=t=out:st=${fadeStart}:d=1.5[aout]`
    );
    ffArgs.push("-map", "0:v", "-map", "[aout]", "-c:a", "aac", "-ar", "48000", "-b:a", "192k");
  }
  ffArgs.push(
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-preset",
    "medium",
    "-crf",
    "18",
    "-movflags",
    "+faststart",
    outAbs
  );

  const ff = spawn("ffmpeg", ffArgs, { stdio: ["pipe", "inherit", "pipe"] });
  let ffErr = "";
  ff.stderr.on("data", (d) => {
    ffErr += d.toString();
  });

  const coverRaw = path.join(path.dirname(outAbs), "cover-raw.png");
  const coverFrame = Math.min(totalFrames - 1, Math.round(0.8 * args.fps));

  for (let i = 0; i < totalFrames; i++) {
    const t = i / args.fps;
    await renderTimestamp(page, t);
    const buf = await page.screenshot({ type: "png" });
    if (i === coverFrame) fs.writeFileSync(coverRaw, buf);
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
    if (i > 0 && i % (args.fps * 10) === 0) {
      console.log(`  progress: ${i}/${totalFrames} frames (${t.toFixed(1)}s)`);
    }
  }

  ff.stdin.end();
  const exitCode = await new Promise((resolve) => ff.on("close", resolve));
  if (exitCode !== 0) {
    throw new Error("FFmpeg error:\n" + ffErr.slice(-1200));
  }
  console.log(`Done! Video: ${outAbs}`);
  console.log(`Cover snapshot: ${coverRaw}`);
}

async function main() {
  const args = parseArgs(process.argv);
  const sceneAbs = path.resolve(args.scene);
  if (!fs.existsSync(sceneAbs)) {
    throw new Error(`Scene file not found: ${sceneAbs}`);
  }

  const serveRoot = commonAncestor(path.dirname(sceneAbs), REPO_ROOT);
  const relScene = path.relative(serveRoot, sceneAbs).split(path.sep).join("/");
  const { server, port } = await startStaticServer(serveRoot);

  let browser;
  try {
    browser = await launchWebGLBrowser(args.chrome);
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 1,
    });

    const pageErrors = [];
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
      console.error("PAGEERROR:", err.message);
    });
    page.on("response", (res) => {
      if (res.status() >= 400) {
        console.error(`HTTP ${res.status()}: ${res.url()}`);
      }
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        pageErrors.push(msg.text());
        console.error("CONSOLE ERROR:", msg.text());
      }
    });

    const url = `http://127.0.0.1:${port}/${relScene}`;
    await page.goto(url, { waitUntil: "networkidle" });

    // Assert WebGL works on the loaded scene page as well
    const webglOk = await page.evaluate(() => {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    });
    if (!webglOk) {
      throw new Error("WebGL assertion failed inside scene page context.");
    }

    await page.waitForFunction(
      () => typeof window.__renderAt === "function" && window.__SCENE_READY !== false,
      null,
      { timeout: 15000 }
    );

    if (pageErrors.length > 0) {
      throw new Error(`Scene initialization logged ${pageErrors.length} error(s): ${pageErrors[0]}`);
    }

    const totalDur = await page.evaluate(() => Number(window.__TOTAL_DURATION || 10));
    if (args.contactSheet) {
      await buildContactSheets(page, totalDur, sceneAbs, args);
    } else {
      await renderVideo(page, totalDur, path.resolve(args.out), args);
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
