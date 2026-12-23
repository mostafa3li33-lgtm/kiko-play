/* ============================================================
   Kiko — playful bilingual toddler game
   Content: 4 worlds • 23 words/concepts • Learn + Find modes
   Arabic + English, runtime speech, offline-ready PWA
   ============================================================ */

'use strict';

/* ---------- Content ---------- */

const WORLD_ORDER = ['animals', 'colors', 'shapes', 'numbers'];

const WORLDS = {
  animals: {
    id: 'animals',
    icon: 'assets/emoji/1f431.svg',
    sticker: 'assets/emoji/1f43e.svg',
    title: { ar: 'الحيوانات', en: 'Animals' },
    colors: { c1: '#FF9A5A', c2: '#E85D12', shadow: '#B84308' },
    items: [
      {
        id: 'cat', img: 'assets/emoji/1f431.svg',
        label: { ar: 'قطة', en: 'Cat' },
        extra: { ar: 'القطة بتقول مياو', en: 'The cat says meow.' },
        prompt: { ar: 'فين القطة؟', en: 'Where is the cat?' }
      },
      {
        id: 'dog', img: 'assets/emoji/1f436.svg',
        label: { ar: 'كلب', en: 'Dog' },
        extra: { ar: 'الكلب بيقول هَو هَو', en: 'The dog says woof woof.' },
        prompt: { ar: 'فين الكلب؟', en: 'Where is the dog?' }
      },
      {
        id: 'cow', img: 'assets/emoji/1f42e.svg',
        label: { ar: 'بقرة', en: 'Cow' },
        extra: { ar: 'البقرة بتقول موو', en: 'The cow says moo.' },
        prompt: { ar: 'فين البقرة؟', en: 'Where is the cow?' }
      },
      {
        id: 'sheep', img: 'assets/emoji/1f411.svg',
        label: { ar: 'خروف', en: 'Sheep' },
        extra: { ar: 'الخروف بيقول ماع', en: 'The sheep says baa.' },
        prompt: { ar: 'فين الخروف؟', en: 'Where is the sheep?' }
      },
      {
        id: 'duck', img: 'assets/emoji/1f986.svg',
        label: { ar: 'بطة', en: 'Duck' },
        extra: { ar: 'البطة بتقول كواك', en: 'The duck says quack.' },
        prompt: { ar: 'فين البطة؟', en: 'Where is the duck?' }
      },
      {
        id: 'lion', img: 'assets/emoji/1f981.svg',
        label: { ar: 'أسد', en: 'Lion' },
        extra: { ar: 'الأسد ملك الغابة', en: 'The lion is the king of the jungle.' },
        prompt: { ar: 'فين الأسد؟', en: 'Where is the lion?' }
      }
    ]
  },

  colors: {
    id: 'colors',
    icon: 'assets/emoji/1f3a8.svg',
    sticker: 'assets/emoji/1f3a8.svg',
    title: { ar: 'الألوان', en: 'Colors' },
    colors: { c1: '#FF7EB3', c2: '#D92D6C', shadow: '#9C1F52' },
    items: [
      { id: 'red', label: { ar: 'أحمر', en: 'Red' }, color: '#EF4444', prompt: { ar: 'فين اللون الأحمر؟', en: 'Where is red?' } },
      { id: 'blue', label: { ar: 'أزرق', en: 'Blue' }, color: '#3B82F6', prompt: { ar: 'فين اللون الأزرق؟', en: 'Where is blue?' } },
      { id: 'yellow', label: { ar: 'أصفر', en: 'Yellow' }, color: '#FACC15', prompt: { ar: 'فين اللون الأصفر؟', en: 'Where is yellow?' } },
      { id: 'green', label: { ar: 'أخضر', en: 'Green' }, color: '#22C55E', prompt: { ar: 'فين اللون الأخضر؟', en: 'Where is green?' } },
      { id: 'orange', label: { ar: 'برتقالي', en: 'Orange' }, color: '#FB923C', prompt: { ar: 'فين اللون البرتقالي؟', en: 'Where is orange?' } },
      { id: 'purple', label: { ar: 'بنفسجي', en: 'Purple' }, color: '#A855F7', prompt: { ar: 'فين اللون البنفسجي؟', en: 'Where is purple?' } }
    ]
  },

  shapes: {
    id: 'shapes',
    icon: 'assets/emoji/1f537.svg',
    sticker: 'assets/emoji/1f537.svg',
    title: { ar: 'الأشكال', en: 'Shapes' },
    colors: { c1: '#67A9FF', c2: '#2569D8', shadow: '#174E9E' },
    items: [
      { id: 'circle', label: { ar: 'دايرة', en: 'Circle' }, shape: 'circle', color: '#FF6B6B', prompt: { ar: 'فين الدايرة؟', en: 'Where is the circle?' } },
      { id: 'square', label: { ar: 'مربع', en: 'Square' }, shape: 'square', color: '#4D96FF', prompt: { ar: 'فين المربع؟', en: 'Where is the square?' } },
      { id: 'triangle', label: { ar: 'مثلث', en: 'Triangle' }, shape: 'triangle', color: '#FFC53D', prompt: { ar: 'فين المثلث؟', en: 'Where is the triangle?' } },
      { id: 'star', label: { ar: 'نجمة', en: 'Star' }, shape: 'star', color: '#9B6BFF', prompt: { ar: 'فين النجمة؟', en: 'Where is the star?' } },
      { id: 'heart', label: { ar: 'قلب', en: 'Heart' }, shape: 'heart', color: '#FF5D8F', prompt: { ar: 'فين القلب؟', en: 'Where is the heart?' } },
      { id: 'oval', label: { ar: 'بيضاوي', en: 'Oval' }, shape: 'oval', color: '#2FBF71', prompt: { ar: 'فين البيضاوي؟', en: 'Where is the oval?' } }
    ]
  },

  numbers: {
    id: 'numbers',
    icon: 'assets/emoji/1f522.svg',
    sticker: 'assets/emoji/2b50.svg',
    title: { ar: 'الأرقام', en: 'Numbers' },
    colors: { c1: '#55D58B', c2: '#188F50', shadow: '#0F5E36' },
    items: [
      { id: 'n1', n: 1, icon: 'assets/emoji/1f34e.svg', label: { ar: 'واحد', en: 'One' }, prompt: { ar: 'فين رقم واحد؟', en: 'Where is number one?' } },
      { id: 'n2', n: 2, icon: 'assets/emoji/2b50.svg', label: { ar: 'اتنين', en: 'Two' }, prompt: { ar: 'فين رقم اتنين؟', en: 'Where is number two?' } },
      { id: 'n3', n: 3, icon: 'assets/emoji/1f388.svg', label: { ar: 'تلاتة', en: 'Three' }, prompt: { ar: 'فين رقم تلاتة؟', en: 'Where is number three?' } },
      { id: 'n4', n: 4, icon: 'assets/emoji/1f36a.svg', label: { ar: 'أربعة', en: 'Four' }, prompt: { ar: 'فين رقم أربعة؟', en: 'Where is number four?' } },
      { id: 'n5', n: 5, icon: 'assets/emoji/1f33c.svg', label: { ar: 'خمسة', en: 'Five' }, prompt: { ar: 'فين رقم خمسة؟', en: 'Where is number five?' } }
    ]
  }
};

