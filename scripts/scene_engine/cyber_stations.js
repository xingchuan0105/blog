/**
 * Builds the 5 continuous isometric stations inside one unified Z-up world.
 */
import * as THREE from "../vendor/three.module.min.js";
import { createArchBox } from "./iso_core.js";

const COL_COBALT = 0x1e56a0;
const COL_COBALT_BRIGHT = 0x5b9bff;
const COL_RED = 0xd9381e;
const COL_RED_BRIGHT = 0xff5a36;
const COL_IVORY = 0xf4f1ea;
const COL_SLATE = 0x2a2f3a;
const COL_DARK = 0x161920;

function applyClip(obj, plane) {
  obj.traverse((child) => {
    if (child.material) {
      child.material.clippingPlanes = [plane];
      child.material.clipShadows = true;
    }
  });
}

export function buildAllStations(scene) {
  const floorClipPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.002);

  const s1 = buildStation1Hook(scene);
  const s2 = buildStation2Origin(scene, floorClipPlane);
  const s3 = buildStation3Deconstruct(scene);
  const s4 = buildStation4Filter(scene);
  const s5 = buildStation5OverfitAndTowers(scene, floorClipPlane);

  return { floorClipPlane, s1, s2, s3, s4, s5 };
}

function buildStation1Hook(scene) {
  const root = new THREE.Group();
  scene.add(root);

  // Retro-modern 3D terminal at (-2.4, 0.8, 0)
  const term = new THREE.Group();
  term.position.set(-2.4, 0.8, 0);
  const base = createArchBox({ w: 2.3, d: 1.9, h: 0.45, color: COL_SLATE, edgeColor: 0x5b9bff, edgeOpacity: 0.35 });
  const monitor = createArchBox({ w: 2.0, d: 1.5, h: 1.75, color: 0x222630, edgeColor: 0x9aa1ae, edgeOpacity: 0.4 });
  monitor.group.position.set(0, 0.1, 0.45);
  // Screen inset on -Y face (facing front-left toward camera)
  const screen = createArchBox({
    w: 1.66, d: 0.08, h: 1.25,
    color: 0x0c111a, edgeColor: COL_COBALT_BRIGHT, edgeOpacity: 0.85,
    emissive: 0x102848, emissiveIntensity: 0.65,
  });
  screen.group.position.set(0, -0.66, 0.72);
  term.add(base.group, monitor.group, screen.group);

  // Glowing chat rows on screen face
  for (let i = 0; i < 4; i++) {
    const barW = i % 2 === 0 ? 0.95 : 0.72;
    const barX = i % 2 === 0 ? -0.22 : 0.25;
    const bar = createArchBox({
      w: barW, d: 0.06, h: 0.14,
      color: i === 3 ? COL_RED_BRIGHT : COL_COBALT_BRIGHT,
      edgeOpacity: 0,
      emissive: i === 3 ? COL_RED_BRIGHT : COL_COBALT_BRIGHT,
      emissiveIntensity: 0.9,
    });
    bar.group.position.set(barX, -0.71, 0.92 + i * 0.24);
    term.add(bar.group);
  }
  root.add(term);

  // Glass distillation column at (2.0, 0.2, 0)
  const colPos = new THREE.Vector3(2.0, 0.2, 0);
  const col = new THREE.Group();
  col.position.copy(colPos);

  const pedMat = new THREE.MeshStandardMaterial({ color: COL_SLATE, roughness: 0.65 });
  const pedGeo = new THREE.CylinderGeometry(1.15, 1.32, 0.5, 32);
  pedGeo.rotateX(Math.PI / 2);
  pedGeo.translate(0, 0, 0.25);
  col.add(new THREE.Mesh(pedGeo, pedMat));

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbfd8ff,
    transparent: true,
    opacity: 0.26,
    roughness: 0.18,
    metalness: 0.05,
    depthWrite: false,
  });
  const cylGeo = new THREE.CylinderGeometry(0.95, 0.95, 3.4, 32, 1, false);
  cylGeo.rotateX(Math.PI / 2);
  cylGeo.translate(0, 0, 2.2);
  col.add(new THREE.Mesh(cylGeo, glassMat));

  // Structural metal rings
  [0.55, 2.2, 3.9].forEach((rz) => {
    const ringGeo = new THREE.TorusGeometry(0.98, 0.055, 12, 36);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ color: 0x6f7a8c, roughness: 0.4, metalness: 0.5 }));
    ring.position.z = rz;
    col.add(ring);
  });

  // Internal spiral condenser coil
  const helixPts = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 6;
    helixPts.push(new THREE.Vector3(Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.8 + (i / 48) * 2.8));
  }
  const helixGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 64, 0.055, 8, false);
  col.add(new THREE.Mesh(helixGeo, new THREE.MeshStandardMaterial({ color: COL_COBALT_BRIGHT, emissive: COL_COBALT, emissiveIntensity: 0.5 })));

  // Top crystal ball
  const crystalZ = 4.65;
  const ballGeo = new THREE.SphereGeometry(0.74, 32, 24);
  const ballMat = new THREE.MeshPhysicalMaterial({
    color: 0xffd6cc,
    transparent: true,
    opacity: 0.58,
    roughness: 0.12,
    emissive: COL_RED_BRIGHT,
    emissiveIntensity: 0.25,
  });
  const crystalBall = new THREE.Mesh(ballGeo, ballMat);
  crystalBall.position.z = crystalZ;
  col.add(crystalBall);

  const innerCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshBasicMaterial({ color: COL_RED_BRIGHT, wireframe: true })
  );
  innerCore.position.z = crystalZ;
  col.add(innerCore);
  root.add(col);

  // Two Bezier CatmullRom pipes from terminal to column
  const curveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.5, 0.5, 2.05),
    new THREE.Vector3(-0.3, 0.4, 3.65),
    new THREE.Vector3(0.8, 0.3, 4.15),
    new THREE.Vector3(1.65, 0.25, 3.55),
  ]);
  const curveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.5, 0.9, 1.75),
    new THREE.Vector3(-0.2, 1.0, 2.8),
    new THREE.Vector3(0.9, 0.6, 2.5),
    new THREE.Vector3(1.5, 0.35, 1.9),
  ]);
  const pipeMat = new THREE.MeshPhysicalMaterial({
    color: 0x9ec5ff,
    transparent: true,
    opacity: 0.3,
    roughness: 0.2,
    depthWrite: false,
  });
  root.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, 48, 0.11, 12, false), pipeMat));
  root.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, 48, 0.09, 12, false), pipeMat));

  // InstancedMesh flowing chat cubes along curves
  const pCount = 48;
  const cubeGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
  const cubeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, emissive: 0x203555, emissiveIntensity: 0.5 });
  const particles = new THREE.InstancedMesh(cubeGeo, cubeMat, pCount);
  const cBlue = new THREE.Color(COL_COBALT_BRIGHT);
  const cIvory = new THREE.Color(COL_IVORY);
  const cRed = new THREE.Color(COL_RED_BRIGHT);
  for (let i = 0; i < pCount; i++) {
    particles.setColorAt(i, i % 5 === 0 ? cRed : i % 2 === 0 ? cBlue : cIvory);
  }
  particles.instanceColor.needsUpdate = true;
  root.add(particles);

  const dummy = new THREE.Object3D();
  const pt = new THREE.Vector3();

  function update(t) {
    innerCore.rotation.z = t * 0.7;
    innerCore.rotation.x = t * 0.4;
    for (let i = 0; i < pCount; i++) {
      const curve = i % 2 === 0 ? curveA : curveB;
      const u = (t * 0.26 + i / pCount) % 1;
      curve.getPointAt(u, pt);
      dummy.position.copy(pt);
      dummy.rotation.set(t * 1.4 + i, t * 0.9, i);
      const s = 0.75 + 0.3 * Math.sin(u * Math.PI);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
  }

  return {
    root,
    ballAnchor: new THREE.Vector3(2.0, 0.2, crystalZ + 0.3),
    update,
  };
}

