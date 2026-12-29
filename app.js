/**
 * M. Madhan Kumar & M. Keerthi — Wedding Invitation App
 * Marriage Reception: Wednesday, 17 February 2027 • 6:35 PM to 7:35 PM • Balaji Mahal, Chinnalapatti
 * Muhurtham: Thursday, 18 February 2027 • 4:30 AM – 6:00 AM • Arulmigu Sivasubramaniya Swamy Thirukoil, Chinnalapatti
 * Other Celebrations & Feast: Thursday, 18 February 2027 • Balaji Mahal, Chinnalapatti
 */

'use strict';

// =====================================================================
// 1. CONFIGURATION
// =====================================================================
const WEDDING_TARGET_MS = new Date('2027-02-18T04:30:00+05:30').getTime();

const STORAGE_KEYS = {
  theme: 'mk_wedding_theme_v2',
  lang: 'mk_wedding_lang_v2',
  legacyLang: 'mk_wedding_lang_v1',
};

const I18N = {
  en: {
    pageTitle: 'M. Madhan Kumar & M. Keerthi | Wedding Invitation',
    themeToDeepam: 'Deepam',
    themeToIvory: 'Ivory',
    songPlay: 'Play',
    songPause: 'Pause',
    songPlayAria: 'Play background song',
    songPauseAria: 'Pause background song',
    songMissing: 'Add your song file at assets/audio/wedding-song.mp3 to play music.',
    guestDefault: 'With Regards, Dear Guest & Family',
    guestPlaceholder: 'Enter guest name (e.g. Suresh & Family)',
    guestFallback: 'Dear Guest & Family',
    cardUpdated: 'Card updated with guest name!',
    preparingPng: 'Preparing PNG…',
    downloadBtn: 'Download Card (PNG)',
    downloadedPng: 'Invitation card downloaded as PNG!',
    fallbackPrint: 'Opening Print / Save PDF for your keepsake card.',
    fallbackDownload: 'Download unavailable here — opening Print / Save PDF.',
    shareTitle: 'M. Madhan Kumar & M. Keerthi — Wedding Invitation',
    shareText:
      'Marriage Reception: 17 February 2027, 6:35 PM to 7:35 PM at Balaji Mahal, Chinnalapatti. Wedding Muhurtham: 18 February 2027, 4:30 AM – 6:00 AM at Arulmigu Sivasubramaniya Swamy Thirukoil, Chinnalapatti.',
    copiedLink: 'Invitation link copied! Ready to share.',
    copyManual: 'Copy the page URL from your browser address bar to share.',
    icsDownloaded: (name) => `Downloaded ${name}`,
    waMessage:
      'Warm wishes to M. Madhan Kumar & M. Keerthi! We are delighted to confirm our presence for the Marriage Reception on 17 February 2027 (6:35 PM to 7:35 PM) at Balaji Mahal and the Wedding on 18 February 2027.',
    events: {
      reception: {
        title: 'Marriage Reception: M. Madhan Kumar & M. Keerthi',
        description:
          'Marriage Reception on Wednesday, 17th February 2027 from 6:35 PM to 7:35 PM at Balaji Mahal, Chinnalapatti. Directions: https://www.google.com/maps?cid=3451117008682223971&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
        location:
          'Balaji Mahal, 7WP7+CWM, Kamarajar Salai, Chinnalapatti, Tamil Nadu 624301',
        startUtc: '20270217T130500Z', // 17 Feb 2027 18:35 IST
        endUtc: '20270217T140500Z',   // 17 Feb 2027 19:35 IST
        fileName: 'Madhan-Keerthi-Reception.ics',
      },
      muhurtham: {
        title: 'Wedding Muhurtham: M. Madhan Kumar & M. Keerthi',
        description:
          'Brahma Muhurtham Wedding blessed by Lord Murugan on Thursday, 18th February 2027 from 4:30 AM to 6:00 AM.',
        location:
          'Arulmigu Sivasubramaniya Swamy Thirukoil, Kadai Veedhi, Chinnalapatti, Dindigul, Tamil Nadu',
        startUtc: '20270217T230000Z', // 18 Feb 2027 04:30 IST
        endUtc: '20270218T003000Z',   // 18 Feb 2027 06:00 IST
        fileName: 'Madhan-Keerthi-Muhurtham.ics',
      },
      feast: {
        title: 'Wedding Celebrations & Feast: M. Madhan Kumar & M. Keerthi',
        description:
          'Celebrations and wedding feast following the temple Muhurtham at Balaji Mahal. Directions: https://www.google.com/maps?cid=3451117008682223971&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
        location:
          'Balaji Mahal, 7WP7+CWM, Kamarajar Salai, Chinnalapatti, Tamil Nadu 624301',
        startUtc: '20270218T003000Z', // 18 Feb 2027 06:00 IST
        endUtc: '20270218T060000Z',   // 18 Feb 2027 11:30 IST
        fileName: 'Madhan-Keerthi-Balaji-Mahal.ics',
      },
    },
  },
  ta: {
    pageTitle: 'எம். மதன்குமார் & எம். கீர்த்தி | திருமண அழைப்பிதழ்',
    themeToDeepam: 'தீபம்',
    themeToIvory: 'தந்தம்',
    songPlay: 'தொடர்',
    songPause: 'நிறுத்து',
    songPlayAria: 'பின்னணிப் பாடலைத் தொடர',
    songPauseAria: 'பின்னணிப் பாடலை நிறுத்த',
    songMissing: 'பாடல் ஒலிக்க assets/audio/wedding-song.mp3 கோப்பைச் சேர்க்கவும்.',
    guestDefault: 'அன்புடன், விருந்தினர் & குடும்பத்தினர்',
    guestPlaceholder: 'விருந்தினர் பெயரை உள்ளிடவும் (எ.கா. சுரேஷ் & குடும்பத்தினர்)',
    guestFallback: 'அன்பான விருந்தினர் & குடும்பத்தினர்',
    cardUpdated: 'விருந்தினர் பெயர் அட்டையில் புதுப்பிக்கப்பட்டது!',
    preparingPng: 'படம் தயாராகிறது…',
    downloadBtn: 'அட்டையைப் பதிவிறக்க',
    downloadedPng: 'அழைப்பிதழ் அட்டை பதிவிறக்கப்பட்டது!',
    fallbackPrint: 'அழகிய அழைப்பிதழ் அட்டைக்கு அச்சு / சேமிப்பு சாளரம் திறக்கப்படுகிறது.',
    fallbackDownload: 'நேரடி பதிவிறக்கம் கிடைக்கவில்லை — அச்சு / சேமிப்பு சாளரம் திறக்கப்படுகிறது.',
    shareTitle: 'எம். மதன்குமார் & எம். கீர்த்தி — திருமண அழைப்பிதழ்',
    shareText:
      'திருமண வரவேற்பு: 17 பிப்ரவரி 2027, மாலை 6:35 முதல் 7:35 வரை, பாலாஜி மஹால், சின்னாளப்பட்டி. திருமண முகூர்த்தம்: 18 பிப்ரவரி 2027, காலை 4:30 – 6:00 மணி, அருள்மிகு சிவசுப்பிரமணிய சுவாமி திருக்கோயில், சின்னாளபட்டி.',
    copiedLink: 'அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!',
    copyManual: 'பகிர உலாவியின் முகவரிப் பட்டியிலிருந்து இணைப்பை நகலெடுக்கவும்.',
    icsDownloaded: (name) => `${name} பதிவிறக்கப்பட்டது`,
    waMessage:
      'வணக்கம்! எம். மதன்குமார் & எம். கீர்த்திக்கு மனமார்ந்த வாழ்த்துகள்! 17 பிப்ரவரி 2027 (மாலை 6:35 முதல் 7:35 வரை) பாலாஜி மஹால் திருமண வரவேற்பிலும் 18 பிப்ரவரி 2027 திருமணத்திலும் கலந்துகொள்வதை மகிழ்ச்சியுடன் உறுதிசெய்கிறோம்.',
    events: {
      reception: {
        title: 'திருமண வரவேற்பு: எம். மதன்குமார் & எம். கீர்த்தி',
        description:
          'புதன்கிழமை, 17 பிப்ரவரி 2027, மாலை 6:35 முதல் 7:35 வரை பாலாஜி மஹாலில் நடைபெறும் திருமண வரவேற்பு. வழித்தடம்: https://www.google.com/maps?cid=3451117008682223971&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
        location:
          'பாலாஜி மஹால், 7WP7+CWM, காமராஜர் சாலை, சின்னாளப்பட்டி, தமிழ்நாடு 624301',
        startUtc: '20270217T130500Z',
        endUtc: '20270217T140500Z',
        fileName: 'Madhan-Keerthi-Reception.ics',
      },
      muhurtham: {
        title: 'திருமண முகூர்த்தம்: எம். மதன்குமார் & எம். கீர்த்தி',
        description:
          'வியாழக்கிழமை, 18 பிப்ரவரி 2027, காலை 4:30 முதல் 6:00 மணிக்குள் முருகப் பெருமான் அருளுடன் நடைபெறும் பிரம்ம முகூர்த்த திருமணம்.',
        location:
          'அருள்மிகு சிவசுப்பிரமணிய சுவாமி திருக்கோயில், கடைவீதி, சின்னாளபட்டி, திண்டுக்கல், தமிழ்நாடு',
        startUtc: '20270217T230000Z',
        endUtc: '20270218T003000Z',
        fileName: 'Madhan-Keerthi-Muhurtham.ics',
      },
      feast: {
        title: 'மற்ற வைபவங்கள் & மணவிருந்து: எம். மதன்குமார் & எம். கீர்த்தி',
        description:
          'திருக்கோயில் முகூர்த்தத்தைத் தொடர்ந்து பாலாஜி மஹாலில் நடைபெறும் மற்ற வைபவங்கள் & விருந்து. வழித்தடம்: https://www.google.com/maps?cid=3451117008682223971&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
        location:
          'பாலாஜி மஹால், 7WP7+CWM, காமராஜர் சாலை, சின்னாளப்பட்டி, தமிழ்நாடு 624301',
        startUtc: '20270218T003000Z',
        endUtc: '20270218T060000Z',
        fileName: 'Madhan-Keerthi-Balaji-Mahal.ics',
      },
    },
  },
};