/* ---------- Interface copy ---------- */

const I18N = {
  ar: {
    dir: 'rtl',
    brand: 'كيكو',
    heroTitle: 'يلا نلعب ونتعلّم!',
    heroSub: 'اختار عالم وابدأ المرح',
    worldsAria: 'اختار عالم',
    learn: 'تعرّف',
    play: 'العب',
    modeAria: 'طريقة اللعب',
    learnHint: 'المس أي بطاقة تسمع اسمها',
    tapAnswer: 'المس الإجابة الصح',
    repeat: 'اسمع تاني',
    repeatAria: 'اسمع السؤال تاني',
    great: 'أحسنت!',
    tryAgain: 'جرّب تاني',
    tryAgainHint: 'قربت! جرّب تاني',
    winTitle: 'رائع يا بطل!',
    winSub: (world) => `كسبت هدية ${world}!`,
    winSpeak: (world) => `رائع! كسبت هدية ${world}`,
    playAgain: 'العب تاني',
    worlds: 'العوالم',
    stickers: 'هداياك',
    collect: 'اجمع 4 هدايا',
    collectN: (n) => `جمعت ${n} من 4`,
    allStickers: 'كملت كل الهدايا!',
    stickerLabel: (name) => `هدية ${name}`,
    switchLang: 'التبديل إلى الإنجليزية',
    soundOnAria: 'إطفاء الصوت',
    soundOffAria: 'تشغيل الصوت',
    back: 'رجوع',
    progress: 'سؤال',
    praise: (label) => `أحسنت! ${label}`,
    credits: 'رسومات الأصدقاء: Twemoji (CC-BY 4.0) • صُنع بحب لصغارنا'
  },
  en: {
    dir: 'ltr',
    brand: 'Kiko',
    heroTitle: "Let's play & learn!",
    heroSub: 'Pick a world and start the fun',
    worldsAria: 'Choose a world',
    learn: 'Learn',
    play: 'Play',
    modeAria: 'Play mode',
    learnHint: 'Tap a card to hear its name',
    tapAnswer: 'Tap the right answer',
    repeat: 'Hear again',
    repeatAria: 'Hear the question again',
    great: 'Great job!',
    tryAgain: 'Try again',
    tryAgainHint: 'Almost! Try again',
    winTitle: 'You did it!',
    winSub: (world) => `You earned the ${world} sticker!`,
    winSpeak: (world) => `Yay! You earned the ${world} sticker!`,
    playAgain: 'Play again',
    worlds: 'Worlds',
    stickers: 'Your stickers',
    collect: 'Collect 4 stickers',
    collectN: (n) => `${n} of 4 collected`,
    allStickers: 'All 4 stickers collected!',
    stickerLabel: (name) => `${name} sticker`,
    switchLang: 'Switch to Arabic',
    soundOnAria: 'Turn sound off',
    soundOffAria: 'Turn sound on',
    back: 'Back',
    progress: 'Question',
    praise: (label) => `Great job! ${label}`,
    credits: 'Friend artwork: Twemoji (CC-BY 4.0) • Made with love for little ones'
  }
};

