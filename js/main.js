import * as THREE from '../vendor/three/three.module.js';
import { PORTAL_CONFIG } from './config.js?v=20261220';
import { DeskScene } from './scene.js?v=20261220';
import { detectLanguage, I18N } from './i18n.js?v=20261220';
import { sfx } from './sfx.js?v=20261220';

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
const hintPill = document.getElementById('hint-pill');

const cardEl = document.getElementById('hotspot-card');
const cardBadge = document.getElementById('card-badge');
const cardTitle = document.getElementById('card-title');
const cardDesc = document.getElementById('card-desc');
const cardAction = document.getElementById('card-action');
const cardClose = document.getElementById('card-close');

// 3D-projected floating hotspot pins (mounted directly on document.body)
const pinElements = {
  monitor: document.getElementById('pin-monitor'),
  arcade: document.getElementById('pin-arcade'),
  phone: document.getElementById('pin-phone'),
  lamp: document.getElementById('pin-lamp'),
};

let currentLang = detectLanguage();
let currentMode = PORTAL_CONFIG.defaultLighting;
let activeHotspotId = null;
let reelsState = null;

function t() {
  return I18N[currentLang] || I18N.en;
}

function getHotspotCopy(id) {
  const dict = t();
  const base = PORTAL_CONFIG.hotspots[id];
  const localized = (dict.hotspots && dict.hotspots[id]) || {};
  return {
    ...base,
    badge: localized.badge || base.badge,
    label: localized.label || base.label,
    description: localized.description || base.description,
    actionLabel: localized.actionLabel || base.actionLabel,
  };
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = currentLang;
  brandTitle.textContent = dict.brandTitle;
  brandSubtitle.textContent = dict.brandSubtitle;
  themeLabel.textContent = currentMode === 'night' ? dict.night : dict.day;
  resetBtn.setAttribute('aria-label', dict.resetLabel);
  resetBtn.setAttribute('title', dict.resetLabel);
  reelsLabel.textContent = reelsState ? dict.reelsStop : dict.reelsPlay;
  hintPill.textContent = dict.hint;

  const pinMap = {
    monitor: dict.pinMonitor,
    arcade: dict.pinArcade,
    phone: dict.pinPhone,
    lamp: dict.pinLamp,
  };
  Object.keys(pinElements).forEach((id) => {
    const el = pinElements[id];
    if (!el) return;
    const labelEl = el.querySelector('.pin-label');
    if (labelEl) labelEl.textContent = pinMap[id];
    el.setAttribute('aria-label', getHotspotCopy(id).label);
  });

  if (activeHotspotId) {
    const data = getHotspotCopy(activeHotspotId);
    cardBadge.textContent = data.badge;
    cardTitle.textContent = data.label;
    cardDesc.textContent = data.description;
    cardAction.textContent = data.actionLabel;
  }
}

// Lighting theme state
function syncThemeUI(mode) {
  currentMode = mode;
  document.body.dataset.theme = mode;
  const isNight = mode === 'night';
  const dict = t();
  themeToggleBtn.setAttribute('aria-pressed', String(isNight));
  themeIcon.textContent = isNight ? '🌙' : '☀️';
  themeLabel.textContent = isNight ? dict.night : dict.day;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isNight ? '#162138' : '#dce5f1');
}

function toggleLighting() {
  const next = currentMode === 'day' ? 'night' : 'day';
  desk.setLightingMode(next);
  syncThemeUI(next);
}

applyTranslations();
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

function easeOutCubic(tVal) {
  return 1 - Math.pow(1 - tVal, 3);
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
function showHotspotCard(id) {
  const data = getHotspotCopy(id);
  if (!data) return;
  activeHotspotId = id;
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
  activeHotspotId = null;
  desk.setActiveHotspot(null);
  cardEl.classList.remove('is-visible');
  cardEl.setAttribute('aria-hidden', 'true');
}

cardClose.addEventListener('click', hideHotspotCard);
cardAction.addEventListener('click', () => {
  if (!activeHotspotId) return;
  const data = PORTAL_CONFIG.hotspots[activeHotspotId];
  if (!data) return;
  if (data.url) {
    window.open(data.url, '_blank', 'noopener,noreferrer');
  } else if (data.id === 'lamp') {
    toggleLighting();
  }
});

// Wire floating pin clicks
Object.keys(pinElements).forEach((id) => {
  const el = pinElements[id];
  if (!el) return;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (reelsState) return;
    if (id === 'lamp') {
      toggleLighting();
    }
    showHotspotCard(id);
  });
});

