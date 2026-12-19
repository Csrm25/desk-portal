/**
 * Desk Portal Configuration
 * Edit any URL, label, or description in a single line below.
 */

export const PORTAL_CONFIG = {
  brandTitle: 'Studio Desk',
  brandSubtitle: 'Interactive 3D Portal',
  defaultLighting: 'day', // 'day' | 'night'
  reelsDurationMs: 10000, // 10-second cinematic sweep
  hotspots: {
    monitor: {
      id: 'monitor',
      label: 'Running Man 3D Games Hub',
      description: 'Play Pirate Barrel, Ddakji, Nametag, and Water Gun mini-games.',
      url: 'https://csrm25.github.io/running-man-games/',
      actionLabel: 'Open',
      badge: 'RM Hub',
      focusOffset: { x: 0.0, y: 1.55, z: 3.15 },
      focusTarget: { x: 0.0, y: 1.32, z: -0.58 },
    },
    arcade: {
      id: 'arcade',
      label: 'Pirate Barrel Arcade',
      description: 'Quick-play retro 3D Pirate Barrel pop-up challenge.',
      url: 'https://csrm25.github.io/running-man-games/#pirate',
      actionLabel: 'Play',
      badge: 'Arcade',
      focusOffset: { x: -2.05, y: 1.55, z: 2.35 },
      focusTarget: { x: -1.62, y: 0.62, z: 0.42 },
    },
    phone: {
      id: 'phone',
      label: 'Running Man IG (@cs.__rm)',
      description: 'Latest Reels, Running Man clips, and behind-the-scenes edits.',
      url: 'https://www.instagram.com/cs.__rm?jplx=YnFqeWQ3Zmg2dnJ0',
      actionLabel: 'Open',
      badge: 'Instagram',
      focusOffset: { x: 2.05, y: 1.48, z: 2.4 },
      focusTarget: { x: 1.55, y: 0.65, z: 0.48 },
    },
    lamp: {
      id: 'lamp',
      label: 'Desk Lamp',
      description: 'Toggle Day daylight and cozy Night blue-hour lighting.',
      url: null, // Action prop: toggles lighting mode directly in 3D
      actionLabel: 'Toggle Light',
      badge: 'Environment',
      focusOffset: { x: 2.55, y: 2.3, z: 2.65 },
      focusTarget: { x: 1.75, y: 1.25, z: -0.55 },
    },
  },
  camera: {
    defaultPosition: { x: 3.4, y: 3.05, z: 5.85 },
    defaultTarget: { x: 0.0, y: 0.72, z: -0.05 },
    minDistance: 2.5,
    maxDistance: 10.5,
    minPolarAngle: 0.25,
    maxPolarAngle: Math.PI / 2 - 0.14, // Soft clamp so users never clip under the desk
    minAzimuthAngle: -Math.PI * 0.72,
    maxAzimuthAngle: Math.PI * 0.72,
  },
};
