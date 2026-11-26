/**
 * Master GSAP Timeline + Deterministic Renderer for:
 * "把员工的聊天记录喂给 AI，只是一场包装华丽的赛博算命"
 */
import * as THREE from "../vendor/three.module.min.js";
import {
  createIsoStage,
  updateIsoCamera,
  createSwissGrid,
  projectToScreen,
  clamp01,
  lerp,
} from "./iso_core.js";
import { buildAllStations } from "./cyber_stations.js";

const gsap = window.gsap;
const STORYBOARD = JSON.parse(
  document.getElementById("storyboard-data").textContent
);

// Build act timing ranges dynamically from storyboard.json durations
let cursor = 0;
const acts = STORYBOARD.scenes.map((s) => {
  const dur = Number(s.duration || 10);
  const act = { ...s, start: cursor, end: cursor + dur, dur };
  cursor += dur;
  return act;
});
const TOTAL = cursor;
window.__TOTAL_DURATION = TOTAL;

const canvas = document.getElementById("webgl-stage");
const stage = createIsoStage(canvas, 1920, 1080);
const { renderer, scene, camera, keyLight } = stage;
renderer.localClippingEnabled = true;

const bgDark = new THREE.Color(0x111317);
const bgLight = new THREE.Color(0xf4f1ea);
const gridDark = new THREE.Color(0xf4f1ea);
const gridLight = new THREE.Color(0x181a1f);
const tmpColor = new THREE.Color();

scene.background = bgDark.clone();
const grid = createSwissGrid({
  xMin: -20,
  xMax: 120,
  yMin: -20,
  yMax: 120,
  step: 2.0,
  majorEvery: 4,
  z: 0,
});
scene.add(grid.group);

const stations = buildAllStations(scene);
const camTarget = new THREE.Vector3(-2.6, -2.6, 2.4);
const BASE_PITCH = Math.atan(1 / Math.SQRT2);

// Single reactive state object driven solely by GSAP master timeline
const state = {
  camX: -2.6,
  camY: -2.6,
  camZ: 2.4,
  camYaw: 0,
  camPitch: BASE_PITCH,
  camZoom: 1.04,
  darkness: 1,

  // Act 0: Hook
  hookCopyOp: 0,
  hookCopyY: 28,
  hookLeaderDraw: 0,
  hookBallOp: 0,

  // Act 1: Origin
  originHeadOp: 0,
  p0Z: -3.4,
  p1Z: -3.4,
  p2Z: -3.4,
  p3Z: -3.4,
  pin0: 0,
  pin1: 0,
  pin2: 0,
  pin3: 0,
  originSlashDraw: 0,
  originStampOp: 0,
  originStampScale: 1.35,
  originNoteOp: 0,

  // Act 2: Deconstruct
  deconHeadOp: 0,
  deconBorderDraw: 0,
  deconLeftReveal: 0,
  deconRightReveal: 0,
  splitAmt: 0,
  crackDraw: 0,

  // Act 3: Filter
  filterHeadOp: 0,
  plateGap: 0.42,
  filterCard3Op: 0,
  filterCard2Op: 0,
  filterCard1Op: 0,
  filterCard0Op: 0,
  filterLine3Draw: 0,
  filterLine2Draw: 0,
  filterLine1Draw: 0,
  filterLine0Draw: 0,
  filterSnrOp: 0,

  // Act 4: Overfit & Towers & Outro
  overfitHeadOp: 0,
  overfitDraw: 0,
  genDraw: 0,
  overfitLeftOp: 0,
  overfitRightOp: 0,
  towersHeadOp: 0,
  tower0Z: -5.6,
  tower1Z: -5.6,
  tower2Z: -5.6,
  towerTag0Op: 0,
  towerTag1Op: 0,
  towerTag2Op: 0,
  trashZ: 0,
  trashTagOp: 0,
  outroScrimOp: 0,
  outroPanelOp: 0,
  outroPanelY: 32,
};