let currentLang = 'en';
let currentTheme = 'ivory';

// =====================================================================
// 2. TOAST HELPER
// =====================================================================
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3200);
}

// =====================================================================
// 3. LANGUAGE (STRICT EN / TA) & THEME (DEFAULT IVORY / DEEPAM)
// =====================================================================
function normalizeLanguage(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'ta' || val === 'tamil') return 'ta';
  return 'en';
}

function normalizeTheme(raw) {
  return String(raw || '').trim().toLowerCase() === 'deepam' ? 'deepam' : 'ivory';
}

const themeBtn = document.getElementById('theme-toggle-btn');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const audioEl = document.getElementById('wedding-audio');
const audioToggleBtn = document.getElementById('audio-toggle-btn');
const audioToggleIcon = document.getElementById('audio-toggle-icon');
const audioToggleLabel = document.getElementById('audio-toggle-label');
const ecardInput = document.getElementById('ecard-guest-input');
const ecardDisplay = document.getElementById('ecard-guest-display');

function syncThemeLabel() {
  const isDeepam = currentTheme === 'deepam';
  const strings = I18N[currentLang];
  if (themeIcon) {
    themeIcon.innerHTML = `<use href="#${isDeepam ? 'icon-sun' : 'icon-flame'}"/>`;
  }
  if (themeLabel) {
    themeLabel.textContent = isDeepam ? strings.themeToIvory : strings.themeToDeepam;
  }
}