function buildStation2Origin(scene, floorClipPlane) {
  const root = new THREE.Group();
  scene.add(root);

  const center = { x: 18.0, y: 18.0 };
  const offsets = [-4.2, -1.4, 1.4, 4.2];
  const specs = [
    { h: 1.5, color: COL_COBALT, edge: 0x5b9bff },
    { h: 1.9, color: COL_IVORY, edge: COL_DARK },
    { h: 2.3, color: COL_SLATE, edge: 0x9aa1ae },
    { h: 2.8, color: COL_RED, edge: COL_DARK },
  ];

  // Floor rail connecting pedestals
  const rail = createArchBox({ w: 0.24, d: 12.2, h: 0.05, color: COL_SLATE, edgeOpacity: 0.25 });
  rail.group.position.set(center.x, center.y, 0);
  rail.group.rotation.z = -Math.PI / 4;
  root.add(rail.group);

  const pedestals = [];
  const anchors = [];

  specs.forEach((sp, idx) => {
    const s = offsets[idx];
    const px = center.x + s;
    const py = center.y + s;
    const pGroup = new THREE.Group();
    pGroup.position.set(px, py, -3.4);

    const base = createArchBox({ w: 1.95, d: 1.95, h: sp.h, color: sp.color, edgeColor: sp.edge, edgeOpacity: 0.55 });
    pGroup.add(base.group);

    // Architectural top ornament per step
    if (idx === 0) {
      for (let k = 0; k < 3; k++) {
        const msg = createArchBox({ w: 1.1, d: 0.36, h: 0.2, color: COL_IVORY, edgeColor: COL_DARK, edgeOpacity: 0.4 });
        msg.group.position.set((k - 1) * 0.15, (k - 1) * 0.42, sp.h + 0.04);
        pGroup.add(msg.group);
      }
    } else if (idx === 1) {
      for (let k = 0; k < 4; k++) {
        const sheet = createArchBox({ w: 1.4, d: 1.4, h: 0.12, color: 0xffffff, edgeColor: COL_DARK, edgeOpacity: 0.45 });
        sheet.group.position.set(0, 0, sp.h + k * 0.16);
        sheet.group.rotation.z = (k - 1.5) * 0.06;
        pGroup.add(sheet.group);
      }
    } else if (idx === 2) {
      const cage = createArchBox({ w: 1.45, d: 1.45, h: 0.85, color: COL_COBALT, opacity: 0.28, transparent: true, edgeColor: COL_COBALT_BRIGHT, edgeOpacity: 0.9 });
      cage.group.position.set(0, 0, sp.h + 0.02);
      pGroup.add(cage.group);
    } else {
      const bust = createArchBox({ w: 0.95, d: 0.95, h: 0.95, color: COL_IVORY, edgeColor: COL_RED, edgeOpacity: 0.85 });
      bust.group.position.set(0, 0, sp.h + 0.18);
      pGroup.add(bust.group);
    }

    applyClip(pGroup, floorClipPlane);
    root.add(pGroup);
    pedestals.push(pGroup);
    anchors.push(new THREE.Vector3(px, py, sp.h + 1.05));
  });

  return { root, pedestals, anchors };
}