// DOM & SVG handles
const $ = (id) => document.getElementById(id);
const dom = {
  rootStyle: document.documentElement.style,
  progressFill: $("progress-fill"),
  hudKicker: $("hud-kicker"),
  hudActLabel: $("hud-act-label"),
  captionPill: $("caption-pill"),
  captionWrap: $("caption-wrap"),

  hookCopy: $("act-hook-copy"),
  hookBall: $("hook-ball-callout"),
  svgHookLeader: $("svg-hook-leader"),
  svgHookDot: $("svg-hook-dot"),

  originHead: $("act-origin-head"),
  pins: [$("pin-p1"), $("pin-p2"), $("pin-p3"), $("pin-p4")],
  svgOriginSlash: $("svg-origin-slash"),
  originStamp: $("origin-stamp"),
  originNote: $("origin-bottom-note"),

  deconHead: $("act-decon-head"),
  deconLeftCard: $("decon-left-card"),
  deconRightCard: $("decon-right-card"),
  clipLeftRect: $("clip-decon-left-rect"),
  clipRightRect: $("clip-decon-right-rect"),
  svgDeconLeft: $("svg-decon-left-frame"),
  svgDeconRight: $("svg-decon-right-frame"),
  svgSplitCrack: $("svg-split-crack"),

  filterHead: $("act-filter-head"),
  filterCards: [$("filter-card-0"), $("filter-card-1"), $("filter-card-2"), $("filter-card-3")],
  filterLines: [$("svg-filter-line-0"), $("svg-filter-line-1"), $("svg-filter-line-2"), $("svg-filter-line-3")],
  filterDots: [$("svg-filter-dot-0"), $("svg-filter-dot-1"), $("svg-filter-dot-2"), $("svg-filter-dot-3")],
  filterSnr: $("filter-snr-card"),

  overfitHead: $("act-overfit-head"),
  overfitLeft: $("overfit-left-card"),
  overfitRight: $("overfit-right-card"),
  svgOverfitPath: $("svg-overfit-path"),
  svgGenLine: $("svg-gen-line"),

  towersHead: $("act-towers-head"),
  towerTags: [$("tower-tag-0"), $("tower-tag-1"), $("tower-tag-2")],
  trashTag: $("tower-tag-trash"),
  outroScrim: $("outro-scrim"),
  outroPanel: $("outro-panel"),
};

dom.hudKicker.textContent = STORYBOARD.kicker || "FIELD NOTE // 04 · 机制拆解";

const staticLengths = {
  originSlash: dom.svgOriginSlash.getTotalLength(),
  deconLeft: dom.svgDeconLeft.getTotalLength(),
  deconRight: dom.svgDeconRight.getTotalLength(),
  splitCrack: dom.svgSplitCrack.getTotalLength(),
  hookLeader: 320,
};

function setStrokeProgress(el, len, draw) {
  if (draw <= 0.002) {
    el.setAttribute("opacity", "0");
    return;
  }
  el.setAttribute("opacity", "1");
  el.style.strokeDasharray = `${len}`;
  el.style.strokeDashoffset = `${len * (1 - clamp01(draw))}`;
}

// Build single master GSAP timeline scaled to each act's duration
const masterTl = gsap.timeline({ paused: true });
window.__MASTER_TL = masterTl;