const STORAGE = {
  lang: 'kiko.lang.v1',
  sound: 'kiko.sound.v1',
  stickers: 'kiko.stickers.v1'
};

/* ---------- State ---------- */

const state = {
  lang: 'ar',
  sound: true,
  screen: 'home',
  world: null,
  mode: 'learn',
  stickers: [],
  queue: [],
  round: 0,
  answer: null,
  options: [],
  locked: false,
  attempts: 0,
  celebrate: false
};

function t() { return I18N[state.lang]; }
function otherLang() { return state.lang === 'ar' ? 'en' : 'ar'; }
function currentItem(id = state.answer) {
  const w = state.world ? WORLDS[state.world] : null;
  return w ? w.items.find((item) => item.id === id) : null;
}

function loadState() {
  try {
    const lang = localStorage.getItem(STORAGE.lang);
    if (lang === 'ar' || lang === 'en') state.lang = lang;

    const sound = localStorage.getItem(STORAGE.sound);
    if (sound === 'off') state.sound = false;
    if (sound === 'on') state.sound = true;

    const saved = JSON.parse(localStorage.getItem(STORAGE.stickers) || '[]');
    if (Array.isArray(saved)) {
      state.stickers = saved.filter((id) => WORLD_ORDER.includes(id));
    }
  } catch (err) { /* storage can be unavailable in private mode */ }
}
function saveLang() { try { localStorage.setItem(STORAGE.lang, state.lang); } catch (err) {} }
function saveSound() { try { localStorage.setItem(STORAGE.sound, state.sound ? 'on' : 'off'); } catch (err) {} }
function saveStickers() { try { localStorage.setItem(STORAGE.stickers, JSON.stringify(state.stickers)); } catch (err) {} }

/* ---------- Small helpers ---------- */

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shade(hex, percent) {
  const f = 1 + percent / 100;
  return '#' + hexToRgb(hex).map((v) => Math.max(0, Math.min(255, Math.round(v * f))).toString(16).padStart(2, '0')).join('');
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function reducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* ---------- Icons ---------- */

const ICON_PATHS = {
  back: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
  soundOn: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.2 5.8a9 9 0 0 1 0 12.4"/>',
  soundOff: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5"/><path d="M21 9.5l-5 5"/>',
  speaker: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.2 5.8a9 9 0 0 1 0 12.4"/>',
  book: '<path d="M4 6a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V6Z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  replay: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M10 20v-5h4v5"/>',
  star: '<path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.1l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8L12 2.6Z" fill="currentColor" stroke="none"/>'
};

function icon(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name] || ''}</svg>`;
}

/* ---------- Art helpers ---------- */

function faceSvg(y, dark = false, scale = 1) {
  const smile = dark ? '#5A3214' : '#FFFFFF';
  return `<g transform="translate(60 ${y}) scale(${scale})">
    <ellipse cx="-22" cy="-2" rx="8.5" ry="10.5" fill="#FFFFFF"/>
    <ellipse cx="22" cy="-2" rx="8.5" ry="10.5" fill="#FFFFFF"/>
    <circle cx="-22" cy="-1" r="5" fill="#3D2414"/>
    <circle cx="22" cy="-1" r="5" fill="#3D2414"/>
    <circle cx="-20.5" cy="-3" r="1.7" fill="#FFFFFF"/>
    <circle cx="23.5" cy="-3" r="1.7" fill="#FFFFFF"/>
    <ellipse cx="-33" cy="11" rx="8" ry="4.5" fill="#FFFFFF" opacity=".38"/>
    <ellipse cx="33" cy="11" rx="8" ry="4.5" fill="#FFFFFF" opacity=".38"/>
    <path d="M-9 10 Q0 20 9 10" fill="none" stroke="${smile}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function colorBlobSvg(color) {
  const light = luminance(color) > 0.62;
  return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <path d="M60 9 C88 6 113 26 110 57 C107 89 87 113 57 110 C27 107 7 86 10 55 C13 25 35 12 60 9 Z" fill="${color}" stroke="${shade(color, -14)}" stroke-width="5"/>
    <ellipse cx="37" cy="33" rx="17" ry="9" fill="#FFFFFF" opacity=".24" transform="rotate(-28 37 33)"/>
    ${faceSvg(64, light, 1)}
  </svg>`;
}

const SHAPES = {
  circle: { body: '<circle cx="60" cy="60" r="47"/>', faceY: 60, faceScale: 1 },
  square: { body: '<rect x="15" y="15" width="90" height="90" rx="16"/>', faceY: 60, faceScale: 1 },
  triangle: { body: '<path d="M60 14 L109 99 Q114 109 103 109 H17 Q6 109 11 99 Z"/>', faceY: 79, faceScale: 0.78 },
  star: { body: '<path d="M60 10 L75 42 L110 47 L84 71 L91 106 L60 89 L29 106 L36 71 L10 47 L45 42 Z"/>', faceY: 66, faceScale: 0.88 },
  heart: { body: '<path d="M60 107 C24 83 10 61 10 40 C10 22 24 10 40 10 C50 10 57 16 60 23 C63 16 70 10 80 10 C96 10 110 22 110 40 C110 61 96 83 60 107Z"/>', faceY: 53, faceScale: 0.9 },
  oval: { body: '<ellipse cx="60" cy="60" rx="52" ry="38"/>', faceY: 60, faceScale: 1 }
};

function shapeSvg(shape, color) {
  const s = SHAPES[shape] || SHAPES.circle;
  const light = luminance(color) > 0.62;
  return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <g fill="${color}" stroke="${shade(color, -16)}" stroke-width="5" stroke-linejoin="round">${s.body}</g>
    <ellipse cx="38" cy="30" rx="16" ry="8" fill="#FFFFFF" opacity=".24" transform="rotate(-22 38 30)"/>
    ${faceSvg(s.faceY, light, s.faceScale)}
  </svg>`;
}

