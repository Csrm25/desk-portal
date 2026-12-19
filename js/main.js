import * as THREE from '../vendor/three/three.module.js';
import { PORTAL_CONFIG } from './config.js';
import { DeskScene } from './scene.js';

const canvas = document.getElementById('desk-canvas');
const desk = new DeskScene(canvas);

// UI references (all top-level on document.body)
const brandTitle = document.getElementById('brand-title');
const brandSubtitle = document.getElementById('brand-subtitle');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const resetBtn = document.getElementById('reset-camera');
const reelsBtn = document.getElementById('reels-button');
const reelsLabel = document.getElementById('reels-label');
const reelsProgressBar = document.getElementById('reels-progress-bar');

const cardEl = document.getElementById('hotspot-card');
const cardBadge = document.getElementById('card-badge');
const cardTitle = document.getElementById('card-title');
const cardDesc = document.getElementById('card-desc');
const cardAction = document.getElementById('card-action');
const cardClose = document.getElementById('card-close');

brandTitle.textContent = PORTAL_CONFIG.brandTitle;
brandSubtitle.textContent = PORTAL_CONFIG.brandSubtitle;

// Lighting theme state
let currentMode = PORTAL_CONFIG.defaultLighting;
function syncThemeUI(mode) {
  currentMode = mode;
  document.body.dataset.theme = mode;
  const isNight = mode === 'night';
  themeToggleBtn.setAttribute('aria-pressed', String(isNight));
  themeIcon.textContent = isNight ? '🌙' : '☀️';
  themeLabel.textContent = isNight ? 'Night' : 'Day';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isNight ? '#0f1626' : '#dce5f1');
}

function toggleLighting() {
  const next = currentMode === 'day' ? 'night' : 'day';
  desk.setLightingMode(next);
  syncThemeUI(next);
}

syncThemeUI(currentMode);
themeToggleBtn.addEventListener('click', toggleLighting);

