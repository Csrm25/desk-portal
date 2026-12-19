/**
 * Automatic device language detection & translations
 * Supports: zh-Hant (繁中), zh-Hans (简中), ja (日本語), ko (한국어), en (English)
 * All localStorage access is safely wrapped in try/catch.
 */

const STORAGE_KEY = 'desk-portal-lang';

export const LANG_ORDER = ['zh-Hant', 'zh-Hans', 'ja', 'ko', 'en'];

export const LANG_LABELS = {
  'zh-Hant': '繁',
  'zh-Hans': '简',
  ja: '日',
  ko: '한',
  en: 'EN',
};

export const I18N = {
  'zh-Hant': {
    brandTitle: 'Studio Desk',
    brandSubtitle: '互動式 3D 傳送門',
    day: '日間',
    night: '夜間',
    resetLabel: '重設視角',
    reelsPlay: 'Reels 運鏡',
    reelsStop: '停止運鏡',
    hint: '拖曳旋轉 · 點擊發光物件或標籤探索',
    pinMonitor: 'RM Games',
    pinArcade: 'Arcade',
    pinPhone: '@cs.__rm',
    pinLamp: '燈光',
    hotspots: {
      monitor: {
        badge: 'RM 遊戲中心',
        label: 'Running Man 3D 遊戲中心',
        description: '暢玩海盜桶、打畫片、撕名牌與水槍大戰小遊戲。',
        actionLabel: '開啟',
      },
      arcade: {
        badge: '街機挑戰',
        label: '海盜桶 3D 小遊戲',
        description: '一鍵快速開玩復古 3D 海盜桶挑戰。',
        actionLabel: '開始',
      },
      phone: {
        badge: 'Instagram',
        label: 'Running Man IG (@cs.__rm)',
        description: '最新 Reels、Running Man 精華與幕後剪輯。',
        actionLabel: '開啟',
      },
      lamp: {
        badge: '環境燈光',
        label: '檯燈',
        description: '直接在 3D 場景切換日間與藍調夜間模式。',
        actionLabel: '切換燈光',
      },
    },
  },
  'zh-Hans': {
    brandTitle: 'Studio Desk',
    brandSubtitle: '交互式 3D 传送门',
    day: '日间',
    night: '夜间',
    resetLabel: '重置视角',
    reelsPlay: 'Reels 运镜',
    reelsStop: '停止运镜',
    hint: '拖拽旋转 · 点击发光物品或标签探索',
    pinMonitor: 'RM Games',
    pinArcade: 'Arcade',
    pinPhone: '@cs.__rm',
    pinLamp: '灯光',
    hotspots: {
      monitor: {
        badge: 'RM 游戏中心',
        label: 'Running Man 3D 游戏中心',
        description: '畅玩海盗桶、打画片、撕名牌与水枪大战小游戏。',
        actionLabel: '打开',
      },
      arcade: {
        badge: '街机挑战',
        label: '海盗桶 3D 小游戏',
        description: '一键快速开玩复古 3D 海盗桶挑战。',
        actionLabel: '开始',
      },
      phone: {
        badge: 'Instagram',
        label: 'Running Man IG (@cs.__rm)',
        description: '最新 Reels、Running Man 精华与幕后剪辑。',
        actionLabel: '打开',
      },
      lamp: {
        badge: '环境灯光',
        label: '台灯',
        description: '直接在 3D 场景切换日间与蓝调夜间模式。',
        actionLabel: '切换灯光',
      },
    },
  },
  ja: {
    brandTitle: 'Studio Desk',
    brandSubtitle: '3D インタラクティブポータル',
    day: '昼',
    night: '夜',
    resetLabel: '視点をリセット',
    reelsPlay: 'Reels 運鏡',
    reelsStop: '停止',
    hint: 'ドラッグで回転 · 光るアイテムやピンをタップ',
    pinMonitor: 'RM Games',
    pinArcade: 'Arcade',
    pinPhone: '@cs.__rm',
    pinLamp: '照明',
    hotspots: {
      monitor: {
        badge: 'RM ハブ',
        label: 'Running Man 3D ゲームハブ',
        description: '海賊タル、メンコ、名札剥がし、水鉄砲ミニゲームを収録。',
        actionLabel: '開く',
      },
      arcade: {
        badge: 'アーケード',
        label: '海賊タル 3D ミニゲーム',
        description: 'レトロ 3D 海賊タルチャレンジをすぐプレイ。',
        actionLabel: 'プレイ',
      },
      phone: {
        badge: 'Instagram',
        label: 'Running Man IG (@cs.__rm)',
        description: '最新リール、Running Man クリップと制作の裏側。',
        actionLabel: '開く',
      },
      lamp: {
        badge: '照明',
        label: 'デスクランプ',
        description: '3D 空間のまま昼間 / 夜間ブルーアワーを切り替え。',
        actionLabel: 'ライト切替',
      },
    },
  },
  ko: {
    brandTitle: 'Studio Desk',
    brandSubtitle: '인터랙티브 3D 포털',
    day: '주간',
    night: '야간',
    resetLabel: '시점 초기화',
    reelsPlay: 'Reels 카메라',
    reelsStop: '중지',
    hint: '드래그하여 회전 · 빛나는 소품이나 핀을 탭하세요',
    pinMonitor: 'RM Games',
    pinArcade: 'Arcade',
    pinPhone: '@cs.__rm',
    pinLamp: '조명',
    hotspots: {
      monitor: {
        badge: 'RM 허브',
        label: 'Running Man 3D 게임 허브',
        description: '해적 룰렛, 딱지치기, 이름표 떼기, 물총 미니게임.',
        actionLabel: '열기',
      },
      arcade: {
        badge: '아케이드',
        label: '해적 룰렛 3D 아케이드',
        description: '레트로 3D 해적 룰렛 챌린지를 바로 플레이하세요.',
        actionLabel: '플레이',
      },
      phone: {
        badge: 'Instagram',
        label: 'Running Man IG (@cs.__rm)',
        description: '최신 릴스, 런닝맨 클립 및 비하인드 편집.',
        actionLabel: '열기',
      },
      lamp: {
        badge: '조명',
        label: '데스크 램프',
        description: '3D 화면에서 주간과 야간 블루아워 조명을 전환합니다.',
        actionLabel: '조명 전환',
      },
    },
  },
  en: {
    brandTitle: 'Studio Desk',
    brandSubtitle: 'Interactive 3D Portal',
    day: 'Day',
    night: 'Night',
    resetLabel: 'Reset camera view',
    reelsPlay: 'Reels Tour',
    reelsStop: 'Stop Reels',
    hint: 'Drag to orbit · Tap glowing props or pins',
    pinMonitor: 'RM Games',
    pinArcade: 'Arcade',
    pinPhone: '@cs.__rm',
    pinLamp: 'Lamp',
    hotspots: {
      monitor: {
        badge: 'RM Hub',
        label: 'Running Man 3D Games Hub',
        description: 'Play Pirate Barrel, Ddakji, Nametag, and Water Gun mini-games.',
        actionLabel: 'Open',
      },
      arcade: {
        badge: 'Arcade',
        label: 'Pirate Barrel Arcade',
        description: 'Quick-play retro 3D Pirate Barrel pop-up challenge.',
        actionLabel: 'Play',
      },
      phone: {
        badge: 'Instagram',
        label: 'Running Man IG (@cs.__rm)',
        description: 'Latest Reels, Running Man clips, and behind-the-scenes edits.',
        actionLabel: 'Open',
      },
      lamp: {
        badge: 'Environment',
        label: 'Desk Lamp',
        description: 'Toggle Day daylight and cozy Night blue-hour lighting.',
        actionLabel: 'Toggle Light',
      },
    },
  },
};

function readSavedLanguage() {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val && I18N[val]) return val;
  } catch (e) {
    // Ignore storage errors in restricted contexts (e.g. private browsing)
  }
  return null;
}

export function saveLanguage(lang) {
  if (!I18N[lang]) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    // Ignore storage errors
  }
}

export function detectLanguage() {
  const saved = readSavedLanguage();
  if (saved) return saved;

  const candidates = (typeof navigator !== 'undefined' && Array.isArray(navigator.languages) && navigator.languages.length > 0)
    ? navigator.languages
    : [(typeof navigator !== 'undefined' && navigator.language) ? navigator.language : 'en'];

  for (let i = 0; i < candidates.length; i++) {
    const raw = String(candidates[i] || '').toLowerCase();
    if (raw.startsWith('zh-hk') || raw.startsWith('zh-tw') || raw.startsWith('zh-hant') || raw.startsWith('zh-mo')) {
      return 'zh-Hant';
    }
    if (raw.startsWith('zh-cn') || raw.startsWith('zh-sg') || raw.startsWith('zh-hans') || raw === 'zh') {
      return 'zh-Hans';
    }
    if (raw.startsWith('ja')) return 'ja';
    if (raw.startsWith('ko')) return 'ko';
  }
  return 'en';
}
