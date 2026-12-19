import * as THREE from '../vendor/three/three.module.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
import { PORTAL_CONFIG } from './config.js';

function createRoundedCanvasTexture(width, height, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const USE_REAL_ASSETS = false;
const sharedTextureLoader = new THREE.TextureLoader();

function loadTextureWithFallback(url, fallbackTex, material, maxAnisotropy = 4) {
  material.map = fallbackTex;
  if ('emissiveMap' in material && material.emissiveMap) {
    material.emissiveMap = fallbackTex;
  }
  material.needsUpdate = true;

  if (!USE_REAL_ASSETS) return;

  sharedTextureLoader.load(
    url,
    (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = Math.min(4, maxAnisotropy);
      material.map = loaded;
      if ('emissiveMap' in material && material.emissiveMap) {
        material.emissiveMap = loaded;
      }
      material.needsUpdate = true;
    },
    undefined,
    () => {
      // Keep clean procedural fallback silently when assets/*.jpg is not yet uploaded
    }
  );
}

function createWoodGrainTexture() {
  return createRoundedCanvasTexture(512, 256, (ctx, w, h) => {
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#d6b690');
    base.addColorStop(0.5, '#cca982');
    base.addColorStop(1, '#c7a278');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 60; i++) {
      const y = (i / 60) * h;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(130, 88, 48, 0.08)' : 'rgba(255, 240, 215, 0.07)';
      ctx.lineWidth = 1.5 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + Math.sin(i) * 4, w * 0.7, y - Math.cos(i) * 4, w, y);
      ctx.stroke();
    }
  });
}

function createMonitorScreenTexture() {
  return createRoundedCanvasTexture(640, 380, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0a1938');
    bg.addColorStop(1, '#13306d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, 0, w, 50);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 21px -apple-system, sans-serif';
    ctx.fillText('Running Man 3D Games Hub', 24, 32);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 14px -apple-system, sans-serif';
    ctx.fillText('● 4 GAMES', w - 108, 31);

    // 2x2 Mini-game cards
    const games = [
      { title: 'Pirate Barrel', sub: 'POP-UP 3D', accent: '#f59e0b', icon: '☠' },
      { title: 'Ddakji', sub: 'FLIP BATTLE', accent: '#ef4444', icon: '◆' },
      { title: 'Nametag', sub: 'TAG RIP RACE', accent: '#3b82f6', icon: 'R' },
      { title: 'Water Gun', sub: 'SPLASH ARENA', accent: '#14b8a6', icon: '≈' },
    ];
    games.forEach((g, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 24 + col * 304;
      const y = 72 + row * 138;
      const cw = 288;
      const ch = 120;

      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, y, cw, ch);

      // Left accent bar
      ctx.fillStyle = g.accent;
      ctx.fillRect(x, y, 8, ch);

      // Icon badge
      ctx.fillStyle = g.accent;
      ctx.beginPath();
      ctx.arc(x + 48, y + ch / 2, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(g.icon, x + 48, y + ch / 2 + 1);

      // Labels
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px -apple-system, sans-serif';
      ctx.fillText(g.title, x + 88, y + 54);
      ctx.fillStyle = 'rgba(226,238,255,0.75)';
      ctx.font = '600 13px -apple-system, sans-serif';
      ctx.fillText(g.sub, x + 88, y + 78);

      // Play pill
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(x + cw - 72, y + ch - 34, 58, 22);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px -apple-system, sans-serif';
      ctx.fillText('PLAY ▸', x + cw - 60, y + ch - 19);
    });

    // Subtle bottom bar
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '600 12px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CS.__RM  ·  SELECT A MINI-GAME TO PLAY', w / 2, h - 14);
  });
}

function createArcadeScreenTexture() {
  return createRoundedCanvasTexture(280, 240, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1a1038');
    bg.addColorStop(1, '#3b185f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Horizon glow
    ctx.fillStyle = '#ff4d94';
    ctx.beginPath();
    ctx.arc(w / 2, 128, 48, 0, Math.PI * 2);
    ctx.fill();

    // Retro grid floor
    ctx.fillStyle = '#140c29';
    ctx.fillRect(0, 128, w, h - 128);
    ctx.strokeStyle = '#4de8ff';
    ctx.lineWidth = 2;
    for (let y = 140; y < h; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + i * 16, 128);
      ctx.lineTo(w / 2 + i * 74, h);
      ctx.stroke();
    }

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RUNNING MAN 3D', w / 2, 42);
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 13px -apple-system, sans-serif';
    ctx.fillText('PRESS START', w / 2, 66);
  });
}