// Camera tween state
let cameraTween = null;
function tweenCameraTo(pos, target, durationMs = 720) {
  cameraTween = {
    startTime: performance.now(),
    duration: durationMs,
    fromPos: desk.camera.position.clone(),
    toPos: new THREE.Vector3(pos.x, pos.y, pos.z),
    fromTarget: desk.controls.target.clone(),
    toTarget: new THREE.Vector3(target.x, target.y, target.z),
  };
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function resetCamera() {
  hideHotspotCard();
  const dp = PORTAL_CONFIG.camera.defaultPosition;
  const f = desk.portraitFactor || 1;
  tweenCameraTo(
    {
      x: dp.x * f,
      y: dp.y * (1 + (f - 1) * 0.45),
      z: dp.z * f,
    },
    PORTAL_CONFIG.camera.defaultTarget,
    780
  );
}

resetBtn.addEventListener('click', resetCamera);

// Hotspot card
let activeHotspot = null;
function showHotspotCard(id) {
  const data = PORTAL_CONFIG.hotspots[id];
  if (!data) return;
  activeHotspot = data;
  desk.setActiveHotspot(id);

  cardBadge.textContent = data.badge;
  cardTitle.textContent = data.label;
  cardDesc.textContent = data.description;
  cardAction.textContent = data.actionLabel;
  cardEl.classList.add('is-visible');
  cardEl.setAttribute('aria-hidden', 'false');

  tweenCameraTo(data.focusOffset, data.focusTarget, 680);
}

function hideHotspotCard() {
  activeHotspot = null;
  desk.setActiveHotspot(null);
  cardEl.classList.remove('is-visible');
  cardEl.setAttribute('aria-hidden', 'true');
}

cardClose.addEventListener('click', hideHotspotCard);
cardAction.addEventListener('click', () => {
  if (!activeHotspot) return;
  if (activeHotspot.url) {
    window.open(activeHotspot.url, '_blank', 'noopener,noreferrer');
  } else if (activeHotspot.id === 'lamp') {
    toggleLighting();
  }
});

// Raycasting hover & tap
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownAt = { x: 0, y: 0, time: 0 };

function updatePointer(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function pickHotspot(clientX, clientY) {
  updatePointer(clientX, clientY);
  raycaster.setFromCamera(pointer, desk.camera);
  const hits = raycaster.intersectObjects(desk.hotspotMeshes, false);
  if (hits.length > 0) {
    return hits[0].object.userData.hotspotId || null;
  }
  return null;
}

// Reels 10-second cinematic flythrough
let reelsState = null;
function startReelsMode() {
  hideHotspotCard();
  cameraTween = null;
  desk.controls.enabled = false;
  document.body.classList.add('reels-active');
  reelsBtn.setAttribute('aria-pressed', 'true');
  reelsLabel.textContent = 'Stop Reels';
  reelsState = {
    startTime: performance.now(),
    duration: PORTAL_CONFIG.reelsDurationMs,
  };
}

function stopReelsMode(restoreView = false) {
  reelsState = null;
  desk.controls.enabled = true;
  document.body.classList.remove('reels-active');
  reelsBtn.setAttribute('aria-pressed', 'false');
  reelsLabel.textContent = 'Reels 運鏡';
  reelsProgressBar.style.width = '0%';
  if (restoreView) {
    resetCamera();
  }
}

reelsBtn.addEventListener('click', () => {
  if (reelsState) {
    stopReelsMode(true);
  } else {
    startReelsMode();
  }
});

// Pointer listeners
canvas.addEventListener('pointermove', (e) => {
  if (reelsState) return;
  const hitId = pickHotspot(e.clientX, e.clientY);
  desk.setHoveredHotspot(hitId);
});

canvas.addEventListener('pointerdown', (e) => {
  pointerDownAt = { x: e.clientX, y: e.clientY, time: performance.now() };
  if (!reelsState) {
    cameraTween = null; // User drag immediately takes over
  }
});

canvas.addEventListener('pointerup', (e) => {
  const dx = e.clientX - pointerDownAt.x;
  const dy = e.clientY - pointerDownAt.y;
  const dt = performance.now() - pointerDownAt.time;
  const isTap = Math.hypot(dx, dy) < 8 && dt < 360;
  if (!isTap) return;

  if (reelsState) {
    stopReelsMode(true);
    return;
  }

  const hitId = pickHotspot(e.clientX, e.clientY);
  if (!hitId) {
    hideHotspotCard();
    return;
  }

  if (hitId === 'lamp') {
    toggleLighting();
    showHotspotCard('lamp');
    return;
  }

  showHotspotCard(hitId);
});

window.addEventListener('resize', () => desk.resize());

// Main animation loop
const startClock = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const elapsed = (now - startClock) * 0.001;

  if (reelsState) {
    const rawT = (now - reelsState.startTime) / reelsState.duration;
    if (rawT >= 1) {
      stopReelsMode(true);
    } else {
      reelsProgressBar.style.width = `${(rawT * 100).toFixed(1)}%`;
      // Smooth 10s cinematic arc across the desk (scaled for portrait viewports)
      const angle = THREE.MathUtils.lerp(-1.15, 1.05, 0.5 - 0.5 * Math.cos(rawT * Math.PI));
      const f = desk.portraitFactor || 1;
      const radius = (5.45 - Math.sin(rawT * Math.PI) * 1.15) * f;
      const height = 2.75 + Math.sin(rawT * Math.PI * 2) * 0.45;
      desk.camera.position.set(
        Math.sin(angle) * radius,
        height,
        Math.cos(angle) * radius
      );
      desk.controls.target.set(
        Math.sin(rawT * Math.PI * 2) * 0.35,
        0.78 + Math.sin(rawT * Math.PI) * 0.14,
        -0.12
      );
      desk.controls.update();
    }
  } else if (cameraTween) {
    const rawT = (now - cameraTween.startTime) / cameraTween.duration;
    const t = easeOutCubic(Math.min(Math.max(rawT, 0), 1));
    desk.camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, t);
    desk.controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, t);
    desk.controls.update();
    if (rawT >= 1) {
      cameraTween = null;
    }
  } else {
    desk.controls.update();
  }

  desk.updateHotspotGlows(elapsed);
  desk.render();
}

requestAnimationFrame(animate);