function buildStation3Deconstruct(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const cx = 38.0;
  const cy = 38.0;

  // Left: Hinton 2015 Teacher -> Student neural lattice at (cx, cy - 4.8, 0)
  const leftGrp = new THREE.Group();
  leftGrp.position.set(cx, cy - 4.8, 0);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const node = createArchBox({ w: 0.52, d: 0.52, h: 0.52, color: COL_COBALT, edgeColor: 0x9ec5ff, edgeOpacity: 0.55 });
      node.group.position.set((col - 1) * 0.68, -0.85, 0.2 + row * 0.68);
      leftGrp.add(node.group);
    }
  }
  const student = createArchBox({ w: 1.15, d: 1.15, h: 1.15, color: COL_COBALT_BRIGHT, edgeColor: COL_DARK, edgeOpacity: 0.5 });
  student.group.position.set(0, 1.35, 0.45);
  leftGrp.add(student.group);
  // Bridge beams
  for (let b = -1; b <= 1; b++) {
    const beam = createArchBox({ w: 0.12, d: 1.85, h: 0.12, color: COL_COBALT_BRIGHT, edgeOpacity: 0 });
    beam.group.position.set(b * 0.48, 0.25, 1.0);
    leftGrp.add(beam.group);
  }
  root.add(leftGrp);

  // Center Split Wall at (cx, cy, 0)
  const leftHalf = createArchBox({ w: 2.5, d: 0.34, h: 2.45, color: COL_SLATE, edgeColor: COL_DARK, edgeOpacity: 0.5 });
  leftHalf.group.position.set(cx, cy - 0.18, 0);
  const rightHalf = createArchBox({ w: 2.5, d: 0.34, h: 2.45, color: COL_SLATE, edgeColor: COL_DARK, edgeOpacity: 0.5 });
  rightHalf.group.position.set(cx, cy + 0.18, 0);
  const fissure = createArchBox({
    w: 2.6, d: 0.14, h: 2.5,
    color: COL_RED_BRIGHT, edgeOpacity: 0,
    emissive: COL_RED_BRIGHT, emissiveIntensity: 0.85,
    opacity: 0, transparent: true,
  });
  fissure.group.position.set(cx, cy, 0);
  root.add(leftHalf.group, rightHalf.group, fissure.group);

  // Right: Chaotic behavior-trace heap at (cx, cy + 4.8, 0)
  const rightGrp = new THREE.Group();
  rightGrp.position.set(cx, cy + 4.8, 0);
  const scatterOffsets = [
    [-0.9, -0.8, 0, 0.7, 0.3], [0.5, -0.9, 0.1, 0.9, -0.5], [-0.2, 0.1, 0.7, 0.8, 0.8],
    [1.1, 0.4, 0, 0.65, 0.2], [-1.1, 0.7, 0.2, 0.75, -0.4], [0.1, 1.1, 0, 0.85, 0.45],
    [0.6, -0.1, 1.1, 0.6, -0.7], [-0.5, 0.5, 1.4, 0.55, 0.6], [0.2, 0.3, 2.0, 0.5, 0.2],
  ];
  scatterOffsets.forEach(([ox, oy, oz, sz, rot], idx) => {
    const cube = createArchBox({
      w: sz, d: sz * 0.85, h: sz * 0.9,
      color: idx % 3 === 0 ? COL_RED : COL_IVORY,
      edgeColor: COL_DARK, edgeOpacity: 0.55,
    });
    cube.group.position.set(ox, oy, oz);
    cube.group.rotation.set(rot * 0.3, rot * 0.2, rot);
    rightGrp.add(cube.group);
  });
  root.add(rightGrp);

  function setSplit(amt) {
    leftHalf.group.position.y = cy - 0.18 - amt * 0.72;
    rightHalf.group.position.y = cy + 0.18 + amt * 0.72;
    fissure.material.opacity = Math.min(0.9, amt * 1.1);
  }

  return { root, setSplit };
}