function createPhoneScreenTexture() {
  return createRoundedCanvasTexture(220, 420, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#2a1b4e');
    bg.addColorStop(0.5, '#c83e74');
    bg.addColorStop(1, '#f49a4e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Play circle
    ctx.fillStyle = 'rgba(255,255,255,0.26)';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 - 12, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 9, h / 2 - 26);
    ctx.lineTo(w / 2 + 16, h / 2 - 12);
    ctx.lineTo(w / 2 - 9, h / 2 + 2);
    ctx.closePath();
    ctx.fill();

    // Footer text with subtle IG gradient ring icon
    const ringGrad = ctx.createLinearGradient(18, h - 72, 46, h - 44);
    ringGrad.addColorStop(0, '#feda75');
    ringGrad.addColorStop(0.5, '#d62976');
    ringGrad.addColorStop(1, '#4f5bd5');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(30, h - 58, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(30, h - 58, 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('@cs.__rm', 48, h - 52);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '500 13px -apple-system, sans-serif';
    ctx.fillText('Running Man · Reels', 20, h - 28);
  });
}

export class DeskScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = PORTAL_CONFIG.defaultLighting;
    this.hoveredId = null;
    this.activeId = null;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xdce5f1);
    this.scene.fog = new THREE.Fog(0xdce5f1, 14, 30);

    const width = window.innerWidth;
    const height = window.innerHeight;
    const aspect = width / Math.max(height, 1);
    this.portraitFactor = aspect < 1 ? Math.min(1.82, 1.06 / Math.max(aspect, 0.56)) : 1;
    const fov = aspect < 1 ? Math.min(50, 38 + (1 - aspect) * 18) : 38;
    this.camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 60);
    const dp = PORTAL_CONFIG.camera.defaultPosition;
    this.camera.position.set(
      dp.x * this.portraitFactor,
      dp.y * (1 + (this.portraitFactor - 1) * 0.45),
      dp.z * this.portraitFactor
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = PORTAL_CONFIG.camera.minDistance;
    this.controls.maxDistance = PORTAL_CONFIG.camera.maxDistance * this.portraitFactor;
    this.controls.minPolarAngle = PORTAL_CONFIG.camera.minPolarAngle;
    this.controls.maxPolarAngle = PORTAL_CONFIG.camera.maxPolarAngle;
    this.controls.minAzimuthAngle = PORTAL_CONFIG.camera.minAzimuthAngle;
    this.controls.maxAzimuthAngle = PORTAL_CONFIG.camera.maxAzimuthAngle;
    const dt = PORTAL_CONFIG.camera.defaultTarget;
    this.controls.target.set(dt.x, dt.y, dt.z);
    this.controls.update();

    this.hotspotMeshes = [];
    this.interactiveMeshes = [];
    this.hotspotMaterials = new Map();
    this.glowLights = {};
    this.keyMeshes = [];
    this.stickerMeshes = [];
    this.steamPuffs = [];
    this.ledColors = [0x2d7dff, 0xf59e0b, 0x14b8a6, 0xa855f7]; // RM Blue -> Warm Gold -> Mint Cyan -> Lavender
    this.ledColorIndex = 0;
    this.ambientPulseActive = false;
    this.eeState = {
      kbWave: -1,
      mugShake: 0,
      plantVel: 0,
      plantAngle: 0,
      speakerPulse: 0,
      mouseGlide: 0,
      tagPeel: -1,
      posterSwing: 0,
      posterVel: 0,
      stickerTimers: [0, 0, 0],
    };
    this.hotspotAnchors = {
      monitor: new THREE.Vector3(0, 2.08, -0.58),
      arcade: new THREE.Vector3(-1.62, 1.28, 0.42),
      phone: new THREE.Vector3(1.68, 1.12, 0.48),
      lamp: new THREE.Vector3(1.9, 1.98, -0.55),
    };

    this._buildLights();
    this._buildBackdropAndDesk();
    this._buildKeyboardAndMat();
    this._buildDecorProps();
    this._buildMonitor();
    this._buildArcade();
    this._buildPhone();
    this._buildLamp();
    this._buildRunningManWallDecor();

    this.setLightingMode(this.mode, true);
  }

  _buildLights() {
    this.hemiLight = new THREE.HemisphereLight(0xf6f9ff, 0x9aa6b8, 0.95);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff8ef, 1.8);
    this.keyLight.position.set(5.5, 8.5, 6.0);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 22;
    this.keyLight.shadow.camera.left = -5.5;
    this.keyLight.shadow.camera.right = 5.5;
    this.keyLight.shadow.camera.top = 5.5;
    this.keyLight.shadow.camera.bottom = -5.5;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x88b4ff, 0.55);
    this.rimLight.position.set(-5.0, 4.0, -4.5);
    this.scene.add(this.rimLight);

    this.lampSpot = new THREE.PointLight(0xffbc75, 0.0, 7.5, 1.6);
    this.lampSpot.position.set(1.55, 1.65, -0.35);
    this.lampSpot.castShadow = true;
    this.lampSpot.shadow.mapSize.set(1024, 1024);
    this.lampSpot.shadow.bias = -0.001;
    this.scene.add(this.lampSpot);

    this.monitorGlow = new THREE.PointLight(0x4ba3ff, 0.2, 4.8, 1.8);
    this.monitorGlow.position.set(0, 1.38, 0.48);
    this.scene.add(this.monitorGlow);

    this.arcadeGlow = new THREE.PointLight(0xff5ea8, 0.14, 3.0, 2.0);
    this.arcadeGlow.position.set(-1.32, 0.88, 1.05);
    this.scene.add(this.arcadeGlow);

    this.phoneGlow = new THREE.PointLight(0xff8e53, 0.12, 2.6, 2.0);
    this.phoneGlow.position.set(1.36, 1.08, 1.12);
    this.scene.add(this.phoneGlow);
  }

  _buildBackdropAndDesk() {
    // Subtle room floor plane
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e4,
      roughness: 0.92,
      metalness: 0.02,
    });
    this.floorMat = floorMat;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(18, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.6;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle curved back wall accent
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xe3ebf5,
      roughness: 0.95,
      metalness: 0.0,
    });
    this.wallMat = wallMat;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 8, 0.25), wallMat);
    backWall.position.set(0, 2.2, -3.2);
    backWall.receiveShadow = true;
    this.scene.add(backWall);

    // Cozy oak tabletop with subtle wood grain
    const woodTex = createWoodGrainTexture();
    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.62,
      metalness: 0.03,
    });
    const tabletop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 2.7), woodMat);
    tabletop.position.set(0, 0.16, 0);
    tabletop.castShadow = true;
    tabletop.receiveShadow = true;
    this.scene.add(tabletop);

    // Matte dark desk legs
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x2b3240,
      roughness: 0.45,
      metalness: 0.45,
    });
    const legPositions = [
      [-2.25, -0.76, -1.05],
      [2.25, -0.76, -1.05],
      [-2.25, -0.76, 1.05],
      [2.25, -0.76, 1.05],
    ];
    legPositions.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.052, 1.72, 16), legMat);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      leg.receiveShadow = true;
      this.scene.add(leg);
    });
  }

  _buildKeyboardAndMat() {
    // Felt desk mat
    const matMaterial = new THREE.MeshStandardMaterial({
      color: 0x353f4e,
      roughness: 0.9,
      metalness: 0.02,
    });
    const deskMat = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.025, 1.15), matMaterial);
    deskMat.position.set(0, 0.262, 0.34);
    deskMat.receiveShadow = true;
    this.scene.add(deskMat);

    // Keyboard body
    const kbGroup = new THREE.Group();
    kbGroup.position.set(0, 0.295, 0.38);

    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.06, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.4, metalness: 0.35 })
    );
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    kbGroup.add(chassis);

    // Subtle RGB strip under keyboard
    const rgbMat = new THREE.MeshStandardMaterial({
      color: 0x62a8ff,
      emissive: 0x3d88ff,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    });
    this.kbStripMat = rgbMat;
    const rgbStrip = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.015, 0.03), rgbMat);
    rgbStrip.position.set(0, -0.02, 0.255);
    kbGroup.add(rgbStrip);

    // Keycaps grid
    const keyMat = new THREE.MeshStandardMaterial({ color: 0xf1f3f8, roughness: 0.55 });
    const accentKeyMat = new THREE.MeshStandardMaterial({ color: 0x3d6bff, roughness: 0.45 });
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 12; col++) {
        const isSpace = row === 3 && col >= 4 && col <= 7;
        if (isSpace && col > 4) continue;
        const kw = isSpace ? 0.38 : 0.085;
        const isAccent = (row === 0 && col === 0) || (row === 2 && col === 11);
        const key = new THREE.Mesh(
          new THREE.BoxGeometry(kw, 0.028, 0.075),
          isAccent ? accentKeyMat : keyMat
        );
        const x = -0.58 + col * 0.105 + (isSpace ? 0.155 : 0);
        const z = -0.16 + row * 0.105;
        key.position.set(x, 0.04, z);
        key.castShadow = true;
        key.userData.baseY = 0.04;
        key.userData.col = col;
        kbGroup.add(key);
        this.keyMeshes.push(key);
      }
    }
    this.scene.add(kbGroup);
    this._registerEasterEgg('keyboard', kbGroup);

    // Sleek wireless mouse on right side of desk mat
    const mouseGroup = new THREE.Group();
    mouseGroup.position.set(1.02, 0.305, 0.32);
    const mouseBody = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.115, 0.14, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0x252c3a, roughness: 0.32, metalness: 0.25 })
    );
    mouseBody.rotation.x = Math.PI / 2;
    mouseBody.scale.set(1, 1, 0.56);
    mouseBody.castShadow = true;
    mouseBody.receiveShadow = true;
    mouseGroup.add(mouseBody);

    const scrollWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.045, 14),
      new THREE.MeshStandardMaterial({ color: 0x8ea4c8, roughness: 0.3, metalness: 0.65 })
    );
    scrollWheel.rotation.z = Math.PI / 2;
    scrollWheel.position.set(0, 0.056, -0.06);
    mouseGroup.add(scrollWheel);

    this.mouseGroup = mouseGroup;
    this.mouseBaseX = 1.02;
    this.mouseBaseZ = 0.32;
    this.scene.add(mouseGroup);
    this._registerEasterEgg('mouse', mouseGroup);
  }

  _buildDecorProps() {
    // Studio speaker on left-back
    const speakerGroup = new THREE.Group();
    speakerGroup.position.set(-1.72, 0.56, -0.62);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.62, 0.44),
      new THREE.MeshStandardMaterial({ color: 0x222731, roughness: 0.5, metalness: 0.25 })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    speakerGroup.add(body);

    const woofer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.12, 0.04, 24),
      new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.35 })
    );
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(0, -0.07, 0.21);
    speakerGroup.add(woofer);

    const tweeter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.03, 20),
      new THREE.MeshStandardMaterial({ color: 0xd9a15b, roughness: 0.3, metalness: 0.6 })
    );
    tweeter.rotation.x = Math.PI / 2;
    tweeter.position.set(0, 0.17, 0.21);
    speakerGroup.add(tweeter);
    this.speakerWoofer = woofer;
    this.scene.add(speakerGroup);
    this._registerEasterEgg('speaker', speakerGroup);

    // Mini ceramic coffee mug (hollow open-top so coffee is clearly visible)
    const mugGroup = new THREE.Group();
    mugGroup.position.set(1.06, 0.36, 0.62);
    const mugMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee6,
      roughness: 0.32,
      side: THREE.DoubleSide,
    });
    const mugWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.1, 0.22, 24, 1, true),
      mugMat
    );
    mugWall.castShadow = true;
    mugWall.receiveShadow = true;
    mugGroup.add(mugWall);

    const mugBottom = new THREE.Mesh(new THREE.CircleGeometry(0.099, 24), mugMat);
    mugBottom.rotation.x = -Math.PI / 2;
    mugBottom.position.y = -0.108;
    mugGroup.add(mugBottom);

    const mugRim = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.011, 12, 28), mugMat);
    mugRim.rotation.x = Math.PI / 2;
    mugRim.position.y = 0.11;
    mugGroup.add(mugRim);

    const coffee = new THREE.Mesh(
      new THREE.CircleGeometry(0.098, 24),
      new THREE.MeshStandardMaterial({ color: 0x2b170b, roughness: 0.18 })
    );
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 0.088;
    mugGroup.add(coffee);

    // Pooled translucent steam puffs (reused, zero memory leaks)
    const puffGeo = new THREE.SphereGeometry(0.042, 10, 10);
    for (let i = 0; i < 6; i++) {
      const puffMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const puff = new THREE.Mesh(puffGeo, puffMat);
      puff.position.set(0, 0.14, 0);
      mugGroup.add(puff);
      this.steamPuffs.push({ mesh: puff, life: 0, maxLife: 1.5, phase: i * 0.9, driftX: (i % 2 === 0 ? 1 : -1) * 0.045 });
    }

    this.mugGroup = mugGroup;
    this.mugBaseX = 1.06;
    this.mugBaseZ = 0.62;
    this.scene.add(mugGroup);
    this._registerEasterEgg('mug', mugGroup);

    // Tiny potted plant (positioned clear of the console and speaker)
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-2.26, 0.39, 0.88);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.11, 0.28, 20),
      new THREE.MeshStandardMaterial({ color: 0xc97b5d, roughness: 0.72 })
    );
    pot.castShadow = true;
    plantGroup.add(pot);

    const leavesPivot = new THREE.Group();
    leavesPivot.position.set(0, 0.14, 0);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f9164, roughness: 0.68 });
    const leaf1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), leafMat);
    leaf1.position.set(0, 0.1, 0);
    leaf1.castShadow = true;
    leavesPivot.add(leaf1);

    const leaf2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), leafMat);
    leaf2.position.set(0.1, 0.2, 0.04);
    leaf2.castShadow = true;
    leavesPivot.add(leaf2);
    plantGroup.add(leavesPivot);

    this.plantLeavesPivot = leavesPivot;
    this.scene.add(plantGroup);
    this._registerEasterEgg('plant', plantGroup);
  }

  _registerEasterEgg(id, group) {
    group.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.easterEggId = id;
        this.interactiveMeshes.push(obj);
      }
    });
  }

  _registerHotspot(id, group, glowMat, baseIntensity) {
    group.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.hotspotId = id;
        this.hotspotMeshes.push(obj);
      }
    });
    this.hotspotMaterials.set(id, { mat: glowMat, baseIntensity });
  }

  _buildMonitor() {
    const group = new THREE.Group();
    group.position.set(0, 0.25, -0.58);

    // Stand base
    const standMat = new THREE.MeshStandardMaterial({ color: 0xc8ced8, roughness: 0.32, metalness: 0.65 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.44), standMat);
    base.position.y = 0.02;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.08), standMat);
    neck.position.set(0, 0.3, -0.1);
    neck.castShadow = true;
    group.add(neck);

    // Monitor chassis
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 1.34, 0.09),
      new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.38, metalness: 0.45 })
    );
    frame.position.set(0, 1.06, 0);
    frame.castShadow = true;
    frame.receiveShadow = true;
    group.add(frame);

    // Screen surface (real image from assets/rm-monitor.jpg with procedural fallback)
    const screenTex = createMonitorScreenTexture();
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.68,
      roughness: 0.56,
      metalness: 0.0,
    });
    loadTextureWithFallback('assets/rm-monitor.jpg', screenTex, screenMat, this.renderer.capabilities.getMaxAnisotropy());
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 1.22), screenMat);
    screen.position.set(0, 1.06, 0.048);
    group.add(screen);

    this.scene.add(group);
    this._registerHotspot('monitor', group, screenMat, 0.72);
  }

  _buildArcade() {
    const group = new THREE.Group();
    group.position.set(-1.62, 0.25, 0.42);
    group.rotation.y = 0.38;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2f254f,
      roughness: 0.42,
      metalness: 0.2,
    });
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.56), bodyMat);
    cabinet.position.y = 0.39;
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    group.add(cabinet);

    // Slanted control deck
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.14, 0.26),
      new THREE.MeshStandardMaterial({ color: 0x43356d, roughness: 0.4 })
    );
    deck.position.set(0, 0.24, 0.32);
    deck.rotation.x = 0.28;
    deck.castShadow = true;
    group.add(deck);

    // Joystick + buttons
    const stick = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xff4d94, roughness: 0.25 })
    );
    stick.position.set(-0.18, 0.35, 0.34);
    group.add(stick);

    const btnMat = new THREE.MeshStandardMaterial({ color: 0x4de8ff, roughness: 0.3 });
    const btn1 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.025, 14), btnMat);
    btn1.position.set(0.1, 0.32, 0.33);
    group.add(btn1);
    const btn2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.025, 14),
      new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.3 })
    );
    btn2.position.set(0.2, 0.3, 0.36);
    group.add(btn2);

    // Arcade screen
    const screenTex = createArcadeScreenTexture();
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.22,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.44), screenMat);
    screen.position.set(0, 0.54, 0.285);
    screen.rotation.x = -0.1;
    group.add(screen);

    this.scene.add(group);
    this._registerHotspot('arcade', group, screenMat, 0.85);
  }

  _buildPhone() {
    const group = new THREE.Group();
    group.position.set(1.55, 0.25, 0.48);
    group.rotation.y = -0.36;

    // Minimal aluminum stand
    const standMat = new THREE.MeshStandardMaterial({ color: 0xd0d6e0, roughness: 0.3, metalness: 0.72 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.028, 0.3), standMat);
    base.position.y = 0.014;
    base.castShadow = true;
    group.add(base);

    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.32, 0.04), standMat);
    cradle.position.set(0, 0.16, -0.05);
    cradle.rotation.x = -0.26;
    group.add(cradle);

    // Realistic iPhone Pro assembly
    const phonePivot = new THREE.Group();
    phonePivot.position.set(0, 0.39, 0.01);
    phonePivot.rotation.x = -0.26;

    // Extruded rounded titanium chassis
    const pw = 0.34;
    const ph = 0.69;
    const pr = 0.052;
    const shape = new THREE.Shape();
    shape.moveTo(-pw / 2 + pr, -ph / 2);
    shape.lineTo(pw / 2 - pr, -ph / 2);
    shape.quadraticCurveTo(pw / 2, -ph / 2, pw / 2, -ph / 2 + pr);
    shape.lineTo(pw / 2, ph / 2 - pr);
    shape.quadraticCurveTo(pw / 2, ph / 2, pw / 2 - pr, ph / 2);
    shape.lineTo(-pw / 2 + pr, ph / 2);
    shape.quadraticCurveTo(-pw / 2, ph / 2, -pw / 2, ph / 2 - pr);
    shape.lineTo(-pw / 2, -ph / 2 + pr);
    shape.quadraticCurveTo(-pw / 2, -ph / 2, -pw / 2 + pr, -ph / 2);

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 3,
      curveSegments: 10,
    });
    bodyGeo.center();

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x3b3f48,
      roughness: 0.28,
      metalness: 0.85,
    });
    const body = new THREE.Mesh(bodyGeo, titaniumMat);
    body.castShadow = true;
    body.receiveShadow = true;
    phonePivot.add(body);

    // Subtle side buttons (power on right, volume + action on left)
    const btnMat = new THREE.MeshStandardMaterial({ color: 0x525866, roughness: 0.25, metalness: 0.9 });
    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.095, 0.016), btnMat);
    powerBtn.position.set(pw / 2 + 0.006, 0.11, 0);
    phonePivot.add(powerBtn);

    const volUp = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.068, 0.016), btnMat);
    volUp.position.set(-pw / 2 - 0.006, 0.14, 0);
    phonePivot.add(volUp);

    const volDown = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.068, 0.016), btnMat);
    volDown.position.set(-pw / 2 - 0.006, 0.055, 0);
    phonePivot.add(volDown);

    const actionBtn = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.038, 0.016), btnMat);
    actionBtn.position.set(-pw / 2 - 0.006, 0.225, 0);
    phonePivot.add(actionBtn);

    // Slim dark bezel
    const bezel = new THREE.Mesh(
      new THREE.PlaneGeometry(0.312, 0.656),
      new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.35 })
    );
    bezel.position.set(0, 0, 0.023);
    phonePivot.add(bezel);

    // Screen surface (real image from assets/ig-screen.jpg with procedural fallback)
    const screenTex = createPhoneScreenTexture();
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
      roughness: 0.44,
      metalness: 0.0,
    });
    loadTextureWithFallback('assets/ig-screen.jpg', screenTex, screenMat, this.renderer.capabilities.getMaxAnisotropy());
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.296, 0.636), screenMat);
    screen.position.set(0, 0, 0.025);
    phonePivot.add(screen);

    // Dynamic Island pill cutout
    const island = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.014, 0.062, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.2 })
    );
    island.rotation.z = Math.PI / 2;
    island.position.set(0, 0.278, 0.028);
    phonePivot.add(island);

    // Triple-lens rear camera bump
    const camBump = new THREE.Mesh(
      new THREE.BoxGeometry(0.148, 0.156, 0.022),
      new THREE.MeshStandardMaterial({ color: 0x2d3139, roughness: 0.28, metalness: 0.72 })
    );
    camBump.position.set(-0.068, 0.232, -0.028);
    phonePivot.add(camBump);

    const lensRingMat = new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.2, metalness: 0.9 });
    const lensGlassMat = new THREE.MeshStandardMaterial({ color: 0x1d2b44, roughness: 0.08, metalness: 0.5 });
    const lensOffsets = [
      [-0.098, 0.268],
      [-0.098, 0.194],
      [-0.036, 0.232],
    ];
    lensOffsets.forEach(([lx, ly]) => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.014, 20), lensRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(lx, ly, -0.04);
      phonePivot.add(ring);

      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.018, 16), lensGlassMat);
      glass.rotation.y = Math.PI;
      glass.position.set(lx, ly, -0.048);
      phonePivot.add(glass);
    });

    group.add(phonePivot);
    this.scene.add(group);
    this._registerHotspot('phone', group, screenMat, 0.72);
  }

  _buildLamp() {
    const group = new THREE.Group();
    group.position.set(1.75, 0.25, -0.55);

    const metalMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.38, metalness: 0.55 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.06, 28), metalMat);
    base.position.y = 0.03;
    base.castShadow = true;
    group.add(base);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.38, 16), metalMat);
    stem.position.set(0.08, 0.7, -0.04);
    stem.rotation.z = 0.12;
    stem.castShadow = true;
    group.add(stem);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.68, 16), metalMat);
    arm.position.set(-0.2, 1.38, 0.12);
    arm.rotation.z = 1.25;
    arm.rotation.y = -0.35;
    arm.castShadow = true;
    group.add(arm);

    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.34, 28, 1, true), metalMat);
    shade.material.side = THREE.DoubleSide;
    shade.position.set(-0.36, 1.3, 0.2);
    shade.rotation.z = 0.18;
    shade.castShadow = true;
    group.add(shade);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xffe4bd,
      emissive: 0xffb35c,
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 20), bulbMat);
    bulb.position.set(-0.35, 1.2, 0.2);
    group.add(bulb);

    this.scene.add(group);
    this._registerHotspot('lamp', group, bulbMat, 0.6);
  }

  _buildRunningManWallDecor() {
    const wallZ = -3.02;

    // 1. Classic Running Man Velcro Name Tag ("CS.__RM")
    const tagTex = createRoundedCanvasTexture(512, 220, (ctx, w, h) => {
      // Crisp white/silver fabric background
      ctx.fillStyle = '#f2f5fa';
      ctx.fillRect(0, 0, w, h);

      // Subtle Running Man royal-blue border
      ctx.strokeStyle = '#1e6bff';
      ctx.lineWidth = 18;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      // Corner stitching marks
      ctx.strokeStyle = 'rgba(30, 107, 255, 0.35)';
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 3;
      ctx.strokeRect(28, 28, w - 56, h - 56);
      ctx.setLineDash([]);

      // Bold navy/black name
      ctx.fillStyle = '#0d1b36';
      ctx.font = '900 76px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CS.__RM', w / 2, h / 2 + 4);

      // Small corner label
      ctx.fillStyle = '#1e6bff';
      ctx.font = '700 18px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('名牌', w - 42, 48);
    });

    const nameTag = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.74, 0.08),
      [
        new THREE.MeshStandardMaterial({ color: 0x1e6bff, roughness: 0.75 }),
        new THREE.MeshStandardMaterial({ color: 0x1e6bff, roughness: 0.75 }),
        new THREE.MeshStandardMaterial({ color: 0x1e6bff, roughness: 0.75 }),
        new THREE.MeshStandardMaterial({ color: 0x1e6bff, roughness: 0.75 }),
        new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.72, metalness: 0.04 }),
        new THREE.MeshStandardMaterial({ color: 0xd0d8e8, roughness: 0.85 }),
      ]
    );
    nameTag.position.set(-2.15, 2.55, wallZ + 0.06);
    nameTag.rotation.z = 0.04;
    nameTag.castShadow = true;
    nameTag.receiveShadow = true;
    this.nameTag = nameTag;
    this.nameTagBaseZ = wallZ + 0.06;
    this.nameTagBaseRotZ = 0.04;
    this.scene.add(nameTag);
    this._registerEasterEgg('nametag', nameTag);

    // 2. Framed Running Man "R" Poster
    const posterTex = createRoundedCanvasTexture(420, 560, (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0c1c3f');
      bg.addColorStop(0.55, '#123273');
      bg.addColorStop(1, '#1d4ed8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Vibrant rainbow/royal-blue accent bar
      const rainbow = ctx.createLinearGradient(40, 0, w - 40, 0);
      rainbow.addColorStop(0, '#38bdf8');
      rainbow.addColorStop(0.35, '#818cf8');
      rainbow.addColorStop(0.68, '#f472b6');
      rainbow.addColorStop(1, '#fbbf24');
      ctx.fillStyle = rainbow;
      ctx.fillRect(42, 46, w - 84, 12);

      // Big stylized "R" emblem
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.arc(w / 2, 265, 138, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = rainbow;
      ctx.font = '900 220px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('R', w / 2, 275);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 34px -apple-system, sans-serif';
      ctx.fillText('RUNNING MAN', w / 2, 462);
      ctx.fillStyle = 'rgba(226, 238, 255, 0.78)';
      ctx.font = '600 18px -apple-system, sans-serif';
      ctx.fillText('CS.__RM STUDIO', w / 2, 502);
    });

    const posterGroup = new THREE.Group();
    posterGroup.position.set(1.95, 2.55, wallZ + 0.04);
    posterGroup.rotation.z = -0.025;

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.52, 1.98, 0.09),
      new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.42, metalness: 0.35 })
    );
    frame.castShadow = true;
    frame.receiveShadow = true;
    posterGroup.add(frame);

    const posterArtMat = new THREE.MeshStandardMaterial({
      map: posterTex,
      emissiveMap: posterTex,
      emissive: new THREE.Color(0x5da0ff),
      emissiveIntensity: 0.16,
      roughness: 0.55,
    });
    loadTextureWithFallback('assets/rm-poster.jpg', posterTex, posterArtMat, this.renderer.capabilities.getMaxAnisotropy());
    const posterArt = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 1.82),
      posterArtMat
    );
    posterArt.position.z = 0.048;
    posterGroup.add(posterArt);
    this.posterArtMat = posterArtMat;
    this.posterGroup = posterGroup;
    this.posterBaseRotZ = -0.025;
    this.scene.add(posterGroup);
    this._registerEasterEgg('poster', posterGroup);

    // 3. Polaroid / Mission Card Stickers
    const stickers = [
      { x: -0.15, y: 2.92, z: wallZ + 0.03, rot: -0.07, bg: '#fef3c7', border: '#f59e0b', title: 'MISSION', sub: '★ CLEAR' },
      { x: 0.62, y: 2.42, z: wallZ + 0.03, rot: 0.09, bg: '#ffe4e6', border: '#e11d48', title: 'OUT!', sub: 'TAG RIP' },
      { x: -0.78, y: 2.38, z: wallZ + 0.03, rot: 0.05, bg: '#dbeafe', border: '#2563eb', title: 'R-BADGE', sub: 'NO. 25' },
    ];
    stickers.forEach((s, idx) => {
      const tex = createRoundedCanvasTexture(220, 260, (ctx, w, h) => {
        ctx.fillStyle = s.bg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = s.border;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#111827';
        ctx.font = '900 38px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.title, w / 2, 118);
        ctx.fillStyle = s.border;
        ctx.font = '800 22px -apple-system, sans-serif';
        ctx.fillText(s.sub, w / 2, 168);
      });
      const card = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.66, 0.025),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.68 })
      );
      card.position.set(s.x, s.y, s.z);
      card.rotation.z = s.rot;
      card.castShadow = true;
      this.scene.add(card);
      this.stickerMeshes.push(card);
      this._registerEasterEgg(`sticker-${idx}`, card);
    });

    // 4. Subtle RM Blue Accent LED Strip along back desk edge
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x5ca8ff,
      emissive: 0x2d7dff,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    this.wallLedMat = ledMat;
    const deskBackLed = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.03, 0.03), ledMat);
    deskBackLed.position.set(0, 0.24, -1.34);
    this.scene.add(deskBackLed);

    this.wallBlueGlow = new THREE.PointLight(0x3b82f6, 0.25, 6.5, 1.6);
    this.wallBlueGlow.position.set(0, 1.8, -2.15);
    this.scene.add(this.wallBlueGlow);
  }

  setLightingMode(mode, instant = false) {
    this.mode = mode === 'night' ? 'night' : 'day';
    const isNight = this.mode === 'night';

    const bgHex = isNight ? 0x162138 : 0xdce5f1;
    this.scene.background.setHex(bgHex);
    this.scene.fog.color.setHex(bgHex);

    this.hemiLight.intensity = isNight ? 0.68 : 0.95;
    this.hemiLight.color.setHex(isNight ? 0x6c8ed6 : 0xf6f9ff);
    this.keyLight.intensity = isNight ? 0.34 : 1.8;
    this.keyLight.color.setHex(isNight ? 0x7ea6ff : 0xfff8ef);
    this.rimLight.intensity = isNight ? 0.65 : 0.55;
    this.lampSpot.intensity = isNight ? 10.5 : 0.0;
    this.monitorGlow.intensity = isNight ? 1.5 : 0.2;
    this.arcadeGlow.intensity = isNight ? 1.0 : 0.14;
    this.phoneGlow.intensity = isNight ? 0.22 : 0.12;
    this.kbStripMat.emissiveIntensity = isNight ? 1.35 : 0.3;

    this.floorMat.color.setHex(isNight ? 0x1f2d47 : 0xcbd5e4);
    this.wallMat.color.setHex(isNight ? 0x2a3b5c : 0xe3ebf5);
    this.wallMat.emissive.setHex(0x162442);
    this.wallMat.emissiveIntensity = isNight ? 0.45 : 0.0;

    if (this.wallLedMat) {
      this.wallLedMat.emissiveIntensity = isNight ? 1.8 : 0.35;
    }
    if (this.wallBlueGlow) {
      this.wallBlueGlow.intensity = isNight ? 1.4 : 0.18;
    }
    if (this.posterArtMat) {
      this.posterArtMat.emissiveIntensity = isNight ? 0.32 : 0.08;
    }

    const lampEntry = this.hotspotMaterials.get('lamp');
    if (lampEntry) {
      lampEntry.baseIntensity = isNight ? 2.4 : 0.55;
      lampEntry.mat.emissiveIntensity = lampEntry.baseIntensity;
    }

    if (instant) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  setHoveredHotspot(id) {
    this.hoveredId = id;
    this.canvas.classList.toggle('is-hovering', Boolean(id));
  }

  setActiveHotspot(id) {
    this.activeId = id;
  }

  updateHotspotGlows(elapsed) {
    this.hotspotMaterials.forEach(({ mat, baseIntensity }, id) => {
      const isHighlighted = id === this.hoveredId || id === this.activeId;
      const idleBreath = Math.sin(elapsed * 2.1 + id.length * 1.1) * 0.09;
      const target = isHighlighted
        ? baseIntensity + 0.55 + Math.sin(elapsed * 4.2) * 0.12
        : baseIntensity + Math.max(0, idleBreath);
      mat.emissiveIntensity += (target - mat.emissiveIntensity) * 0.12;
    });
  }

  triggerEasterEgg(id) {
    if (id === 'keyboard') {
      this.eeState.kbWave = 0;
    } else if (id === 'mug') {
      this.eeState.mugShake = 0.65;
      this.steamPuffs.forEach((p, idx) => {
        p.life = p.maxLife - idx * 0.16;
      });
    } else if (id === 'plant') {
      this.eeState.plantVel += 4.2;
    } else if (id === 'speaker') {
      this.eeState.speakerPulse = 1.0;
    } else if (id === 'mouse') {
      this.eeState.mouseGlide = 0.55;
    } else if (id === 'nametag') {
      this.eeState.tagPeel = 0;
    } else if (id === 'poster') {
      this.eeState.posterVel += 1.9;
      this.ledColorIndex = (this.ledColorIndex + 1) % this.ledColors.length;
      const hex = this.ledColors[this.ledColorIndex];
      if (this.wallLedMat) {
        this.wallLedMat.color.setHex(hex);
        this.wallLedMat.emissive.setHex(hex);
      }
      if (this.wallBlueGlow) {
        this.wallBlueGlow.color.setHex(hex);
      }
    } else if (id && id.startsWith('sticker-')) {
      const idx = parseInt(id.split('-')[1], 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < this.eeState.stickerTimers.length) {
        this.eeState.stickerTimers[idx] = 0.48;
      }
    }
  }

  setAmbientPulse(active) {
    this.ambientPulseActive = Boolean(active);
  }

  updatePropAnimations(dt, elapsed) {
    const s = this.eeState;

    // 1. Keyboard ripple wave + RGB sweep
    if (s.kbWave >= 0) {
      s.kbWave += dt * 1.9;
      const waveX = s.kbWave * 14 - 1;
      for (let i = 0; i < this.keyMeshes.length; i++) {
        const k = this.keyMeshes[i];
        const dist = Math.abs(k.userData.col - waveX);
        const dip = dist < 2.2 ? Math.cos((dist / 2.2) * (Math.PI / 2)) * 0.024 : 0;
        k.position.y = k.userData.baseY - dip;
      }
      if (this.kbStripMat) {
        this.kbStripMat.emissive.setHSL((s.kbWave * 0.9) % 1, 0.85, 0.55);
      }
      if (s.kbWave >= 1.15) {
        s.kbWave = -1;
        for (let i = 0; i < this.keyMeshes.length; i++) {
          this.keyMeshes[i].position.y = this.keyMeshes[i].userData.baseY;
        }
        if (this.kbStripMat) {
          this.kbStripMat.emissive.setHex(0x3d88ff);
        }
      }
    }

    // 2. Coffee mug shake + curling translucent steam puffs
    if (this.mugGroup) {
      if (s.mugShake > 0) {
        s.mugShake = Math.max(0, s.mugShake - dt);
        const amp = s.mugShake * 0.045;
        this.mugGroup.position.x = this.mugBaseX + Math.sin(elapsed * 42) * amp;
        this.mugGroup.position.z = this.mugBaseZ + Math.cos(elapsed * 38) * amp * 0.6;
      } else {
        this.mugGroup.position.x = this.mugBaseX;
        this.mugGroup.position.z = this.mugBaseZ;
      }
    }
    for (let i = 0; i < this.steamPuffs.length; i++) {
      const p = this.steamPuffs[i];
      if (p.life > 0) {
        p.life = Math.max(0, p.life - dt);
        const progress = 1 - p.life / p.maxLife;
        p.mesh.position.y = 0.14 + progress * 0.42;
        p.mesh.position.x = Math.sin(elapsed * 3.2 + p.phase) * 0.045 + p.driftX * progress;
        const scale = 0.6 + progress * 1.1;
        p.mesh.scale.set(scale, scale, scale);
        p.mesh.material.opacity = Math.sin(progress * Math.PI) * 0.34;
      } else {
        p.mesh.material.opacity = 0;
      }
    }

    // 3. Potted plant damped spring wobble
    if (this.plantLeavesPivot) {
      const kSpring = 46;
      const damping = 5.5;
      const accel = -kSpring * s.plantAngle - damping * s.plantVel;
      s.plantVel += accel * dt;
      s.plantAngle += s.plantVel * dt;
      this.plantLeavesPivot.rotation.z = s.plantAngle * 0.14;
      this.plantLeavesPivot.rotation.x = s.plantAngle * 0.08;
    }

    // 4. Speaker woofer pulse
    if (this.speakerWoofer) {
      let scale = 1;
      if (this.ambientPulseActive) {
        scale += Math.pow(Math.max(0, Math.sin(elapsed * Math.PI * 2.94)), 4) * 0.14;
      }
      if (s.speakerPulse > 0) {
        s.speakerPulse = Math.max(0, s.speakerPulse - dt * 2.8);
        scale += s.speakerPulse * 0.16;
      }
      this.speakerWoofer.scale.set(scale, 1, scale);
    }

    // 5. Wireless mouse tiny glide
    if (this.mouseGroup) {
      if (s.mouseGlide > 0) {
        s.mouseGlide = Math.max(0, s.mouseGlide - dt);
        const tGlide = 1 - s.mouseGlide / 0.55;
        this.mouseGroup.position.x = this.mouseBaseX + Math.sin(tGlide * Math.PI * 2) * 0.08;
        this.mouseGroup.position.z = this.mouseBaseZ - Math.sin(tGlide * Math.PI) * 0.07;
      } else {
        this.mouseGroup.position.x = this.mouseBaseX;
        this.mouseGroup.position.z = this.mouseBaseZ;
      }
    }

    // 6. CS.__RM Velcro Name Tag peel/tilt-away + snap back
    if (this.nameTag && s.tagPeel >= 0) {
      s.tagPeel += dt;
      if (s.tagPeel < 0.72) {
        const arc = Math.sin((s.tagPeel / 0.72) * Math.PI);
        this.nameTag.position.z = this.nameTagBaseZ + arc * 0.42;
        this.nameTag.rotation.y = -arc * 0.52;
        this.nameTag.rotation.z = this.nameTagBaseRotZ - arc * 0.14;
      } else {
        s.tagPeel = -1;
        this.nameTag.position.z = this.nameTagBaseZ;
        this.nameTag.rotation.y = 0;
        this.nameTag.rotation.z = this.nameTagBaseRotZ;
      }
    }

    // 7. Framed R Poster gentle swing
    if (this.posterGroup) {
      const kPoster = 28;
      const dampPoster = 4.2;
      const accel = -kPoster * s.posterSwing - dampPoster * s.posterVel;
      s.posterVel += accel * dt;
      s.posterSwing += s.posterVel * dt;
      this.posterGroup.rotation.z = this.posterBaseRotZ + s.posterSwing * 0.08;
    }

    // 8. Wall stickers elastic pop/scale burst
    for (let i = 0; i < this.stickerMeshes.length; i++) {
      const timer = s.stickerTimers[i];
      if (timer > 0) {
        s.stickerTimers[i] = Math.max(0, timer - dt);
        const p = 1 - s.stickerTimers[i] / 0.48;
        const pop = 1 + Math.sin(p * Math.PI) * 0.24 * Math.exp(-p * 1.4);
        this.stickerMeshes[i].scale.set(pop, pop, 1);
      } else {
        this.stickerMeshes[i].scale.set(1, 1, 1);
      }
    }
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const aspect = width / Math.max(height, 1);
    const nextFactor = aspect < 1 ? Math.min(1.82, 1.06 / Math.max(aspect, 0.56)) : 1;
    const nextFov = aspect < 1 ? Math.min(50, 38 + (1 - aspect) * 18) : 38;

    this.portraitFactor = nextFactor;
    this.camera.fov = nextFov;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.controls.maxDistance = PORTAL_CONFIG.camera.maxDistance * this.portraitFactor;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