/* ---------- Sound effects (Web Audio) ---------- */

let audioCtx = null;

function ensureAudio() {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  } catch (err) { /* audio is optional */ }
  return audioCtx;
}

function tone(freq, at = 0, dur = 0.12, type = 'sine', vol = 0.06, slideTo = null) {
  const ctx = audioCtx;
  if (!ctx || !state.sound) return;
  try {
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  } catch (err) { /* ignore */ }
}

function playTap() { tone(420, 0, 0.06, 'triangle', 0.04, 560); }
function playPop() { tone(520, 0, 0.09, 'sine', 0.06, 780); }
function playCount(i) { const f = 440 * Math.pow(1.12, i); tone(f, 0, 0.1, 'sine', 0.05, f * 1.2); }
function playOops() { tone(330, 0, 0.16, 'sine', 0.042, 250); }
function playChime() { tone(660, 0, 0.12, 'triangle', 0.055); tone(880, 0.09, 0.16, 'triangle', 0.055); }
function playCorrect() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.065));
}
function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.11, 0.28, 'triangle', 0.06));
  tone(1568, 0.6, 0.5, 'sine', 0.045);
}

/* ---------- Speech (Web Speech API) ---------- */

let voices = [];
let speechTimer = null;

function loadVoices() {
  try {
    if ('speechSynthesis' in window) voices = window.speechSynthesis.getVoices() || [];
  } catch (err) { voices = []; }
}

function pickVoice(lang) {
  if (!voices.length) loadVoices();
  const list = voices || [];
  const norm = (v) => String(v.lang || '').toLowerCase().replace('_', '-');
  const prefs = lang === 'ar'
    ? ['ar-eg', 'ar-sa', 'ar-ae', 'ar-001', 'ar']
    : ['en-us', 'en-gb', 'en-au', 'en'];
  for (const pref of prefs) {
    const found = list.find((v) => {
      const l = norm(v);
      return l === pref || l.startsWith(pref + '-') || (pref.length === 2 && l.startsWith(pref + '-'));
    });
    if (found) return found;
  }
  return null;
}

function makeUtterance(text) {
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(state.lang);
  u.lang = voice ? voice.lang : (state.lang === 'ar' ? 'ar-SA' : 'en-US');
  if (voice) u.voice = voice;
  u.rate = state.lang === 'ar' ? 0.82 : 0.84;
  u.pitch = 1.12;
  u.volume = 1;
  return u;
}

function cancelSpeech() {
  if (speechTimer) {
    clearTimeout(speechTimer);
    speechTimer = null;
  }
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (err) { /* ignore */ }
}

function speakQueue(texts) {
  if (!state.sound || !('speechSynthesis' in window)) return;
  const list = (Array.isArray(texts) ? texts : [texts]).filter(Boolean);
  if (!list.length) return;
  cancelSpeech();
  speechTimer = setTimeout(() => {
    speechTimer = null;
    if (!state.sound) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      list.forEach((text) => synth.speak(makeUtterance(text)));
    } catch (err) { /* speech is optional */ }
  }, 70);
}

/* ---------- Timers, effects, live region ---------- */

const timers = new Set();

function later(fn, ms) {
  const id = setTimeout(() => {
    timers.delete(id);
    fn();
  }, ms);
  timers.add(id);
  return id;
}

function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers.clear();
}

function clearFx() {
  const layer = document.getElementById('fx-layer');
  if (layer) layer.innerHTML = '';
}

function setLive(text) {
  const live = document.getElementById('live');
  if (live) live.textContent = text;
}