function syncAudioButton(isPlaying) {
  const strings = I18N[currentLang];
  if (audioToggleBtn) {
    audioToggleBtn.classList.toggle('is-playing', isPlaying);
    audioToggleBtn.setAttribute('aria-pressed', String(isPlaying));
    audioToggleBtn.setAttribute('aria-label', isPlaying ? strings.songPauseAria : strings.songPlayAria);
    audioToggleBtn.setAttribute('title', isPlaying ? strings.songPause : strings.songPlay);
  }
  if (audioToggleIcon) {
    audioToggleIcon.innerHTML = `<use href="#${isPlaying ? 'icon-pause' : 'icon-play'}"/>`;
  }
  if (audioToggleLabel) {
    audioToggleLabel.textContent = isPlaying ? strings.songPause : strings.songPlay;
  }
}

function syncEcardDefaults(prevLang) {
  if (!ecardInput || !ecardDisplay) return;
  const strings = I18N[currentLang];
  ecardInput.placeholder = strings.guestPlaceholder;
  const currentVal = ecardInput.value.trim();
  const prevDefault = prevLang ? I18N[prevLang].guestDefault : '';
  if (!currentVal || currentVal === prevDefault) {
    ecardInput.value = strings.guestDefault;
    ecardDisplay.textContent = strings.guestDefault;
  }
}

