#!/usr/bin/env node
/**
 * WSL launcher that generates and executes a self-contained `ego nodejs` script
 * to push adapted drafts/videos into logged-in browser editors:
 * Substack, CSDN, 掘金, Linux.do, Bilibili.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

function parseArgs(argv) {
  const args = { dryRun: false, substackUrl: "https://xingchuan0105.substack.com/publish/post" };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--channel") args.channel = argv[++i];
    else if (k === "--post") args.post = argv[++i];
    else if (k === "--substack-url") args.substackUrl = argv[++i];
    else if (k === "--dry-run") args.dryRun = true;
  }
  if (!args.channel || !args.post) {
    console.error("Usage: node scripts/ego_publish.mjs --channel <substack|csdn|juejin|linuxdo|bilibili> --post <post_dir> [--substack-url <url>] [--dry-run]");
    process.exit(1);
  }
  return args;
}

function extractMarkdownMeta(mdPath, fallbackTitle) {
  const raw = fs.readFileSync(mdPath, "utf8");
  let title = fallbackTitle;
  const m1 = raw.match(/<!--.*?发帖标题：(.+?)\s*-->/);
  const m2 = raw.match(/<!--.*?建议标题格式：(?:\[[^\]]+\]\s*)?(.+?)\s*-->/);
  if (m1) title = m1[1].trim();
  else if (m2) title = m2[1].trim();
  let body = raw.replace(/<!--[\s\S]*?-->/g, "").trim();
  const h1 = body.match(/^#\s+(.+)\r?\n+/);
  if (h1) {
    if (title === fallbackTitle) title = h1[1].trim();
    body = body.slice(h1[0].length).trim();
  }
  return { title, body };
}

function toWslUnc(wslPath) {
  const abs = path.resolve(wslPath);
  return "\\\\wsl.localhost\\Ubuntu" + abs.replace(/\//g, "\\");
}

function inlineMdToHtml(s) {
  let out = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return out;
}

function mdToHtml(md, imageOverrideMap = {}) {
  const blocks = md.split(/\r?\n\r?\n+/);
  const html = [];
  for (const b of blocks) {
    const t = b.trim();
    if (!t) continue;
    if (t === "---") {
      html.push("<hr>");
    } else if (/^###\s+/.test(t)) {
      html.push("<h3>" + inlineMdToHtml(t.replace(/^###\s+/, "")) + "</h3>");
    } else if (/^##\s+/.test(t)) {
      html.push("<h2>" + inlineMdToHtml(t.replace(/^##\s+/, "")) + "</h2>");
    } else if (/^>\s+/.test(t)) {
      const q = t.split(/\r?\n/).map((l) => l.replace(/^>\s?/, "")).join(" ");
      html.push("<blockquote><p>" + inlineMdToHtml(q) + "</p></blockquote>");
    } else if (/^!\[([^\]]*)\]\(([^)]+)\)$/.test(t)) {
      const m = t.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      const alt = m[1].replace(/"/g, "&quot;");
      const rawSrc = m[2].trim();
      const src = (imageOverrideMap[rawSrc] || rawSrc).replace(/"/g, "&quot;");
      html.push(`<p><img src="${src}" alt="${alt}"></p>`);
    } else if (t.split(/\r?\n/).every((l) => /^\d+\.\s+/.test(l.trim()))) {
      const lis = t.split(/\r?\n/).map((l) => "<li><p>" + inlineMdToHtml(l.trim().replace(/^\d+\.\s+/, "")) + "</p></li>").join("");
      html.push("<ol>" + lis + "</ol>");
    } else if (t.split(/\r?\n/).every((l) => /^-\s+/.test(l.trim()))) {
      const lis = t.split(/\r?\n/).map((l) => "<li><p>" + inlineMdToHtml(l.trim().replace(/^-\s+/, "")) + "</p></li>").join("");
      html.push("<ul>" + lis + "</ul>");
    } else {
      html.push("<p>" + inlineMdToHtml(t.replace(/\r?\n/g, " ")) + "</p>");
    }
  }
  return html.join("\n");
}

function collectCsdnLocalImages(body, postDir) {
  const imgDir = path.join(postDir, "images");
  if (!fs.existsSync(imgDir)) return [];
  const files = fs.readdirSync(imgDir);
  const urls = [...new Set([...body.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)].map((m) => m[1].trim()))];
  const items = [];
  for (const origUrl of urls) {
    if (origUrl.includes("csdnimg.cn")) continue;
    let matched = "";
    const urlBase = path.basename(origUrl.split("?")[0]);
    if (origUrl.startsWith("images/") && files.includes(urlBase)) {
      matched = urlBase;
    } else if (files.includes(urlBase)) {
      matched = urlBase;
    } else {
      matched = files.find((f) => urlBase === f || urlBase.endsWith("-" + f) || urlBase.endsWith("_" + f)) || "";
    }
    if (!matched) continue;
    const fp = path.join(imgDir, matched);
    const ext = path.extname(matched).toLowerCase();
    const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : ext === ".gif" ? "image/gif" : "image/jpeg";
    items.push({
      origUrl,
      filename: matched,
      mime,
      b64: fs.readFileSync(fp).toString("base64"),
    });
  }
  return items;
}

function buildEgoScript({ channel, postName, title, body, csdnImages, videoUnc, coverUnc, substackUrl }) {
  const spaceName = `blog-pub-${channel}-${postName.slice(0, 24)}`.replace(/[^a-zA-Z0-9_-]/g, "-");
  const bodyHtml = channel === "substack" ? mdToHtml(body || "") : "";
  const urls = {
    substack: substackUrl,
    csdn: "https://editor.csdn.net/md/",
    juejin: "https://juejin.cn/editor/drafts/new",
    linuxdo: "https://linux.do/",
    bilibili: "https://member.bilibili.com/platform/upload/video/frame",
  };
  const targetUrl = urls[channel];

  return `
const CHANNEL = ${JSON.stringify(channel)};
const TARGET_URL = ${JSON.stringify(targetUrl)};
const TITLE = ${JSON.stringify(title)};
const BODY = ${JSON.stringify(body)};
const BODY_HTML = ${JSON.stringify(bodyHtml)};
const CSDN_IMAGES = ${JSON.stringify(csdnImages || [])};
const VIDEO_PATH = ${JSON.stringify(videoUnc || "")};
const COVER_PATH = ${JSON.stringify(coverUnc || "")};

const task = await taskSpace(${JSON.stringify(spaceName)});
const page = task.page("p1");
await page.goto(TARGET_URL, { timeout: 30000 });
await page.waitForLoadState();

const curUrl = await page.url();
console.log(JSON.stringify({ space: task.spaceId, channel: CHANNEL, url: curUrl }));

// Copy content to clipboard inside browser context for reliable pasting into rich/CodeMirror editors
if (BODY) {
  await page.evaluate(async (txt) => {
    try { await navigator.clipboard.writeText(txt); } catch (e) {}
    window.__BLOG_PAYLOAD_TEXT = txt;
  }, BODY);
}

if (CHANNEL === "csdn") {
  // CSDN Markdown editor: PageDown/StackEdit pre.editor__inner + Vue title input + local image upload
  const dismissCsdnDialogs = async () => {
    await page.waitForTimeout(2400);
    await page.evaluate(() => {
      const tourBtn = [...document.querySelectorAll("button")].find((b) => b.innerText?.trim() === "我知道了");
      if (tourBtn) tourBtn.click();
      const closeBtn = document.querySelector(".modal__close-button");
      if (closeBtn) closeBtn.click();
      const cancelBtn = [...document.querySelectorAll(".modal button")].find((b) => b.innerText?.trim() === "取消");
      if (cancelBtn) cancelBtn.click();
    });
    await page.waitForTimeout(400);
  };
  const saveCsdnDraft = async () => {
    const savedDirect = await page.click(".navigation-bar__button[data-title='保存草稿']").then(() => true).catch(() => false);
    if (!savedDirect) {
      await page.click("button.btn.btn-save").catch(() => {});
      await page.waitForTimeout(400);
      await page.evaluate(() => {
        const pop = [...document.querySelectorAll(".el-popover li, .el-popover div, .el-popover button, .el-popover span")]
          .find((x) => x.innerText?.trim() === "保存草稿" && x.offsetParent !== null);
        if (pop) pop.click();
      });
    }
    await page.waitForTimeout(1600);
  };

  await dismissCsdnDialogs();
  let finalBody = BODY;
  if (CSDN_IMAGES.length > 0) {
    // Ensure draft has an articleId before any page reload between multi-image uploads
    if (!/articleId=\d+/.test(await page.url())) {
      await page.evaluate((t) => {
        const titleEl = document.querySelector("input.article-bar__title--input, .article-bar input[type=text], input[placeholder*='标题']");
        if (titleEl) {
          const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
          if (setter) setter.call(titleEl, t);
          else titleEl.value = t;
          titleEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, TITLE);
      await saveCsdnDraft();
    }
    for (let idx = 0; idx < CSDN_IMAGES.length; idx++) {
      const img = CSDN_IMAGES[idx];
      let hasModal = await page.evaluate(() => !!document.querySelector(".uploadPicture"));
      if (!hasModal) {
        await page.click(".navigation-bar__button[data-title*='图片']").catch(() => {});
        await page.waitForTimeout(700);
        hasModal = await page.evaluate(() => !!document.querySelector(".uploadPicture"));
      }
      if (!hasModal) {
        await page.goto(await page.url(), { timeout: 30000 });
        await page.waitForLoadState();
        await dismissCsdnDialogs();
        await page.click(".navigation-bar__button[data-title*='图片']").catch(() => {});
        await page.waitForTimeout(800);
      }
      const up = await page.evaluate(async (arg) => {
        let cur = document.querySelector(".uploadPicture");
        let vm = null;
        while (cur) {
          if (cur.__vue__ && typeof cur.__vue__.upLoadImg === "function") { vm = cur.__vue__; break; }
          cur = cur.parentElement;
        }
        if (!vm) return { err: "NO_UPLOAD_VM" };
        const prevUrl = vm.url || "";
        const bin = atob(arg.b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const file = new File([bytes], arg.filename, { type: arg.mime });
        vm.upLoadImg({ target: { files: [file], value: "" } });
        const start = Date.now();
        while (Date.now() - start < 15000) {
          await new Promise((r) => setTimeout(r, 250));
          if (!vm.isUploading && vm.url && vm.url !== prevUrl) return { url: vm.url };
        }
        return { err: "TIMEOUT", url: vm.url || "" };
      }, img);
      console.log("CSDN_UPLOAD:", img.filename, JSON.stringify(up));
      if (up.url && up.url.includes("csdnimg.cn")) {
        finalBody = finalBody.replaceAll(img.origUrl, up.url);
      }
      await page.evaluate(() => document.querySelector(".modal__close-button")?.click()).catch(() => {});
      await page.waitForTimeout(500);
    }
  }

  const snap = await page.snapshot();
  console.log(snap);
  await page.click("pre.editor__inner").catch(() => {});
  await page.press("pre.editor__inner", "Control+a").catch(() => {});
  await page.press("pre.editor__inner", "Backspace").catch(() => {});
  await page.waitForTimeout(250);
  await page.evaluate((payload) => {
    const titleEl = document.querySelector("input.article-bar__title--input, .article-bar input[type=text], input[placeholder*='标题']");
    if (titleEl) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      if (setter) setter.call(titleEl, payload.t);
      else titleEl.value = payload.t;
      titleEl.dispatchEvent(new Event("input", { bubbles: true }));
      titleEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const ed = document.querySelector("pre.editor__inner");
    if (ed) {
      ed.focus();
      const dt = new DataTransfer();
      dt.setData("text/plain", payload.b);
      ed.dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt }));
    }
  }, { t: TITLE, b: finalBody });
  await page.waitForTimeout(2000);
  await saveCsdnDraft();
} else if (CHANNEL === "juejin") {
  const snap = await page.snapshot();
  console.log(snap);
  await page.evaluate((payload) => {
    const titleEl = document.querySelector("input.title-input, input[placeholder*='输入文章标题']");
    if (titleEl) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      if (setter) setter.call(titleEl, payload.t);
      else titleEl.value = payload.t;
      titleEl.dispatchEvent(new Event("input", { bubbles: true }));
      titleEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const cm = document.querySelector(".CodeMirror");
    if (cm && cm.CodeMirror) {
      cm.CodeMirror.setValue(payload.b);
    }
  }, { t: TITLE, b: BODY });
} else if (CHANNEL === "substack") {
  await page.waitForTimeout(2500);
  const snap = await page.snapshot();
  console.log(snap);
  await page.click("[data-testid='editor'], div.ProseMirror").catch(() => {});
  await page.press("[data-testid='editor'], div.ProseMirror", "Control+a").catch(() => {});
  await page.press("[data-testid='editor'], div.ProseMirror", "Backspace").catch(() => {});
  await page.waitForTimeout(250);
  await page.evaluate((payload) => {
    const titleEl = document.querySelector("textarea[data-testid='post-title'], textarea#post-title, textarea[placeholder*='Title']");
    if (titleEl) {
      titleEl.focus();
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
      if (setter) setter.call(titleEl, payload.t);
      else titleEl.value = payload.t;
      titleEl.dispatchEvent(new Event("input", { bubbles: true }));
      titleEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const ed = document.querySelector("[data-testid='editor'], div.ProseMirror");
    if (ed) {
      ed.focus();
      const dt = new DataTransfer();
      if (payload.html) dt.setData("text/html", payload.html);
      dt.setData("text/plain", payload.b);
      ed.dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt }));
    }
  }, { t: TITLE, b: BODY, html: BODY_HTML });
  await page.waitForTimeout(5000);
  console.log("NOTE: Substack TipTap editor pasted HTML+text and auto-saves draft; verify images & click 继续 before final publish.");
} else if (CHANNEL === "linuxdo") {
  const snap = await page.snapshot();
  console.log(snap);
  console.log("NOTE: Click '+ New Topic' in Discourse if composer is closed; body is in clipboard ready to Ctrl+V.");
} else if (CHANNEL === "bilibili") {
  const snap = await page.snapshot();
  console.log(snap);
  console.log("VIDEO_UNC:", VIDEO_PATH);
  console.log("COVER_UNC:", COVER_PATH);
  console.log("TITLE:", TITLE);
  console.log("NOTE: Upload VIDEO_PATH via file chooser, check AI declaration if applicable, then confirm submit.");
}

// Keep editor open for human review & final publish click (no auto-spam)
await task.handOff();
`;
}

async function main() {
  const args = parseArgs(process.argv);
  const postDir = path.resolve(args.post);
  const postName = path.basename(postDir);

  let title = postName;
  let body = "";
  let csdnImages = [];
  let videoUnc = "";
  let coverUnc = "";

  if (args.channel === "bilibili") {
    const sbPath = path.join(postDir, "video", "storyboard.json");
    const vidPath = path.join(postDir, "video", "out.mp4");
    const covPath = path.join(postDir, "video", "cover.jpg");
    if (!fs.existsSync(vidPath)) {
      console.error(`Error: ${vidPath} not found. Run render_bili_video.mjs first.`);
      process.exit(1);
    }
    if (fs.existsSync(sbPath)) {
      const sb = JSON.parse(fs.readFileSync(sbPath, "utf8"));
      title = sb.title || postName;
      body = sb.description || "";
    }
    videoUnc = toWslUnc(vidPath);
    if (fs.existsSync(covPath)) coverUnc = toWslUnc(covPath);
  } else {
    const mdPath = path.join(postDir, "exports", `${args.channel}.md`);
    if (!fs.existsSync(mdPath)) {
      console.error(`Error: ${mdPath} not found. Run scripts/adapt_post.py first.`);
      process.exit(1);
    }
    const meta = extractMarkdownMeta(mdPath, postName);
    title = meta.title;
    body = meta.body;
    if (args.channel === "csdn") {
      csdnImages = collectCsdnLocalImages(body, postDir);
    }
  }

  const egoScript = buildEgoScript({
    channel: args.channel,
    postName,
    title,
    body,
    csdnImages,
    videoUnc,
    coverUnc,
    substackUrl: args.substackUrl,
  });

  if (args.dryRun) {
    console.log("=== DRY-RUN ego_publish ===");
    console.log({ channel: args.channel, postName, title, bodyChars: body.length, csdnImagesCount: csdnImages.length, videoUnc, coverUnc });
    return;
  }

  const res = spawnSync("ego", ["nodejs"], { input: egoScript, encoding: "utf8" });
  process.stdout.write(res.stdout || "");
  process.stderr.write(res.stderr || "");
  if (res.status !== 0) process.exit(res.status || 1);
}

main();