function buildMasterTimeline() {
  const [a0, a1, a2, a3, a4] = acts;

  // --- ACT 0: HOOK ---
  masterTl.to(state, { hookCopyOp: 1, hookCopyY: 0, duration: 0.65, ease: "back.out(1.4)" }, a0.start + 0.1);
  masterTl.to(state, { hookLeaderDraw: 1, duration: 0.75, ease: "power2.out" }, a0.start + 0.6);
  masterTl.to(state, { hookBallOp: 1, duration: 0.65, ease: "back.out(1.4)" }, a0.start + 0.9);
  // Text exits before camera leaves
  masterTl.to(state, { hookCopyOp: 0, hookCopyY: -20, hookBallOp: 0, hookLeaderDraw: 0, duration: 0.65, ease: "power2.in" }, a0.end - 0.85);

  // --- ACT 1: ORIGIN ---
  masterTl.to(state, {
    camX: 18.0, camY: 18.0, camZ: 1.8, camZoom: 0.86, darkness: 0,
    duration: 1.8, ease: "power3.inOut",
  }, a1.start);
  masterTl.to(state, { originHeadOp: 1, duration: 0.7, ease: "power2.out" }, a1.start + 0.9);
  // Staggered pedestal emergence along +Z
  const pKeys = ["p0Z", "p1Z", "p2Z", "p3Z"];
  const pinKeys = ["pin0", "pin1", "pin2", "pin3"];
  pKeys.forEach((pk, idx) => {
    const tPop = a1.start + 1.3 + idx * (a1.dur * 0.09);
    masterTl.to(state, { [pk]: 0, duration: 1.05, ease: "back.out(1.4)" }, tPop);
    masterTl.to(state, { [pinKeys[idx]]: 1, duration: 0.55, ease: "back.out(1.4)" }, tPop + 0.45);
  });
  // Red slash + stamp
  masterTl.to(state, { originSlashDraw: 1, duration: 0.9, ease: "power3.out" }, a1.start + a1.dur * 0.48);
  masterTl.to(state, { originStampOp: 1, originStampScale: 1, duration: 0.65, ease: "back.out(1.6)" }, a1.start + a1.dur * 0.52);
  masterTl.to(state, { originNoteOp: 1, duration: 0.7, ease: "back.out(1.4)" }, a1.start + a1.dur * 0.68);
  // Exit text before camera leaves
  masterTl.to(state, {
    originHeadOp: 0, pin0: 0, pin1: 0, pin2: 0, pin3: 0,
    originSlashDraw: 0, originStampOp: 0, originNoteOp: 0,
    duration: 0.7, ease: "power2.in",
  }, a1.end - 0.9);

  // --- ACT 2: DECONSTRUCT ---
  masterTl.to(state, {
    camX: 38.0, camY: 38.0, camZ: 2.85, camYaw: Math.PI / 4, camZoom: 0.88,
    duration: 2.0, ease: "power3.inOut",
  }, a2.start);
  masterTl.to(state, { deconHeadOp: 1, duration: 0.7, ease: "power2.out" }, a2.start + 1.1);
  masterTl.to(state, { deconBorderDraw: 1, duration: 0.9, ease: "power2.out" }, a2.start + a2.dur * 0.14);
  masterTl.to(state, { deconLeftReveal: 1, duration: 0.85, ease: "power3.out" }, a2.start + a2.dur * 0.18);
  masterTl.to(state, { deconRightReveal: 1, duration: 0.85, ease: "power3.out" }, a2.start + a2.dur * 0.28);
  // Center wall splits + SVG crack draws
  masterTl.to(state, { splitAmt: 1, crackDraw: 1, duration: 1.25, ease: "power3.inOut" }, a2.start + a2.dur * 0.46);
  // Exit text before camera leaves
  masterTl.to(state, {
    deconHeadOp: 0, deconBorderDraw: 0, deconLeftReveal: 0, deconRightReveal: 0, crackDraw: 0,
    duration: 0.7, ease: "power2.in",
  }, a2.end - 0.9);

  // --- ACT 3: FILTER ---
  masterTl.to(state, {
    camX: 58.0, camY: 58.0, camZ: 3.6, camYaw: 0, camZoom: 0.82,
    duration: 2.0, ease: "power3.inOut",
  }, a3.start);
  masterTl.to(state, { filterHeadOp: 1, duration: 0.7, ease: "power2.out" }, a3.start + 1.1);
  // Explode 4 glass plates along Z
  masterTl.to(state, { plateGap: 1.72, duration: 2.2, ease: "power3.inOut" }, a3.start + a3.dur * 0.1);
  // Reveal 4 layer callouts from top plate (3) down to bottom plate (0)
  [3, 2, 1, 0].forEach((idx, order) => {
    const tCard = a3.start + a3.dur * (0.2 + order * 0.14);
    masterTl.to(state, { [`filterLine${idx}Draw`]: 1, duration: 0.65, ease: "power2.out" }, tCard);
    masterTl.to(state, { [`filterCard${idx}Op`]: 1, duration: 0.65, ease: "back.out(1.4)" }, tCard + 0.18);
  });
  masterTl.to(state, { filterSnrOp: 1, duration: 0.75, ease: "back.out(1.4)" }, a3.start + a3.dur * 0.72);
  // Re-assemble plates slightly near end of Act 3 & exit cards
  masterTl.to(state, { plateGap: 0.62, duration: 1.4, ease: "power3.inOut" }, a3.end - 2.4);
  masterTl.to(state, {
    filterHeadOp: 0, filterSnrOp: 0,
    filterCard0Op: 0, filterCard1Op: 0, filterCard2Op: 0, filterCard3Op: 0,
    filterLine0Draw: 0, filterLine1Draw: 0, filterLine2Draw: 0, filterLine3Draw: 0,
    duration: 0.75, ease: "power2.in",
  }, a3.end - 0.95);

  // --- ACT 4: OVERFIT -> TOWERS -> DARK OUTRO ---
  // Part A: 3D Scatter & Overfitting
  masterTl.to(state, {
    camX: 78.0, camY: 78.0, camZ: 2.35, camYaw: -0.1, camZoom: 0.9,
    duration: 1.8, ease: "power3.inOut",
  }, a4.start);
  masterTl.to(state, { overfitHeadOp: 1, duration: 0.7, ease: "power2.out" }, a4.start + 1.0);
  masterTl.to(state, { overfitDraw: 1, duration: 3.2, ease: "power2.inOut" }, a4.start + a4.dur * 0.08);
  masterTl.to(state, { overfitLeftOp: 1, duration: 0.7, ease: "back.out(1.4)" }, a4.start + a4.dur * 0.14);
  masterTl.to(state, { genDraw: 1, duration: 1.8, ease: "power2.out" }, a4.start + a4.dur * 0.28);
  masterTl.to(state, { overfitRightOp: 1, duration: 0.7, ease: "back.out(1.4)" }, a4.start + a4.dur * 0.32);
  masterTl.to(state, {
    overfitHeadOp: 0, overfitLeftOp: 0, overfitRightOp: 0,
    duration: 0.6, ease: "power2.in",
  }, a4.start + a4.dur * 0.46);

  // Part B: Overhead 3 Paradigm Towers
  const tTowers = a4.start + a4.dur * 0.49;
  masterTl.to(state, {
    camX: 98.0, camY: 98.0, camZ: 2.3, camYaw: 0.08, camPitch: 0.92, camZoom: 0.76,
    duration: 2.0, ease: "power3.inOut",
  }, tTowers);
  masterTl.to(state, { towersHeadOp: 1, duration: 0.65, ease: "power2.out" }, tTowers + 0.9);
  [0, 1, 2].forEach((idx) => {
    const tRise = tTowers + 1.0 + idx * 0.85;
    masterTl.to(state, { [`tower${idx}Z`]: 0, duration: 1.1, ease: "back.out(1.4)" }, tRise);
    masterTl.to(state, { [`towerTag${idx}Op`]: 1, duration: 0.55, ease: "back.out(1.4)" }, tRise + 0.45);
  });
  masterTl.to(state, { trashZ: -2.4, duration: 1.3, ease: "power2.in" }, tTowers + 3.0);
  masterTl.to(state, { trashTagOp: 1, duration: 0.5, ease: "power2.out" }, tTowers + 2.4);

  // Part C: Dark Charcoal Freeze Frame
  const tOutro = a4.start + a4.dur * 0.80;
  masterTl.to(state, {
    towersHeadOp: 0, towerTag0Op: 0, towerTag1Op: 0, towerTag2Op: 0, trashTagOp: 0,
    duration: 0.55, ease: "power2.in",
  }, tOutro - 0.65);
  masterTl.to(state, { darkness: 1, outroScrimOp: 1, duration: 1.3, ease: "power3.inOut" }, tOutro);
  masterTl.to(state, { outroPanelOp: 1, outroPanelY: 0, duration: 0.85, ease: "back.out(1.3)" }, tOutro + 0.55);
}