function setLanguage(rawLang, persist = true) {
  const prevLang = currentLang;
  const next = normalizeLanguage(rawLang);
  currentLang = next;
  document.documentElement.setAttribute('data-lang', next);
  document.documentElement.setAttribute('lang', next);
  document.title = I18N[next].pageTitle;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.langSet === next;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  syncThemeLabel();
  syncAudioButton(Boolean(audioEl && !audioEl.paused));
  syncEcardDefaults(prevLang);

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, next);
      localStorage.removeItem(STORAGE_KEYS.legacyLang);
    } catch (_) {}
  }
}

function setTheme(rawTheme, persist = true) {
  currentTheme = normalizeTheme(rawTheme);
  document.documentElement.classList.toggle('deepam-mode', currentTheme === 'deepam');
  syncThemeLabel();
  if (persist) {
    try { localStorage.setItem(STORAGE_KEYS.theme, currentTheme); } catch (_) {}
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.langSet, true));
});

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    setTheme(currentTheme === 'deepam' ? 'ivory' : 'deepam', true);
  });
}

(function initPreferences() {
  let savedLang = 'en';
  let savedTheme = 'ivory';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang !== null) {
      savedLang = normalizeLanguage(paramLang);
    } else {
      const stored = localStorage.getItem(STORAGE_KEYS.lang) ?? localStorage.getItem(STORAGE_KEYS.legacyLang);
      savedLang = normalizeLanguage(stored);
      if (stored !== null && stored !== savedLang) {
        localStorage.setItem(STORAGE_KEYS.lang, savedLang);
      }
      localStorage.removeItem(STORAGE_KEYS.legacyLang);
    }
    savedTheme = normalizeTheme(localStorage.getItem(STORAGE_KEYS.theme));
  } catch (_) {
    savedLang = 'en';
    savedTheme = 'ivory';
  }
  setTheme(savedTheme, false);
  setLanguage(savedLang, false);
})();

// =====================================================================
// 4. HIDDEN LOOPING BACKGROUND AUDIO + TOP-CORNER PLAY/PAUSE CONTROL
// =====================================================================
let audioUnavailable = false;
let audioUnlocked = false;
let userPausedAudio = false;
const UNLOCK_EVENTS = ['click', 'pointerdown', 'touchstart', 'keydown'];

function cleanupAudioListeners() {
  UNLOCK_EVENTS.forEach((evt) => {
    window.removeEventListener(evt, attemptBackgroundPlay, true);
  });
}

function attemptBackgroundPlay() {
  if (!audioEl || audioUnavailable || audioUnlocked || userPausedAudio) return;
  if (!audioEl.paused) {
    audioUnlocked = true;
    cleanupAudioListeners();
    syncAudioButton(true);
    return;
  }
  const playPromise = audioEl.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        audioUnlocked = true;
        cleanupAudioListeners();
        syncAudioButton(true);
      })
      .catch(() => {
        // Browser blocked autoplay before interaction or asset missing; retry on first interaction
      });
  }
}