function buildStation4Filter(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const fx = 55.6;
  const fy = 54.4;

  // Collector tray on Z=0
  const tray = createArchBox({ w: 5.0, d: 5.0, h: 0.14, color: COL_SLATE, edgeColor: COL_DARK, edgeOpacity: 0.5 });
  tray.group.position.set(fx, fy, 0);
  root.add(tray.group);

  // Top cobalt emitter ring at z=7.7
  const emitter = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.08, 12, 32),
    new THREE.MeshStandardMaterial({ color: COL_COBALT, emissive: COL_COBALT, emissiveIntensity: 0.3 })
  );
  emitter.position.set(fx, fy, 7.7);
  root.add(emitter);

  // 4 frosted glass plates stacked along Z
  const plates = [];
  for (let i = 0; i < 4; i++) {
    const p = createArchBox({
      w: 4.1, d: 4.1, h: 0.16,
      color: 0xdce6f5,
      opacity: 0.34,
      transparent: true,
      edgeColor: COL_RED,
      edgeOpacity: 0.78,
      roughness: 0.15,
    });
    p.group.position.set(fx, fy, 0.9 + i * 0.42);
    root.add(p.group);
    plates.push(p);
  }

  // 64 InstancedMesh cascade particles
  const pCount = 64;
  const pGeo = new THREE.BoxGeometry(0.17, 0.17, 0.17);
  const pMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const cascade = new THREE.InstancedMesh(pGeo, pMat, pCount);
  root.add(cascade);

  const dummy = new THREE.Object3D();
  const cBlue = new THREE.Color(COL_COBALT);
  const cRed = new THREE.Color(COL_RED);
  const tmpCol = new THREE.Color();
  const seeds = Array.from({ length: pCount }, (_, i) => ({
    a1: Math.sin(i * 12.9898) * 1.4,
    a2: Math.cos(i * 78.233) * 1.4,
    phase: i / pCount,
  }));

  function update(t, gap) {
    const zs = [0, 1, 2, 3].map((i) => 0.9 + i * gap);
    plates.forEach((p, i) => {
      p.group.position.z = zs[i];
    });

    const zTop = 7.65;
    const zBot = 0.25;
    for (let i = 0; i < pCount; i++) {
      const sd = seeds[i];
      const u = (t * 0.24 + sd.phase) % 1;
      const z = zTop - u * (zTop - zBot);

      // Count how many glass filter plates the particle has already passed
      let passed = 0;
      for (let k = 0; k < 4; k++) {
        if (z < zs[k]) passed++;
      }
      const scatterRatio = passed / 4;
      const spread = 0.14 + scatterRatio * 1.55;
      const x = fx + sd.a1 * spread;
      const y = fy + sd.a2 * spread;

      dummy.position.set(x, y, z);
      dummy.rotation.set(u * 4 + i, u * 3, i);
      dummy.scale.setScalar(1.0 - scatterRatio * 0.28);
      dummy.updateMatrix();
      cascade.setMatrixAt(i, dummy.matrix);

      tmpCol.copy(cBlue).lerp(cRed, Math.min(1, scatterRatio * 1.15));
      cascade.setColorAt(i, tmpCol);
    }
    cascade.instanceMatrix.needsUpdate = true;
    if (cascade.instanceColor) cascade.instanceColor.needsUpdate = true;
  }

  function getPlateCornerAnchors(gap) {
    return [0, 1, 2, 3].map((i) => new THREE.Vector3(fx + 2.05, fy + 2.05, 0.9 + i * gap + 0.08));
  }

  return { root, plates, update, getPlateCornerAnchors };
}