// 3D-to-2D projection for floating pins
const projVec = new THREE.Vector3();
function updateFloatingPins(elapsed) {
  if (reelsState) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const bob = Math.sin(elapsed * 2.2) * 0.04;

  Object.keys(pinElements).forEach((id) => {
    const el = pinElements[id];
    const anchor = desk.hotspotAnchors[id];
    if (!el || !anchor) return;

    projVec.copy(anchor);
    projVec.y += bob;
    projVec.project(desk.camera);

    const isInFront = projVec.z >= -1 && projVec.z <= 1;
    const x = (projVec.x * 0.5 + 0.5) * width;
    const y = (-projVec.y * 0.5 + 0.5) * height;
    const isOnScreen = x >= 28 && x <= width - 28 && y >= 58 && y <= height - 68;

    if (isInFront && isOnScreen) {
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.classList.add('is-visible');
    } else {
      el.classList.remove('is-visible');
    }
  });
}

// Raycasting hover & tap
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownAt = { x: 0, y: 0, time: 0 };

function updatePointer(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function pickTarget(clientX, clientY) {
  updatePointer(clientX, clientY);
  raycaster.setFromCamera(pointer, desk.camera);
  const allTargets = desk.hotspotMeshes.concat(desk.interactiveMeshes);
  const hits = raycaster.intersectObjects(allTargets, false);
  if (hits.length > 0) {
    const data = hits[0].object.userData;
    return {
      hotspotId: data.hotspotId || null,
      easterEggId: data.easterEggId || null,
    };
  }
  return { hotspotId: null, easterEggId: null };
}

function handleEasterEggTap(id) {
  desk.triggerEasterEgg(id);
  if (id === 'keyboard') {
    sfx.playKeyClack();
  } else if (id === 'mug') {
    sfx.playCeramicClink();
  } else if (id === 'plant') {
    sfx.playLeafRustle();
  } else if (id === 'speaker') {
    const playing = sfx.toggleAmbientBeat();
    desk.setAmbientPulse(playing);
    sfx.playPopChime(playing ? 520 : 340);
  } else if (id === 'mouse') {
    sfx.playMouseClick();
  } else if (id === 'nametag') {
    sfx.playVelcroRip();
  } else if (id === 'poster') {
    sfx.playPopChime(680);
  } else if (id && id.startsWith('sticker-')) {
    sfx.playPopChime(780 + Math.random() * 140);
  }
}

// Reels 10-second cinematic flythrough
function startReelsMode() {
  hideHotspotCard();
  cameraTween = null;
  desk.controls.enabled = false;
  document.body.classList.add('reels-active');
  reelsBtn.setAttribute('aria-pressed', 'true');
  reelsLabel.textContent = t().reelsStop;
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
  reelsLabel.textContent = t().reelsPlay;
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
  const hit = pickTarget(e.clientX, e.clientY);
  desk.setHoveredHotspot(hit.hotspotId);
  canvas.classList.toggle('is-hovering', Boolean(hit.hotspotId || hit.easterEggId));
});

canvas.addEventListener('pointerdown', (e) => {
  sfx.unlock();
  pointerDownAt = { x: e.clientX, y: e.clientY, time: performance.now() };
  if (!reelsState) {
    cameraTween = null; // User drag immediately takes over
  }
});

canvas.addEventListener('pointerup', (e) => {
  const dx = e.clientX - pointerDownAt.x;
  const dy = e.clientY - pointerDownAt.y;
  const dt = performance.now() - pointerDownAt.time;
  const isTap = Math.hypot(dx, dy) < 14 && dt < 450;
  if (!isTap) return;

  if (reelsState) {
    stopReelsMode(true);
    return;
  }

  const hit = pickTarget(e.clientX, e.clientY);
  if (hit.hotspotId) {
    if (hit.hotspotId === 'lamp') {
      toggleLighting();
      sfx.playPopChime(currentMode === 'night' ? 420 : 660);
      showHotspotCard('lamp');
      return;
    }
    sfx.playPopChime(580);
    showHotspotCard(hit.hotspotId);
    return;
  }

  if (hit.easterEggId) {
    handleEasterEggTap(hit.easterEggId);
    return;
  }

  hideHotspotCard();
});

window.addEventListener('resize', () => desk.resize());

// Main animation loop
const startClock = performance.now();
let lastFrameTime = startClock;
function animate(now) {
  requestAnimationFrame(animate);
  const elapsed = (now - startClock) * 0.001;
  const frameDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) * 0.001));
  lastFrameTime = now;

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
    const tVal = easeOutCubic(Math.min(Math.max(rawT, 0), 1));
    desk.camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, tVal);
    desk.controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, tVal);
    desk.controls.update();
    if (rawT >= 1) {
      cameraTween = null;
    }
  } else {
    desk.controls.update();
  }

  desk.updateHotspotGlows(elapsed);
  desk.updatePropAnimations(frameDt, elapsed);
  desk.render();
  updateFloatingPins(elapsed);
}

requestAnimationFrame(animate);