if (audioEl) {
  audioEl.addEventListener('play', () => syncAudioButton(true));
  audioEl.addEventListener('pause', () => syncAudioButton(false));
  audioEl.addEventListener('error', () => {
    audioUnavailable = true;
    cleanupAudioListeners();
    syncAudioButton(false);
  });
  const sourceEl = audioEl.querySelector('source');
  if (sourceEl) {
    sourceEl.addEventListener('error', () => {
      audioUnavailable = true;
      cleanupAudioListeners();
      syncAudioButton(false);
    });
  }

  syncAudioButton(false);
  attemptBackgroundPlay();

  UNLOCK_EVENTS.forEach((evt) => {
    window.addEventListener(evt, attemptBackgroundPlay, { capture: true, passive: true });
  });
}

if (audioToggleBtn) {
  audioToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!audioEl) return;
    if (!audioEl.paused) {
      userPausedAudio = true;
      audioEl.pause();
      syncAudioButton(false);
      return;
    }
    userPausedAudio = false;
    if (audioUnavailable) {
      showToast(I18N[currentLang].songMissing);
      return;
    }
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          audioUnlocked = true;
          cleanupAudioListeners();
          syncAudioButton(true);
        })
        .catch(() => {
          showToast(I18N[currentLang].songMissing);
        });
    }
  });
}

// =====================================================================
// 5. SACRED TEMPLE CURTAIN REVEAL & GENTLE PETALS
// =====================================================================
const curtainScreen = document.getElementById('curtain-screen');
const openCurtainBtn = document.getElementById('open-curtain-btn');
const medallionBtn = document.getElementById('curtain-medallion-btn');
const replayCurtainBtn = document.getElementById('replay-curtain-btn');

let curtainOpened = false;

function openCurtain() {
  if (!curtainScreen || curtainOpened) return;
  curtainOpened = true;
  curtainScreen.classList.add('is-opening');

  attemptBackgroundPlay();
  spawnCelebrationBurst();

  setTimeout(() => {
    curtainScreen.classList.add('is-dismissed');
  }, 1150);
}