function buildStation5OverfitAndTowers(scene, floorClipPlane) {
  const root = new THREE.Group();
  scene.add(root);

  // 5a: 3D Scatter space at (78.0, 78.0, 0)
  const sx = 78.0;
  const sy = 78.0;
  const plinth = createArchBox({ w: 6.4, d: 6.4, h: 0.16, color: 0xe6e1d6, edgeColor: COL_DARK, edgeOpacity: 0.4 });
  plinth.group.position.set(sx, sy, 0);
  root.add(plinth.group);

  // 14 deterministic scatter points
  const scatterPts = [];
  for (let i = 0; i < 14; i++) {
    const frac = i / 13;
    const lx = -2.4 + frac * 4.8;
    const ly = Math.sin(i * 2.15) * 1.85;
    const lz = 1.0 + frac * 2.3 + Math.cos(i * 3.1) * 0.95;
    const wp = new THREE.Vector3(sx + lx, sy + ly, lz);
    scatterPts.push(wp);

    const stem = createArchBox({ w: 0.06, d: 0.06, h: lz - 0.16, color: 0x7c8390, edgeOpacity: 0 });
    stem.group.position.set(wp.x, wp.y, 0.16);
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 12),
      new THREE.MeshStandardMaterial({ color: COL_DARK, roughness: 0.4 })
    );
    dot.position.copy(wp);
    root.add(stem.group, dot);
  }

  // Overfit zigzag TubeGeometry with progressive drawRange
  const overfitCurve = new THREE.CatmullRomCurve3(scatterPts, false, "catmullrom", 0.2);
  const tubularSegs = 220;
  const radialSegs = 8;
  const overfitGeo = new THREE.TubeGeometry(overfitCurve, tubularSegs, 0.055, radialSegs, false);
  const overfitMesh = new THREE.Mesh(
    overfitGeo,
    new THREE.MeshStandardMaterial({ color: COL_RED, emissive: COL_RED, emissiveIntensity: 0.25 })
  );
  overfitGeo.setDrawRange(0, 0);
  root.add(overfitMesh);

  // Generalization smooth blue line TubeGeometry
  const genCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(sx - 2.6, sy, 0.95),
    new THREE.Vector3(sx, sy, 2.15),
    new THREE.Vector3(sx + 2.6, sy, 3.35),
  ]);
  const genSegs = 64;
  const genGeo = new THREE.TubeGeometry(genCurve, genSegs, 0.075, radialSegs, false);
  const genMesh = new THREE.Mesh(
    genGeo,
    new THREE.MeshStandardMaterial({ color: COL_COBALT, emissive: COL_COBALT, emissiveIntensity: 0.2 })
  );
  genGeo.setDrawRange(0, 0);
  root.add(genMesh);

  // 5b: Three monumental paradigm towers around (98.0, 98.0, 0)
  const tx = 98.0;
  const ty = 98.0;
  const towerPositions = [
    [tx - 4.8, ty - 3.6, 3.4],
    [tx + 0.5, ty - 0.5, 4.3],
    [tx + 3.8, ty + 4.8, 5.1],
  ];
  const towers = [];
  const towerAnchors = [];

  towerPositions.forEach(([px, py, h], idx) => {
    const tg = new THREE.Group();
    tg.position.set(px, py, -5.6);
    const body = createArchBox({
      w: 1.9, d: 1.9, h,
      color: idx === 1 ? COL_COBALT : idx === 2 ? 0x16417c : COL_SLATE,
      edgeColor: COL_IVORY, edgeOpacity: 0.45,
    });
    const cap = createArchBox({ w: 1.4, d: 1.4, h: 0.28, color: COL_COBALT_BRIGHT, edgeColor: COL_DARK, edgeOpacity: 0.4 });
    cap.group.position.set(0, 0, h);
    tg.add(body.group, cap.group);
    applyClip(tg, floorClipPlane);
    root.add(tg);
    towers.push(tg);
    towerAnchors.push(new THREE.Vector3(px, py, h + 0.55));
  });

  // Discarded red distillation trash cube front-left of towers
  const trashPos = [tx + 2.4, ty - 4.8];
  const trashBox = createArchBox({ w: 1.35, d: 1.35, h: 1.35, color: COL_RED, edgeColor: COL_DARK, edgeOpacity: 0.6 });
  trashBox.group.position.set(trashPos[0], trashPos[1], 0);
  applyClip(trashBox.group, floorClipPlane);
  root.add(trashBox.group);
  const trashAnchor = new THREE.Vector3(trashPos[0], trashPos[1], 1.55);

  function setCurveProgress(overfitP, genP) {
    const oCount = Math.floor(Math.max(0, Math.min(1, overfitP)) * tubularSegs) * radialSegs * 6;
    const gCount = Math.floor(Math.max(0, Math.min(1, genP)) * genSegs) * radialSegs * 6;
    overfitGeo.setDrawRange(0, oCount);
    genGeo.setDrawRange(0, gCount);
  }

  return { root, towers, towerAnchors, trashBox, trashAnchor, setCurveProgress, overfitCurve, genCurve };
}