function spawnConfetti(x, y, count = 24) {
  if (reducedMotion()) return;
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  const colors = ['#FF6B6B', '#FFD43B', '#4D96FF', '#2FBF71', '#B07CFF', '#FF8FB1', '#FF9F43'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'confetti-piece' + (i % 3 === 0 ? ' round' : '');
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.8;
    const dist = 70 + Math.random() * 190;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist * 0.8 + 80}px`);
    p.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    p.style.setProperty('--dur', `${800 + Math.random() * 500}ms`);
    p.style.setProperty('--color', colors[i % colors.length]);
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.addEventListener('animationend', () => p.remove(), { once: true });
    layer.appendChild(p);
  }
}

function showReward(item) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;
  const el = document.createElement('div');
  el.className = 'reward-toast';
  el.innerHTML = `<img src="assets/kiko.svg" alt=""><div class="reward-copy"><strong>${t().great}</strong><span>${item.label[state.lang]}</span></div>`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

/* ---------- Rendering ---------- */

function brandHtml(mini = false) {
  return `<div class="brand ${mini ? 'brand-mini' : ''}" aria-label="${t().brand}">
    <img src="assets/kiko.svg" alt="" class="brand-kiko">
    <span class="brand-name">${t().brand}</span>
  </div>`;
}

function headerHtml() {
  const isWorld = state.screen === 'world';
  const back = isWorld
    ? `<button type="button" class="round-btn back-btn" data-action="back" aria-label="${t().back}" title="${t().back}">${icon('back', 'icon-back')}</button>`
    : brandHtml(false);
  return `<header class="topbar">
    <div class="topbar-start">${back}</div>
    <div class="topbar-center">${isWorld ? brandHtml(true) : ''}</div>
    <div class="topbar-end">
      <button type="button" class="lang-btn" data-action="toggle-lang" aria-label="${t().switchLang}" title="${t().switchLang}">
        <span class="lang-opt ${state.lang === 'ar' ? 'active' : ''}">ع</span>
        <span class="lang-opt ${state.lang === 'en' ? 'active' : ''}">EN</span>
      </button>
      <button type="button" class="round-btn sound-btn ${state.sound ? '' : 'is-off'}" data-action="toggle-sound" aria-label="${state.sound ? t().soundOnAria : t().soundOffAria}" title="${state.sound ? t().soundOnAria : t().soundOffAria}">
        ${icon(state.sound ? 'soundOn' : 'soundOff')}
      </button>
    </div>
  </header>`;
}

function updateSoundButton() {
  const btn = document.querySelector('.sound-btn');
  if (!btn) return;
  btn.classList.toggle('is-off', !state.sound);
  btn.innerHTML = icon(state.sound ? 'soundOn' : 'soundOff');
  const label = state.sound ? t().soundOnAria : t().soundOffAria;
  btn.setAttribute('aria-label', label);
  btn.title = label;
}

function homeHtml() {
  const tr = t();
  const cards = WORLD_ORDER.map((id) => {
    const w = WORLDS[id];
    const earned = state.stickers.includes(id);
    return `<button type="button" class="world-card world-${id}" data-action="open-world" data-world="${id}" style="--c1:${w.colors.c1};--c2:${w.colors.c2};--shadow:${w.colors.shadow}" aria-label="${w.title[state.lang]} — ${w.title[otherLang()]}">
      <span class="world-deco deco-a"></span>
      <span class="world-deco deco-b"></span>
      ${earned ? `<span class="earned-dot" aria-hidden="true">${icon('star')}</span>` : ''}
      <span class="world-icon"><img src="${w.icon}" alt=""></span>
      <span class="world-title">${w.title[state.lang]}</span>
      <span class="world-sub" lang="${state.lang === 'ar' ? 'en' : 'ar'}" dir="${state.lang === 'ar' ? 'ltr' : 'rtl'}">${w.title[otherLang()]}</span>
    </button>`;
  }).join('');

  const all = state.stickers.length === WORLD_ORDER.length;
  const badges = WORLD_ORDER.map((id) => {
    const w = WORLDS[id];
    const earned = state.stickers.includes(id);
    return `<span class="shelf-badge ${earned ? 'earned' : ''}" style="--badge:${w.colors.c1};--badge-dark:${w.colors.shadow}" aria-label="${tr.stickerLabel(w.title[state.lang])}${earned ? ' ✓' : ''}" title="${w.title[state.lang]}">
      <img src="${w.sticker}" alt="">
    </span>`;
  }).join('');

  return `<main class="screen home">
    <div class="home-content">
      <section class="hero" aria-label="${tr.heroTitle}">
        <div class="hero-mascot-wrap">
          <span class="hero-spark s1">${icon('star')}</span>
          <span class="hero-spark s2">${icon('star')}</span>
          <span class="hero-spark s3">${icon('star')}</span>
          <img src="assets/kiko.svg" class="hero-mascot" alt="">
        </div>
        <div class="hero-bubble">
          <h1 class="hero-title">${tr.heroTitle}</h1>
          <p class="hero-sub">${tr.heroSub}</p>
        </div>
      </section>
      <section class="worlds" aria-label="${tr.worldsAria}">${cards}</section>
      <section class="shelf" aria-label="${tr.stickers}">
        <div class="shelf-label">
          <span class="shelf-title">${tr.stickers}</span>
          <span class="shelf-sub">${all ? tr.allStickers : (state.stickers.length ? tr.collectN(state.stickers.length) : tr.collect)}</span>
        </div>
        <div class="shelf-badges">${badges}</div>
      </section>
      <p class="credits">${tr.credits}</p>
    </div>
  </main>`;
}

function learnArt(item, world) {
  if (world.id === 'animals') return `<img src="${item.img}" alt="">`;
  if (world.id === 'colors') return colorBlobSvg(item.color);
  if (world.id === 'shapes') return shapeSvg(item.shape, item.color);
  const icons = Array.from({ length: item.n }, () => `<img class="count-icon" src="${item.icon}" alt="">`).join('');
  return `<span class="num-learn"><span class="num-digit">${item.n}</span><span class="count-row">${icons}</span></span>`;
}

function learnHtml() {
  const w = WORLDS[state.world];
  const tr = t();
  const cards = w.items.map((item) => `<button type="button" class="learn-card" data-action="learn-tap" data-id="${item.id}" aria-label="${item.label[state.lang]} — ${item.label[otherLang()]}">
    <span class="learn-art">${learnArt(item, w)}</span>
    <span class="learn-label">${item.label[state.lang]}</span>
    <span class="learn-sub" lang="${state.lang === 'ar' ? 'en' : 'ar'}" dir="${state.lang === 'ar' ? 'ltr' : 'rtl'}">${item.label[otherLang()]}</span>
  </button>`).join('');
  return `<div class="learn-stage">
    <p class="learn-hint">${icon('speaker')}<span>${tr.learnHint}</span></p>
    <div class="learn-grid">${cards}</div>
  </div>`;
}

function quizArt(item, world) {
  if (world.id === 'animals') return `<img src="${item.img}" alt="">`;
  if (world.id === 'colors') return colorBlobSvg(item.color);
  if (world.id === 'shapes') return shapeSvg(item.shape, item.color);
  return `<span class="opt-number">${item.n}</span>`;
}

function quizHtml() {
  const w = WORLDS[state.world];
  const tr = t();
  const target = currentItem();
  const total = state.queue.length;
  const stars = state.queue.map((_, i) => `<span class="progress-star ${i < state.round ? 'done' : ''} ${i === state.round ? 'current' : ''}" data-step="${i}">${icon('star')}</span>`).join('');
  const options = state.options.map((id) => {
    const item = w.items.find((x) => x.id === id);
    return `<button type="button" class="option option-${w.id}" data-action="answer" data-id="${id}" aria-label="${item.label[state.lang]}">
      <span class="option-art">${quizArt(item, w)}</span>
    </button>`;
  }).join('');
  return `<div class="quiz-stage">
    <div class="quiz-top">
      <div class="progress" role="img" aria-label="${tr.progress} ${state.round + 1} / ${total}">${stars}</div>
      <button type="button" class="repeat-btn" data-action="repeat" aria-label="${tr.repeatAria}">${icon('speaker')}<span>${tr.repeat}</span></button>
    </div>
    <div class="prompt-card" id="prompt-card">
      <img src="assets/kiko.svg" class="prompt-kiko" alt="">
      <div class="prompt-bubble"><p class="prompt-text" id="prompt-text">${target.prompt[state.lang]}</p></div>
    </div>
    <div class="options" id="options">${options}</div>
    <p class="quiz-foot">${tr.tapAnswer}</p>
  </div>`;
}

function celebrateHtml() {
  const w = WORLDS[state.world];
  const tr = t();
  return `<div class="celebrate">
    <span class="celebrate-spark cs1">${icon('star')}</span>
    <span class="celebrate-spark cs2">${icon('star')}</span>
    <span class="celebrate-spark cs3">${icon('star')}</span>
    <span class="celebrate-spark cs4">${icon('star')}</span>
    <div class="sticker-ring"><img class="big-sticker" src="${w.sticker}" alt=""></div>
    <h2 class="celebrate-title">${tr.winTitle}</h2>
    <p class="celebrate-sub">${tr.winSub(w.title[state.lang])}</p>
    <div class="celebrate-actions">
      <button type="button" class="btn primary" data-action="play-again">${icon('replay')}<span>${tr.playAgain}</span></button>
      <button type="button" class="btn ghost" data-action="go-home">${icon('home')}<span>${tr.worlds}</span></button>
    </div>
  </div>`;
}

function worldHtml() {
  const w = WORLDS[state.world];
  const tr = t();
  let stage;
  if (state.mode === 'learn') stage = learnHtml();
  else if (state.celebrate) stage = celebrateHtml();
  else stage = quizHtml();
  return `<main class="screen world-screen">
    <div class="world-head">
      <div class="world-heading">
        <span class="world-head-icon"><img src="${w.icon}" alt=""></span>
        <h1>${w.title[state.lang]}</h1>
      </div>
      <div class="mode-switch" role="group" aria-label="${tr.modeAria}">
        <button type="button" class="mode-btn ${state.mode === 'learn' ? 'active' : ''}" data-action="set-mode" data-mode="learn" aria-pressed="${state.mode === 'learn'}">${icon('book')}<span>${tr.learn}</span></button>
        <button type="button" class="mode-btn ${state.mode === 'play' ? 'active' : ''}" data-action="set-mode" data-mode="play" aria-pressed="${state.mode === 'play'}">${icon('search')}<span>${tr.play}</span></button>
      </div>
    </div>
    <div class="stage" id="stage">${stage}</div>
  </main>`;
}

function render() {
  const tr = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = tr.dir;
  document.title = state.lang === 'ar' ? 'كيكو — العب وتعلّم' : 'Kiko — Play & Learn';
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', state.world ? WORLDS[state.world].colors.c2 : '#F26B1D');
  const app = document.getElementById('app');
  app.dataset.world = state.world || 'home';
  app.innerHTML = headerHtml() + (state.screen === 'home' ? homeHtml() : worldHtml());
}

/* ---------- Navigation ---------- */

function resetWorldState() {
  state.mode = 'learn';
  state.queue = [];
  state.round = 0;
  state.answer = null;
  state.options = [];
  state.locked = false;
  state.attempts = 0;
  state.celebrate = false;
}

function openWorld(id, push = true) {
  if (!WORLDS[id]) return;
  clearTimers();
  cancelSpeech();
  clearFx();
  state.screen = 'world';
  state.world = id;
  resetWorldState();
  if (push) {
    try { history.pushState({ kikoWorld: id }, '', location.pathname + location.search); } catch (err) {}
  }
  render();
  playTap();
}

function goHome(push = true) {
  if (push && history.state && history.state.kikoWorld) {
    history.back();
    return;
  }
  clearTimers();
  cancelSpeech();
  clearFx();
  state.screen = 'home';
  state.world = null;
  resetWorldState();
  render();
  playTap();
}

function onPopState(e) {
  clearTimers();
  cancelSpeech();
  clearFx();
  if (e.state && e.state.kikoWorld && WORLDS[e.state.kikoWorld]) {
    state.screen = 'world';
    state.world = e.state.kikoWorld;
    resetWorldState();
  } else {
    state.screen = 'home';
    state.world = null;
    resetWorldState();
  }
  render();
}

/* ---------- Learn & quiz flow ---------- */

function setupRound() {
  const w = WORLDS[state.world];
  const targetId = state.queue[state.round];
  const others = w.items.map((item) => item.id).filter((id) => id !== targetId);
  const distractor = others[Math.floor(Math.random() * others.length)];
  state.answer = targetId;
  state.options = shuffle([targetId, distractor]);
  state.locked = false;
  state.attempts = 0;
}

function startQuizState() {
  const w = WORLDS[state.world];
  state.queue = shuffle(w.items.map((item) => item.id));
  state.round = 0;
  state.celebrate = false;
  state.locked = false;
  state.attempts = 0;
  setupRound();
}

function setMode(mode) {
  if (state.screen !== 'world' || !['learn', 'play'].includes(mode)) return;
  if (state.mode === mode && !state.celebrate) return;
  clearTimers();
  cancelSpeech();
  clearFx();
  state.mode = mode;
  state.celebrate = false;
  state.locked = false;
  state.attempts = 0;
  state.round = 0;
  state.queue = [];
  state.answer = null;
  state.options = [];
  if (mode === 'play') startQuizState();
  render();
  if (mode === 'play') schedulePrompt(420);
  playTap();
}

function playAgain() {
  if (state.screen !== 'world') return;
  clearTimers();
  cancelSpeech();
  clearFx();
  state.mode = 'play';
  state.celebrate = false;
  state.locked = false;
  startQuizState();
  render();
  schedulePrompt(420);
  playTap();
}

function pulsePrompt() {
  const card = document.getElementById('prompt-card');
  if (!card) return;
  card.classList.remove('pulse');
  void card.offsetWidth;
  card.classList.add('pulse');
}

function schedulePrompt(delay = 400) {
  later(() => {
    if (state.screen !== 'world' || state.mode !== 'play' || state.celebrate || state.locked) return;
    const target = currentItem();
    if (!target) return;
    const prompt = target.prompt[state.lang];
    setLive(prompt);
    if (state.sound) speakQueue([prompt]);
    pulsePrompt();
  }, delay);
}

function learnTap(id, el) {
  if (state.screen !== 'world' || state.mode !== 'learn') return;
  const w = WORLDS[state.world];
  const item = w.items.find((x) => x.id === id);
  if (!item) return;
  clearTimers();
  clearFx();
  document.querySelectorAll('.learn-card.is-speaking').forEach((card) => card.classList.remove('is-speaking'));
  el.classList.add('is-speaking');
  later(() => el.classList.remove('is-speaking'), 1050);
  playPop();

  if (w.id === 'animals' && item.extra) {
    speakQueue([item.label[state.lang], item.extra[state.lang]]);
  } else {
    speakQueue([item.label[state.lang]]);
  }

  if (w.id === 'numbers') {
    const icons = el.querySelectorAll('.count-icon');
    icons.forEach((ic, i) => {
      later(() => {
        ic.classList.remove('pop');
        void ic.offsetWidth;
        ic.classList.add('pop');
        playCount(i);
      }, 430 + i * 280);
    });
  }

  setLive(`${item.label[state.lang]}${item.extra ? ' — ' + item.extra[state.lang] : ''}`);
}

function repeatPrompt() {
  if (state.screen !== 'world' || state.mode !== 'play' || state.celebrate) return;
  if (!state.sound) {
    state.sound = true;
    saveSound();
    ensureAudio();
    playChime();
    updateSoundButton();
  }
  const target = currentItem();
  if (!target) return;
  speakQueue([target.prompt[state.lang]]);
  pulsePrompt();
  setLive(target.prompt[state.lang]);
}

function answer(id, btn) {
  if (state.screen !== 'world' || state.mode !== 'play' || state.celebrate || state.locked) return;
  const target = currentItem();
  if (!target) return;

  if (id === state.answer) {
    state.locked = true;
    document.querySelectorAll('.option.correct-hint, .option.wrong').forEach((el) => {
      el.classList.remove('correct-hint', 'wrong');
    });
    btn.classList.add('correct');
    document.querySelectorAll('.option').forEach((el) => {
      if (el !== btn) el.classList.add('dim');
    });
    const currentStar = document.querySelector('.progress-star.current');
    if (currentStar) {
      currentStar.classList.remove('current');
      currentStar.classList.add('done');
    }

    const rect = btn.getBoundingClientRect();
    spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    playCorrect();
    showReward(target);
    setLive(`${t().great} ${target.label[state.lang]}`);

    later(() => {
      if (state.screen === 'world' && state.mode === 'play' && !state.celebrate) {
        speakQueue([t().praise(target.label[state.lang])]);
      }
    }, 240);

    later(() => {
      if (state.screen !== 'world' || state.mode !== 'play' || !state.locked) return;
      if (state.round + 1 >= state.queue.length) {
        finishQuiz();
      } else {
        state.round += 1;
        setupRound();
        clearFx();
        render();
        schedulePrompt(380);
      }
    }, 1900);
  } else {
    state.attempts += 1;
    btn.classList.remove('wrong');
    void btn.offsetWidth;
    btn.classList.add('wrong');
    playOops();

    if (state.attempts >= 2) {
      document.querySelectorAll('.option.correct-hint').forEach((el) => el.classList.remove('correct-hint'));
      const correctBtn = document.querySelector(`.option[data-id="${state.answer}"]`);
      if (correctBtn) correctBtn.classList.add('correct-hint');
      speakQueue([t().tryAgainHint]);
    } else {
      speakQueue([t().tryAgain]);
    }

    later(() => btn.classList.remove('wrong'), 600);
  }
}

function finishQuiz() {
  const w = WORLDS[state.world];
  state.celebrate = true;
  state.locked = true;
  if (!state.stickers.includes(w.id)) {
    state.stickers.push(w.id);
    saveStickers();
  }
  clearTimers();
  cancelSpeech();
  clearFx();
  render();
  playFanfare();
  later(() => spawnConfetti(window.innerWidth * 0.5, window.innerHeight * 0.3, 36), 120);
  later(() => {
    spawnConfetti(window.innerWidth * 0.18, window.innerHeight * 0.52, 18);
    spawnConfetti(window.innerWidth * 0.82, window.innerHeight * 0.52, 18);
  }, 420);
  later(() => speakQueue([t().winSpeak(w.title[state.lang])]), 500);
  setLive(`${t().winTitle} ${t().winSub(w.title[state.lang])}`);
}

/* ---------- Language & sound ---------- */

function toggleLang() {
  if (state.screen === 'world' && state.mode === 'play' && state.locked && !state.celebrate) return;
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  saveLang();
  cancelSpeech();
  clearFx();
  render();
  if (state.screen === 'world' && state.mode === 'play' && !state.celebrate) {
    if (state.sound) {
      later(() => {
        const target = currentItem();
        if (target && !state.locked) speakQueue([target.prompt[state.lang]]);
      }, 300);
    }
  }
  playTap();
}

function toggleSound() {
  state.sound = !state.sound;
  saveSound();
  if (!state.sound) {
    cancelSpeech();
  } else {
    ensureAudio();
    playChime();
  }
  updateSoundButton();
  if (state.sound && state.screen === 'world' && state.mode === 'play' && !state.celebrate && !state.locked) {
    const target = currentItem();
    if (target) speakQueue([target.prompt[state.lang]]);
  }
}

/* ---------- Events & init ---------- */

function onActionClick(e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  ensureAudio();
  const action = el.dataset.action;
  switch (action) {
    case 'open-world': openWorld(el.dataset.world, true); break;
    case 'back': goHome(true); break;
    case 'toggle-lang': toggleLang(); break;
    case 'toggle-sound': toggleSound(); break;
    case 'set-mode': setMode(el.dataset.mode); break;
    case 'learn-tap': learnTap(el.dataset.id, el); break;
    case 'repeat': repeatPrompt(); break;
    case 'answer': answer(el.dataset.id, el); break;
    case 'play-again': playAgain(); break;
    case 'go-home': goHome(true); break;
    default: break;
  }
}

let wakeLock = null;
async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && document.visibilityState === 'visible' && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch (err) { /* optional */ }
}

function init() {
  loadState();
  try { history.replaceState({ kikoHome: true }, '', location.href); } catch (err) {}
  render();

  document.addEventListener('click', onActionClick);
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('pointerdown', () => {
    ensureAudio();
    requestWakeLock();
  }, { once: true, passive: true, capture: true });

  window.addEventListener('popstate', onPopState);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') requestWakeLock();
  });

  if ('speechSynthesis' in window) {
    loadVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (err) {}
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  if (new URLSearchParams(location.search).has('debug')) {
    window.__kiko = { state, WORLDS };
  }
}

init();