function replayCurtain() {
  if (!curtainScreen) return;
  curtainOpened = false;
  curtainScreen.classList.remove('is-dismissed', 'is-opening');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (openCurtainBtn) openCurtainBtn.addEventListener('click', openCurtain);
if (medallionBtn) medallionBtn.addEventListener('click', openCurtain);
if (replayCurtainBtn) replayCurtainBtn.addEventListener('click', replayCurtain);
if (curtainScreen) {
  curtainScreen.addEventListener('click', (e) => {
    if (e.target === curtainScreen || e.target.classList.contains('curtain-door')) {
      openCurtain();
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (curtainScreen && !curtainOpened) {
      openCurtain();
    } else {
      closeAllModals();
    }
  }
});

// Subtle Lotus Petals & Gold Dust Canvas (Reduced-motion respectful)
const petalsCanvas = document.getElementById('petals-canvas');
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let particles = [];
let ctx = null;

function initPetals() {
  if (!petalsCanvas || prefersReducedMotion) return;
  ctx = petalsCanvas.getContext('2d');
  if (!ctx) return;

  function resize() {
    petalsCanvas.width = window.innerWidth;
    petalsCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#e58ea9', '#f3c3cf', '#e2b340', '#f7df9a', '#c94a74'];
  const count = Math.min(26, Math.max(12, Math.floor(window.innerWidth / 55)));

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 3 + Math.random() * 4.5,
    vx: -0.25 + Math.random() * 0.5,
    vy: 0.45 + Math.random() * 0.65,
    rot: Math.random() * Math.PI * 2,
    vrot: -0.02 + Math.random() * 0.04,
    alpha: 0.28 + Math.random() * 0.38,
    color: colors[Math.floor(Math.random() * colors.length)],
    isGold: Math.random() < 0.32,
  }));

  function frame() {
    ctx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx + Math.sin(p.y * 0.012) * 0.25;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.burst) {
        p.vy += 0.06;
        p.alpha -= 0.008;
        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }
      } else if (p.y > petalsCanvas.height + 16) {
        p.y = -14;
        p.x = Math.random() * petalsCanvas.width;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.isGold) {
        ctx.arc(0, 0, p.r * 0.55, 0, Math.PI * 2);
      } else {
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function spawnCelebrationBurst() {
  if (!ctx || prefersReducedMotion) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.45;
  const colors = ['#f0cf7b', '#e2b340', '#c94a74', '#fff5d9', '#4a7c43'];
  for (let i = 0; i < 36; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5.2;
    particles.push({
      x: cx,
      y: cy,
      r: 3.5 + Math.random() * 4.5,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.4,
      rot: Math.random() * Math.PI * 2,
      vrot: -0.08 + Math.random() * 0.16,
      alpha: 0.9,
      color: colors[Math.floor(Math.random() * colors.length)],
      isGold: i % 3 === 0,
      burst: true,
    });
  }
}

initPetals();

// =====================================================================
// 6. LIVE MUHURTHAM COUNTDOWN
// =====================================================================
const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMins = document.getElementById('cd-mins');
const cdSecs = document.getElementById('cd-secs');
const cdDone = document.getElementById('cd-done');

function updateCountdown() {
  const diff = WEDDING_TARGET_MS - Date.now();
  if (diff <= 0) {
    if (cdDays) cdDays.textContent = '00';
    if (cdHours) cdHours.textContent = '00';
    if (cdMins) cdMins.textContent = '00';
    if (cdSecs) cdSecs.textContent = '00';
    if (cdDone) cdDone.hidden = false;
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
  if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
  if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
  if (cdSecs) cdSecs.textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================================================
// 7. VENUE TABS & JUMP LINKS (Temple & Single Balaji Mahal Entry)
// =====================================================================
function switchVenue(key) {
  document.querySelectorAll('[data-venue-tab]').forEach((tab) => {
    const active = tab.dataset.venueTab === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  ['temple', 'balaji'].forEach((id) => {
    const panel = document.getElementById(`venue-${id}`);
    if (panel) panel.hidden = key !== id;
  });
}

document.querySelectorAll('[data-venue-tab]').forEach((tab) => {
  tab.addEventListener('click', () => switchVenue(tab.dataset.venueTab));
});

document.querySelectorAll('[data-jump-venue]').forEach((link) => {
  link.addEventListener('click', () => {
    switchVenue(link.dataset.jumpVenue);
  });
});

// =====================================================================
// 8. MODALS (Calendar)
// =====================================================================
const calendarModal = document.getElementById('calendar-modal');
const calModalTitle = document.getElementById('cal-modal-title');
const calModalDesc = document.getElementById('cal-modal-desc');
const calGoogleBtn = document.getElementById('cal-google-btn');
const calIcsBtn = document.getElementById('cal-ics-btn');
let activeCalendarKey = 'muhurtham';

function openModal(el) {
  if (!el) return;
  el.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach((m) => { m.hidden = true; });
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', closeAllModals);
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.querySelectorAll('[data-open-calendar]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCalendarKey = btn.dataset.openCalendar;
    const ev = I18N[currentLang].events[activeCalendarKey];
    if (!ev) return;
    if (calModalTitle) calModalTitle.textContent = ev.title;
    if (calModalDesc) calModalDesc.textContent = ev.location;
    openModal(calendarModal);
  });
});

if (calGoogleBtn) {
  calGoogleBtn.addEventListener('click', () => {
    const ev = I18N[currentLang].events[activeCalendarKey];
    if (!ev) return;
    const url =
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      `&text=${encodeURIComponent(ev.title)}` +
      `&dates=${ev.startUtc}/${ev.endUtc}` +
      `&details=${encodeURIComponent(ev.description)}` +
      `&location=${encodeURIComponent(ev.location)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    closeAllModals();
  });
}

if (calIcsBtn) {
  calIcsBtn.addEventListener('click', () => {
    const ev = I18N[currentLang].events[activeCalendarKey];
    if (!ev) return;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Madhan-Keerthi-Wedding//EN',
      'BEGIN:VEVENT',
      `UID:${activeCalendarKey}-20270217@madhankeerthi`,
      'DTSTAMP:20261229T123000Z',
      `DTSTART:${ev.startUtc}`,
      `DTEND:${ev.endUtc}`,
      `SUMMARY:${ev.title}`,
      `DESCRIPTION:${ev.description.replace(/,/g, '\\,')}`,
      `LOCATION:${ev.location.replace(/,/g, '\\,')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ev.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(I18N[currentLang].icsDownloaded(ev.fileName));
    closeAllModals();
  });
}

// =====================================================================
// 9. PERSONALIZED HEIRLOOM E-CARD EXPORT
// =====================================================================
const ecardUpdateBtn = document.getElementById('ecard-update-btn');
const ecardDownloadBtn = document.getElementById('ecard-download-btn');
const ecardPrintBtn = document.getElementById('ecard-print-btn');

function updateEcardName() {
  if (!ecardDisplay || !ecardInput) return;
  const val = ecardInput.value.trim();
  ecardDisplay.textContent = val || I18N[currentLang].guestFallback;
}

if (ecardUpdateBtn) {
  ecardUpdateBtn.addEventListener('click', () => {
    updateEcardName();
    showToast(I18N[currentLang].cardUpdated);
  });
}
if (ecardInput) {
  ecardInput.addEventListener('input', updateEcardName);
}

if (ecardPrintBtn) {
  ecardPrintBtn.addEventListener('click', () => window.print());
}

if (ecardDownloadBtn) {
  ecardDownloadBtn.addEventListener('click', async () => {
    const card = document.getElementById('keepsake-card');
    if (!card) return;
    const strings = I18N[currentLang];
    if (typeof window.html2canvas !== 'function') {
      showToast(strings.fallbackPrint);
      window.print();
      return;
    }

    const labelSpan = ecardDownloadBtn.querySelector(`.lang-${currentLang}`);
    const origText = labelSpan ? labelSpan.textContent : strings.downloadBtn;
    if (labelSpan) labelSpan.textContent = strings.preparingPng;
    ecardDownloadBtn.disabled = true;

    try {
      const canvas = await window.html2canvas(card, {
        scale: 2.5,
        backgroundColor: '#fffbef',
        useCORS: true,
        logging: false,
      });
      const safeName = (ecardInput.value || 'Guest')
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .slice(0, 32) || 'Guest';
      const link = document.createElement('a');
      link.download = `Madhan-Keerthi-Invitation-${safeName}.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(strings.downloadedPng);
    } catch (_) {
      showToast(strings.fallbackDownload);
      window.print();
    } finally {
      if (labelSpan) labelSpan.textContent = origText;
      ecardDownloadBtn.disabled = false;
    }
  });
}

// =====================================================================
// 10. WHATSAPP RSVP & SHARE LINK
// =====================================================================
document.querySelectorAll('[data-wa]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const phone = btn.dataset.wa;
    const msg = I18N[currentLang].waMessage;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
});

const shareLinkBtn = document.getElementById('share-link-btn');
if (shareLinkBtn) {
  shareLinkBtn.addEventListener('click', async () => {
    const url = window.location.href;
    const strings = I18N[currentLang];
    const shareData = {
      title: strings.shareTitle,
      text: strings.shareText,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast(strings.copiedLink);
    } catch (_) {
      showToast(strings.copyManual);
    }
  });
}

// =====================================================================
// 11. SCROLL REVEAL & ACTIVE NAVIGATION HIGHLIGHT
// =====================================================================
const siteHeader = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

const navSectionIds = ['hero', 'events', 'venues', 'ecard', 'rsvp'];
function updateActiveNav() {
  const marker = window.scrollY + 180;
  let current = 'hero';
  navSectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= marker) {
      current = id;
    }
  });
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === current);
  });
  const dockTarget = current === 'rsvp' ? 'ecard' : current;
  document.querySelectorAll('[data-dock]').forEach((a) => {
    a.classList.toggle('active', a.dataset.dock === dockTarget);
  });
}
updateActiveNav();
window.addEventListener('scroll', updateActiveNav, { passive: true });
