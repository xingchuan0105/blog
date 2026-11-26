/**
 * Reusable Z-up True Isometric 2.5D Three.js Stage Engine.
 * Strictly enforces OrthographicCamera parallel projection, 3-face directional lighting,
 * and deterministic world-to-screen projection for SVG & DOM overlays.
 */
import * as THREE from "../vendor/three.module.min.js";

export function createIsoStage(canvas, width = 1920, height = 1080) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const baseHalfH = 7.2;
  const aspect = width / height;
  const camera = new THREE.OrthographicCamera(
    -baseHalfH * aspect,
    baseHalfH * aspect,
    baseHalfH,
    -baseHalfH,
    -200,
    300
  );
  camera.up.set(0, 0, 1);

  const ambient = new THREE.AmbientLight(0xffffff, 0.52);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x2c323d, 0.42);
  // Three.js HemisphereLight defaults to Y-up; rotate/position in Z-up so sky is +Z
  hemi.position.set(0, 0, 50);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.28);
  scene.add(ambient, hemi, keyLight, keyLight.target);

  return { THREE, renderer, scene, camera, ambient, hemi, keyLight, width, height };
}

const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _lightDir = new THREE.Vector3();
const _upZ = new THREE.Vector3(0, 0, 1);

/**
 * Updates orthographic isometric camera and keeps directional light locked
 * to upper-left so top face > left face > right face brightness holds at any yaw.
 */
export function updateIsoCamera(
  camera,
  keyLight,
  {
    target = new THREE.Vector3(0, 0, 0),
    distance = 40,
    yaw = 0,
    pitch = Math.atan(1 / Math.SQRT2),
    zoom = 1,
  } = {}
) {
  const az = -Math.PI / 4 + yaw;
  const hor = Math.cos(pitch) * distance;
  const ver = Math.sin(pitch) * distance;

  camera.position.set(
    target.x + Math.cos(az) * hor,
    target.y + Math.sin(az) * hor,
    target.z + ver
  );
  camera.lookAt(target);
  camera.zoom = zoom;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  _fwd.subVectors(target, camera.position).normalize();
  _right.crossVectors(_fwd, _upZ).normalize();
  _camUp.crossVectors(_right, _fwd).normalize();

  _lightDir
    .set(0, 0, 0)
    .addScaledVector(_right, -0.74)
    .addScaledVector(_camUp, 0.76)
    .addScaledVector(_fwd, -0.4);
  _lightDir.normalize();

  keyLight.position.copy(target).addScaledVector(_lightDir, 60);
  keyLight.target.position.copy(target);
  keyLight.target.updateMatrixWorld();
}

/**
 * Builds a Z-up box resting at z=0..h with crisp optional architectural edge strokes.
 */
export function createArchBox({
  w = 1,
  d = 1,
  h = 1,
  color = 0xf4f1ea,
  edgeColor = 0x181a1f,
  edgeOpacity = 0.35,
  opacity = 1,
  transparent = false,
  roughness = 0.82,
  metalness = 0.04,
  emissive = 0x000000,
  emissiveIntensity = 0,
} = {}) {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, d, h);
  geo.translate(0, 0, h / 2);

  const material = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    opacity,
    transparent: transparent || opacity < 1,
    emissive,
    emissiveIntensity,
  });
  const mesh = new THREE.Mesh(geo, material);
  group.add(mesh);

  let edges = null;
  let edgeMaterial = null;
  if (edgeOpacity > 0) {
    const edgeGeo = new THREE.EdgesGeometry(geo);
    edgeMaterial = new THREE.LineBasicMaterial({
      color: edgeColor,
      transparent: edgeOpacity < 1,
      opacity: edgeOpacity,
    });
    edges = new THREE.LineSegments(edgeGeo, edgeMaterial);
    group.add(edges);
  }

  return { group, mesh, edges, material, edgeMaterial };
}

/**
 * Creates a crisp Swiss-Grid architectural floor on Z = zLevel.
 */
export function createSwissGrid({
  xMin = -16,
  xMax = 78,
  yMin = -24,
  yMax = 24,
  step = 1.5,
  majorEvery = 4,
  z = 0,
  minorColor = 0x181a1f,
  minorOpacity = 0.08,
  majorColor = 0x181a1f,
  majorOpacity = 0.16,
} = {}) {
  const minorPts = [];
  const majorPts = [];

  const nx0 = Math.ceil(xMin / step);
  const nx1 = Math.floor(xMax / step);
  for (let ix = nx0; ix <= nx1; ix++) {
    const x = ix * step;
    const arr = ix % majorEvery === 0 ? majorPts : minorPts;
    arr.push(x, yMin, z, x, yMax, z);
  }

  const ny0 = Math.ceil(yMin / step);
  const ny1 = Math.floor(yMax / step);
  for (let iy = ny0; iy <= ny1; iy++) {
    const y = iy * step;
    const arr = iy % majorEvery === 0 ? majorPts : minorPts;
    arr.push(xMin, y, z, xMax, y, z);
  }

  const group = new THREE.Group();

  const minorGeo = new THREE.BufferGeometry();
  minorGeo.setAttribute("position", new THREE.Float32BufferAttribute(minorPts, 3));
  const minorMat = new THREE.LineBasicMaterial({
    color: minorColor,
    transparent: true,
    opacity: minorOpacity,
  });
  group.add(new THREE.LineSegments(minorGeo, minorMat));

  const majorGeo = new THREE.BufferGeometry();
  majorGeo.setAttribute("position", new THREE.Float32BufferAttribute(majorPts, 3));
  const majorMat = new THREE.LineBasicMaterial({
    color: majorColor,
    transparent: true,
    opacity: majorOpacity,
  });
  group.add(new THREE.LineSegments(majorGeo, majorMat));

  return { group, minorMat, majorMat };
}

const _proj = new THREE.Vector3();

/**
 * Projects a world-space 3D vector to 1920x1080 screen coordinates.
 */
export function projectToScreen(vec3, camera, width = 1920, height = 1080) {
  _proj.copy(vec3).project(camera);
  return {
    x: (_proj.x * 0.5 + 0.5) * width,
    y: (-_proj.y * 0.5 + 0.5) * height,
  };
}

export function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