buildMasterTimeline();

const ACT_LABELS = [
  "01 / HOOK",
  "02 / ORIGIN",
  "03 / DECONSTRUCTION",
  "04 / NOISE FILTER",
  "05 / PARADIGM",
];

function applyTheme(d) {
  tmpColor.copy(bgLight).lerp(bgDark, d);
  scene.background.copy(tmpColor);

  tmpColor.copy(gridLight).lerp(gridDark, d);
  grid.minorMat.color.copy(tmpColor);
  grid.majorMat.color.copy(tmpColor);
  grid.minorMat.opacity = lerp(0.065, 0.085, d);
  grid.majorMat.opacity = lerp(0.14, 0.18, d);

  const bgHex = `rgb(${Math.round(lerp(244, 17, d))}, ${Math.round(lerp(241, 19, d))}, ${Math.round(lerp(234, 23, d))})`;
  const inkHex = `rgb(${Math.round(lerp(24, 244, d))}, ${Math.round(lerp(26, 241, d))}, ${Math.round(lerp(31, 234, d))})`;
  const mutedHex = `rgb(${Math.round(lerp(90, 154, d))}, ${Math.round(lerp(96, 161, d))}, ${Math.round(lerp(109, 174, d))})`;
  const cardBg = d > 0.5
    ? `rgba(24, 27, 34, ${lerp(0.82, 0.84, d)})`
    : `rgba(255, 255, 255, ${lerp(0.86, 0.82, d)})`;
  const cardBorder = d > 0.5 ? "rgba(244, 241, 234, 0.22)" : "rgba(24, 26, 31, 0.22)";

  dom.rootStyle.setProperty("--bg", bgHex);
  dom.rootStyle.setProperty("--ink", inkHex);
  dom.rootStyle.setProperty("--muted", mutedHex);
  dom.rootStyle.setProperty("--card-bg", cardBg);
  dom.rootStyle.setProperty("--card-border", cardBorder);
  dom.rootStyle.setProperty("--red", d > 0.5 ? "#FF5A36" : "#D9381E");
  dom.rootStyle.setProperty("--blue", d > 0.5 ? "#5B9BFF" : "#1E56A0");
}

