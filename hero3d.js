/**
 * Talents Academy, Mysuru — 3D Interactive Academy Logo Medallion (Three.js)
 * Built directly around the official logo texture (./assets/logo.webp):
 * - Sleek brushed-obsidian 3D medallion disc showing the real logo front & back
 * - Beveled golden-amber outer rim + emerald inner accent ring
 * - Subtle arched emerald/amber crystal leaf accents inspired by the logo canopy
 * - Soft floating floor shadow + interactive cursor tilt + scroll-linked depth
 */
import * as THREE from "three";

const canvas = document.getElementById("hero3dCanvas");
const wrap = document.getElementById("heroCanvasWrap");

if (canvas && wrap) {
  initLogoMedallion(canvas, wrap);
}

function initLogoMedallion(canvasEl, container) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch (err) {
    console.warn("WebGL unavailable:", err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.15, 7.6);

  // Studio Lighting crafted for crisp White Mode
  scene.add(new THREE.AmbientLight(0xffffff, 1.45));

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
  keyLight.position.set(4, 6, 7);
  scene.add(keyLight);

  const rimAmber = new THREE.DirectionalLight(0xfde68a, 1.6);
  rimAmber.position.set(-5, 3, -3);
  scene.add(rimAmber);

  const rimGreen = new THREE.DirectionalLight(0x86efac, 1.35);
  rimGreen.position.set(5, -3, -2);
  scene.add(rimGreen);

  // Master interactive group
  const medallionGroup = new THREE.Group();
  scene.add(medallionGroup);

  // Load the REAL Talents Academy logo texture
  const loader = new THREE.TextureLoader();
  const logoTexture = loader.load("./assets/logo.webp", (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  });
  logoTexture.colorSpace = THREE.SRGBColorSpace;

  const RADIUS = 1.82;
  const THICKNESS = 0.24;

  // 1. Sleek obsidian-slate medallion body (matches logo's dark badge cleanly on white)
  const bodyGeo = new THREE.CylinderGeometry(RADIUS, RADIUS, THICKNESS, 72);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0f17,
    roughness: 0.28,
    metalness: 0.55,
    clearcoat: 1.0,
    clearcoatRoughness: 0.14
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  medallionGroup.add(bodyMesh);

  // 2. Front & Back Logo Face Plates (actual logo artwork!)
  const faceGeo = new THREE.CircleGeometry(RADIUS - 0.08, 72);
  const faceMat = new THREE.MeshBasicMaterial({
    map: logoTexture
  });

  const frontFace = new THREE.Mesh(faceGeo, faceMat);
  frontFace.position.z = THICKNESS / 2 + 0.004;
  medallionGroup.add(frontFace);

  const backFace = new THREE.Mesh(faceGeo, faceMat);
  backFace.position.z = -THICKNESS / 2 - 0.004;
  backFace.rotation.y = Math.PI;
  medallionGroup.add(backFace);

  // 3. Luxury Metallic Golden-Amber Outer Bezel Ring
  const goldRimGeo = new THREE.TorusGeometry(RADIUS + 0.02, 0.055, 24, 96);
  const goldRimMat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    metalness: 0.82,
    roughness: 0.22,
    clearcoat: 0.9
  });
  const goldRimFront = new THREE.Mesh(goldRimGeo, goldRimMat);
  goldRimFront.position.z = THICKNESS / 2 - 0.01;
  medallionGroup.add(goldRimFront);

  const goldRimBack = goldRimFront.clone();
  goldRimBack.position.z = -THICKNESS / 2 + 0.01;
  medallionGroup.add(goldRimBack);

  // 4. Delicate Emerald Accent Halo Ring floating around the logo
  const emeraldHaloGeo = new THREE.TorusGeometry(RADIUS + 0.36, 0.018, 16, 100);
  const emeraldHaloMat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    metalness: 0.45,
    roughness: 0.25,
    transparent: true,
    opacity: 0.65
  });
  const emeraldHalo = new THREE.Mesh(emeraldHaloGeo, emeraldHaloMat);
  emeraldHalo.rotation.x = 0.28;
  emeraldHalo.rotation.y = -0.2;
  medallionGroup.add(emeraldHalo);

  // 5. Subtle Arched Emerald Leaves & Golden Sparks echoing the logo's canopy
  const leafGeo = new THREE.OctahedronGeometry(0.11, 0);
  leafGeo.scale(0.85, 1.55, 0.32);

  const leaves = [];
  const leafCount = 16;
  for (let i = 0; i < leafCount; i++) {
    const t = i / (leafCount - 1);
    const angle = (t - 0.5) * Math.PI * 1.15;
    const dist = RADIUS + 0.58 + (i % 2) * 0.14;
    const isGold = i % 4 === 0;
    const mat = new THREE.MeshPhysicalMaterial({
      color: isGold ? 0xf59e0b : (i % 2 === 0 ? 0x16a34a : 0x22c55e),
      roughness: 0.25,
      metalness: isGold ? 0.55 : 0.15,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.9
    });

    const mesh = new THREE.Mesh(leafGeo, mat);
    const x = Math.sin(angle) * dist;
    const y = Math.cos(angle) * dist * 0.94 + 0.1;
    const z = Math.sin(i * 1.7) * 0.32;
    mesh.position.set(x, y, z);
    mesh.rotation.set(0.2, 0, -angle);
    medallionGroup.add(mesh);

    leaves.push({
      mesh,
      baseY: y,
      phase: i * 0.55,
      speed: 1.0 + (i % 3) * 0.35
    });
  }

  // 6. Soft Ground Contact Shadow Disc
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d");
  const grad = sctx.createRadialGradient(128, 128, 18, 128, 128, 118);
  grad.addColorStop(0, "rgba(15, 23, 42, 0.22)");
  grad.addColorStop(0.55, "rgba(15, 23, 42, 0.08)");
  grad.addColorStop(1, "rgba(15, 23, 42, 0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);

  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowGeo = new THREE.PlaneGeometry(3.8, 1.1);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.set(0, -2.35, -0.15);
  shadowMesh.rotation.x = -0.35;
  scene.add(shadowMesh);

  // Resize handler with aspect-aware camera distance so medallion never clips on mobile
  function resize() {
    const w = container.clientWidth || 440;
    const h = container.clientHeight || 440;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back slightly on narrow or compact viewports so halo + leaves stay 100% framed
    if (w < 460) {
      camera.position.z = Math.max(8.4, 8.2 / Math.max(camera.aspect, 0.78));
    } else if (camera.aspect < 1) {
      camera.position.z = 7.6 / Math.max(camera.aspect, 0.82);
    } else {
      camera.position.z = 7.6;
    }
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Cursor / pointer interactive tilt
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function updatePointer(clientX, clientY) {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.tx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.ty = ((clientY - rect.top) / rect.height - 0.5) * 2;
  }

  window.addEventListener("pointermove", (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  container.addEventListener("pointerleave", () => {
    pointer.tx = 0;
    pointer.ty = 0;
  });

  // Pause rendering when offscreen
  let isVisible = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0.05 }
    );
    io.observe(container);
  }

  const clock = new THREE.Clock();

  function renderFrame() {
    const t = clock.getElapsedTime();
    const scrollP = Math.min(window.scrollY / 850, 1);

    pointer.x += (pointer.tx - pointer.x) * 0.065;
    pointer.y += (pointer.ty - pointer.y) * 0.065;

    // Gentle hover float + cursor tilt + smooth scroll rotation
    const floatY = Math.sin(t * 1.15) * 0.12;
    medallionGroup.position.y = floatY - scrollP * 0.25;
    medallionGroup.rotation.y = Math.sin(t * 0.45) * 0.16 + pointer.x * 0.42 + scrollP * 0.55;
    medallionGroup.rotation.x = Math.cos(t * 0.38) * 0.06 + pointer.y * 0.24;

    // Halo breathes delicately
    emeraldHalo.rotation.z = t * 0.14;
    emeraldHalo.rotation.x = 0.28 + Math.sin(t * 0.6) * 0.08;

    // Canopy leaves gently float
    leaves.forEach((l) => {
      l.mesh.position.y = l.baseY + Math.sin(t * l.speed + l.phase) * 0.065;
    });

    // Subtle ground shadow response to float height
    const s = 1 - floatY * 0.45;
    shadowMesh.scale.set(s, s, 1);

    renderer.render(scene, camera);
  }

  if (prefersReduced) {
    renderFrame();
    return;
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    renderFrame();
  }
  animate();
}
