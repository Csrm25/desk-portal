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
    pinMonitor: 'HSBC',
    pinArcade: '小遊戲',
    pinPhone: '@cs.__rm',
    pinLamp: '燈光',
    hotspots: {
      monitor: {
        badge: '網頁應用',
        label: 'HSBC FX & 股票監控',
        description: '即時多幣種匯率、價格提醒與投資組合追蹤。',
        actionLabel: '開啟',
      },
      arcade: {
        badge: '3D 遊戲',
        label: 'Running Man 3D 小遊戲',
        description: '在瀏覽器中暢玩復古 3D 街機挑戰。',
        actionLabel: '開啟',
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
    pinMonitor: 'HSBC',
    pinArcade: '小游戏',
    pinPhone: '@cs.__rm',
    pinLamp: '灯光',
    hotspots: {
      monitor: {
        badge: '网页应用',
        label: 'HSBC FX & 股票监控',
        description: '实时多币种汇率、价格提醒与投资组合追踪。',
        actionLabel: '打开',
      },
      arcade: {
        badge: '3D 游戏',
        label: 'Running Man 3D 小游戏',
        description: '在浏览器中畅玩复古 3D 街机挑战。',
        actionLabel: '打开',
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
    pinMonitor: 'HSBC',
    pinArcade: 'ゲーム',
    pinPhone: '@cs.__rm',
    pinLamp: '照明',
    hotspots: {
      monitor: {
        badge: 'Web アプリ',
        label: 'HSBC FX & 株式モニター',
        description: 'リアルタイム為替レート、アラート、ポートフォリオ管理。',
        actionLabel: '開く',
      },
      arcade: {
        badge: '3D ゲーム',
        label: 'Running Man 3D ゲーム',
        description: 'ブラウザで遊べるレトロ 3D ミニアーケード。',
        actionLabel: '開く',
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
    pinMonitor: 'HSBC',
    pinArcade: '게임',
    pinPhone: '@cs.__rm',
    pinLamp: '조명',
    hotspots: {
      monitor: {
        badge: '웹 앱',
        label: 'HSBC FX & 주식 모니터',
        description: '실시간 다중 통화 환율, 알림 및 포트폴리오 추적.',
        actionLabel: '열기',
      },
      arcade: {
        badge: '3D 게임',
        label: 'Running Man 3D 게임',
        description: '브라우저에서 즐기는 레트로 3D 미니 아케이드.',
        actionLabel: '열기',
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
    pinMonitor: 'HSBC',
    pinArcade: 'Games',
    pinPhone: '@cs.__rm',
    pinLamp: 'Lamp',
    hotspots: {
      monitor: {
        badge: 'Web App',
        label: 'HSBC FX & Stock Monitor',
        description: 'Live multi-currency FX rates, alerts, and portfolio tracker.',
        actionLabel: 'Open',
      },
      arcade: {
        badge: '3D Game',
        label: 'Running Man 3D Games',
        description: 'Play retro-styled 3D mini arcade challenges right in the browser.',
        actionLabel: 'Open',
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