function applyPanel(el, op, dy = 0) {
  el.style.opacity = `${clamp01(op)}`;
  el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
}

function applyState(t) {
  applyTheme(state.darkness);

  // Camera & 3D station updates
  camTarget.set(state.camX, state.camY, state.camZ);
  updateIsoCamera(camera, keyLight, {
    target: camTarget,
    distance: 42,
    yaw: state.camYaw,
    pitch: state.camPitch,
    zoom: state.camZoom,
  });

  stations.s1.update(t);
  [state.p0Z, state.p1Z, state.p2Z, state.p3Z].forEach((pz, i) => {
    stations.s2.pedestals[i].position.z = pz;
  });
  stations.s3.setSplit(state.splitAmt);
  stations.s4.update(t, state.plateGap);
  stations.s5.setCurveProgress(state.overfitDraw, state.genDraw);
  [state.tower0Z, state.tower1Z, state.tower2Z].forEach((tz, i) => {
    stations.s5.towers[i].position.z = tz;
  });
  stations.s5.trashBox.group.position.z = state.trashZ;

  // Progress bar & HUD act label
  dom.progressFill.style.width = `${clamp01(t / Math.max(0.01, TOTAL)) * 100}%`;
  let actIdx = acts.findIndex((a) => t >= a.start && t < a.end);
  if (actIdx < 0) actIdx = acts.length - 1;
  dom.hudActLabel.textContent = ACT_LABELS[actIdx] || ACT_LABELS[0];

  // Act 0 overlays & 3D crystal ball leader
  applyPanel(dom.hookCopy, state.hookCopyOp, state.hookCopyY);
  applyPanel(dom.hookBall, state.hookBallOp, (1 - state.hookBallOp) * 16);
  const ballPt = projectToScreen(stations.s1.ballAnchor, camera, 1920, 1080);
  const hookPts = `${ballPt.x.toFixed(1)},${ballPt.y.toFixed(1)} 1330,235 1380,235`;
  dom.svgHookLeader.setAttribute("points", hookPts);
  dom.svgHookDot.setAttribute("cx", `${ballPt.x.toFixed(1)}`);
  dom.svgHookDot.setAttribute("cy", `${ballPt.y.toFixed(1)}`);
  dom.svgHookDot.setAttribute("opacity", `${clamp01(state.hookLeaderDraw * 2)}`);
  setStrokeProgress(dom.svgHookLeader, staticLengths.hookLeader, state.hookLeaderDraw);

  // Act 1 overlays & 4 pedestal pin tags
  applyPanel(dom.originHead, state.originHeadOp, (1 - state.originHeadOp) * 14);
  const pinOps = [state.pin0, state.pin1, state.pin2, state.pin3];
  dom.pins.forEach((pinEl, i) => {
    const pt = projectToScreen(stations.s2.anchors[i], camera, 1920, 1080);
    pinEl.style.left = `${pt.x.toFixed(1)}px`;
    pinEl.style.top = `${pt.y.toFixed(1)}px`;
    pinEl.style.opacity = `${clamp01(pinOps[i])}`;
  });
  setStrokeProgress(dom.svgOriginSlash, staticLengths.originSlash, state.originSlashDraw);
  dom.originStamp.style.opacity = `${clamp01(state.originStampOp)}`;
  dom.originStamp.style.transform = `translate(-50%, -50%) rotate(-8deg) scale(${state.originStampScale.toFixed(3)})`;
  applyPanel(dom.originNote, state.originNoteOp, (1 - state.originNoteOp) * 16);

  // Act 2 comparison cards & split crack
  applyPanel(dom.deconHead, state.deconHeadOp, (1 - state.deconHeadOp) * 14);
  dom.deconLeftCard.style.opacity = `${state.deconLeftReveal > 0.01 ? 1 : 0}`;
  dom.deconRightCard.style.opacity = `${state.deconRightReveal > 0.01 ? 1 : 0}`;
  dom.clipLeftRect.setAttribute("height", `${clamp01(state.deconLeftReveal)}`);
  dom.clipRightRect.setAttribute("height", `${clamp01(state.deconRightReveal)}`);
  setStrokeProgress(dom.svgDeconLeft, staticLengths.deconLeft, state.deconBorderDraw);
  setStrokeProgress(dom.svgDeconRight, staticLengths.deconRight, state.deconBorderDraw);
  setStrokeProgress(dom.svgSplitCrack, staticLengths.splitCrack, state.crackDraw);

  // Act 3 glass filter plates -> dynamic leader lines to 4 cards
  applyPanel(dom.filterHead, state.filterHeadOp, (1 - state.filterHeadOp) * 14);
  const plateAnchors = stations.s4.getPlateCornerAnchors(state.plateGap);
  const cardTargetYs = [755, 580, 405, 230];
  const fCardOps = [state.filterCard0Op, state.filterCard1Op, state.filterCard2Op, state.filterCard3Op];
  const fLineDraws = [state.filterLine0Draw, state.filterLine1Draw, state.filterLine2Draw, state.filterLine3Draw];
  [0, 1, 2, 3].forEach((i) => {
    applyPanel(dom.filterCards[i], fCardOps[i], (1 - fCardOps[i]) * 12);
    const sp = projectToScreen(plateAnchors[i], camera, 1920, 1080);
    const cy = cardTargetYs[i];
    const midX = Math.max(sp.x + 50, 1050);
    dom.filterLines[i].setAttribute("points", `${sp.x.toFixed(1)},${sp.y.toFixed(1)} ${midX.toFixed(1)},${cy} 1150,${cy}`);
    dom.filterDots[i].setAttribute("cx", `${sp.x.toFixed(1)}`);
    dom.filterDots[i].setAttribute("cy", `${sp.y.toFixed(1)}`);
    dom.filterDots[i].setAttribute("opacity", `${clamp01(fLineDraws[i] * 2)}`);
    setStrokeProgress(dom.filterLines[i], 520, fLineDraws[i]);
  });
  applyPanel(dom.filterSnr, state.filterSnrOp, (1 - state.filterSnrOp) * 14);

  // Act 4a overfitting projected SVG overlay
  applyPanel(dom.overfitHead, state.overfitHeadOp, (1 - state.overfitHeadOp) * 14);
  applyPanel(dom.overfitLeft, state.overfitLeftOp, (1 - state.overfitLeftOp) * 14);
  applyPanel(dom.overfitRight, state.overfitRightOp, (1 - state.overfitRightOp) * 14);

  if (state.overfitDraw > 0.005 && state.outroScrimOp < 0.8) {
    const oPts = stations.s5.overfitCurve.getPoints(80);
    const dStr = oPts
      .map((p, idx) => {
        const s = projectToScreen(p, camera, 1920, 1080);
        return `${idx === 0 ? "M" : "L"}${s.x.toFixed(1)},${s.y.toFixed(1)}`;
      })
      .join(" ");
    dom.svgOverfitPath.setAttribute("d", dStr);
    const oLen = dom.svgOverfitPath.getTotalLength();
    setStrokeProgress(dom.svgOverfitPath, oLen, state.overfitDraw);
  } else {
    dom.svgOverfitPath.setAttribute("opacity", "0");
  }

  if (state.genDraw > 0.005 && state.outroScrimOp < 0.8) {
    const gStart = projectToScreen(stations.s5.genCurve.getPoint(0), camera, 1920, 1080);
    const gEnd = projectToScreen(stations.s5.genCurve.getPoint(1), camera, 1920, 1080);
    const gx = lerp(gStart.x, gEnd.x, clamp01(state.genDraw));
    const gy = lerp(gStart.y, gEnd.y, clamp01(state.genDraw));
    dom.svgGenLine.setAttribute("x1", `${gStart.x.toFixed(1)}`);
    dom.svgGenLine.setAttribute("y1", `${gStart.y.toFixed(1)}`);
    dom.svgGenLine.setAttribute("x2", `${gx.toFixed(1)}`);
    dom.svgGenLine.setAttribute("y2", `${gy.toFixed(1)}`);
    dom.svgGenLine.setAttribute("opacity", "1");
  } else {
    dom.svgGenLine.setAttribute("opacity", "0");
  }

  // Act 4b overhead 3 towers + trash tag
  applyPanel(dom.towersHead, state.towersHeadOp, (1 - state.towersHeadOp) * 14);
  const tOps = [state.towerTag0Op, state.towerTag1Op, state.towerTag2Op];
  dom.towerTags.forEach((el, i) => {
    const sp = projectToScreen(stations.s5.towerAnchors[i], camera, 1920, 1080);
    el.style.left = `${sp.x.toFixed(1)}px`;
    el.style.top = `${sp.y.toFixed(1)}px`;
    el.style.opacity = `${clamp01(tOps[i])}`;
  });
  const trPt = projectToScreen(stations.s5.trashAnchor, camera, 1920, 1080);
  dom.trashTag.style.left = `${trPt.x.toFixed(1)}px`;
  dom.trashTag.style.top = `${trPt.y.toFixed(1)}px`;
  dom.trashTag.style.opacity = `${clamp01(state.trashTagOp)}`;

  // Act 4c dark outro scrim & freeze frame
  dom.outroScrim.style.opacity = `${clamp01(state.outroScrimOp)}`;
  applyPanel(dom.outroPanel, state.outroPanelOp, state.outroPanelY);

  // Bottom beat-synced caption pill (hide gracefully during final outro freeze)
  const act = acts[actIdx];
  const caps = (act && act.captions) || [];
  if (caps.length && state.outroPanelOp < 0.35) {
    const localT = Math.max(0, t - act.start);
    const step = act.dur / caps.length;
    const cIdx = Math.min(caps.length - 1, Math.floor(localT / step));
    const localP = (localT - cIdx * step) / step;
    const fadeIn = clamp01(localP * 7);
    const fadeOut = clamp01((1 - localP) * 9);
    dom.captionPill.textContent = caps[cIdx];
    dom.captionWrap.style.opacity = `${Math.min(fadeIn, fadeOut)}`;
  } else {
    dom.captionWrap.style.opacity = "0";
  }

  renderer.render(scene, camera);
}

window.__renderAt = function (t) {
  const clamped = Math.max(0, Math.min(TOTAL - 0.001, Number(t) || 0));
  masterTl.seek(clamped, false);
  applyState(clamped);
};

window.__renderAt(0);
window.__SCENE_READY = true;

// Preview playback + responsive fit + interactive scrubber ONLY when opened manually in browser
if (location.search.includes("preview=1") || !navigator.webdriver) {
  const stageRoot = document.getElementById("stage-root");
  const fitPreview = () => {
    document.documentElement.style.width = "100%";
    document.documentElement.style.height = "100%";
    document.body.style.width = "100%";
    document.body.style.height = "100%";
    document.body.style.display = "flex";
    document.body.style.alignItems = "center";
    document.body.style.justifyContent = "center";
    document.body.style.background = "#0b0d10";
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stageRoot.style.flex = "none";
    stageRoot.style.transformOrigin = "center center";
    stageRoot.style.transform = `scale(${s})`;
  };
  fitPreview();
  window.addEventListener("resize", fitPreview);

  const bar = document.createElement("div");
  bar.style.cssText =
    "position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:99;display:flex;align-items:center;gap:10px;padding:8px 14px;background:rgba(17,19,23,0.88);color:#F4F1EA;border:1px solid rgba(255,255,255,0.18);border-radius:8px;font:600 13px/1 monospace;backdrop-filter:blur(8px);";
  const btn = document.createElement("button");
  btn.textContent = "Pause";
  btn.style.cssText = "padding:5px 10px;background:#D9381E;color:#fff;border:none;border-radius:4px;cursor:pointer;font:inherit;";
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = String(TOTAL - 0.01);
  slider.step = "0.05";
  slider.value = "0";
  slider.style.cssText = "width:280px;accent-color:#5B9BFF;cursor:pointer;";
  const timeLbl = document.createElement("span");
  timeLbl.textContent = `0.0s / ${TOTAL.toFixed(0)}s`;
  bar.append(btn, slider, timeLbl);

  acts.forEach((a, i) => {
    const jBtn = document.createElement("button");
    jBtn.textContent = `S${i + 1}`;
    jBtn.title = a.id;
    jBtn.style.cssText = "padding:4px 8px;background:#262b36;color:#F4F1EA;border:1px solid rgba(255,255,255,0.16);border-radius:4px;cursor:pointer;font:inherit;";
    jBtn.onclick = () => {
      curT = a.start + 1.5;
      window.__renderAt(curT);
      slider.value = String(curT);
      timeLbl.textContent = `${curT.toFixed(1)}s / ${TOTAL.toFixed(0)}s`;
    };
    bar.appendChild(jBtn);
  });
  document.body.appendChild(bar);

  let playing = true;
  let curT = 0;
  let lastWall = performance.now();

  btn.onclick = () => {
    playing = !playing;
    btn.textContent = playing ? "Pause" : "Play";
    lastWall = performance.now();
  };
  slider.oninput = () => {
    curT = Number(slider.value);
    window.__renderAt(curT);
    timeLbl.textContent = `${curT.toFixed(1)}s / ${TOTAL.toFixed(0)}s`;
  };
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      btn.click();
    }
  });

  function previewTick(now) {
    const dt = (now - lastWall) / 1000;
    lastWall = now;
    if (playing) {
      curT = (curT + dt) % TOTAL;
      window.__renderAt(curT);
      slider.value = String(curT);
      timeLbl.textContent = `${curT.toFixed(1)}s / ${TOTAL.toFixed(0)}s`;
    }
    requestAnimationFrame(previewTick);
  }
  requestAnimationFrame(previewTick);
}
