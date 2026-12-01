// SUPER SAIYAN 999 V1 - Developed by maanop
const GAME_DATA = {
  // ============================================================
  //  BACKGROUND IMAGES — LEVEL 1 / 2 / 3
  //  Yahan pe aap har level ka base background image change kar
  //  sakte hain. File ko
  //    Game/public/assets/backgrounds/
  //  folder mein rakhein aur neeche path update karein.
  //
  //  Supported formats: .webp  .jpg  .png
  //
  //  LEVEL 1  →  key: 1  →  currently: level-1.webp
  //  LEVEL 2  →  key: 2  →  currently: level-2.webp   (clean Namek — idle state)
  //  LEVEL 3  →  key: 3  →  currently: level-3.webp
  // ============================================================
  backgrounds: {
    1: "./public/assets/backgrounds/level-1.webp",   // ← LEVEL 1 background yahan badlein
    2: "./public/assets/backgrounds/level-2.webp",   // ← LEVEL 2 idle background (tap karne pe neeche wala crater overlay aata hai)
    3: "./public/assets/backgrounds/level-3.webp",   // ← LEVEL 3 background yahan badlein
  },
  audio: {
    1: {
      aura: "./public/assets/audio/level-1-aura.mp3",
      charge: "./public/assets/audio/level-1-charge.mp3",
    },
    2: {
      aura: "./public/assets/audio/level-2-aura.mp3",
      charge: "./public/assets/audio/level-2-charge.mp3",
    },
    3: {
      aura: "./public/assets/audio/level-3-aura.mp3",
      charge: "./public/assets/audio/level-3-charge.mp3",
    },
  },
  forms: [
    {
      key: "base",
      name: "Base",
      level: 1,
      threshold: 100,
      auraColor: "#6ac9ff",
      accentColor: "#8cf0ff",
      thumbCrop: { x: 50, y: 0.1, scale: 2.08 },
      poseAdjust: {
        stand: { x: 0.05, y: 0 },
      },
    },
    { key: "kaioken", name: "Kaioken", level: 1, threshold: 200, auraColor: "#ff4f7b", accentColor: "#ff9459", thumbCrop: { x: 50, y: 5, scale: 2.08 } },
    {
      key: "false-ssj",
      name: "False SSJ",
      level: 1,
      threshold: 300,
      auraColor: "#ffd74e",
      accentColor: "#ff8d2f",
      thumbCrop: { x: 50, y: 0.1, scale: 2.08 },
      poseAdjust: {
        power: { x: 0, y: 0 },
      },
    },
    {
      key: "ssj1",
      name: "Super Saiyan 1",
      level: 1,
      threshold: 400,
      auraColor: "#fff36c",
      accentColor: "#ffbb42",
      thumbCrop: { x: 50, y: 0.1, scale: 2.08 },
      poseAdjust: {
        stand: { x: -0.35, y: 0 },
        power: { x: -0.59, y: 0 },
      },
    },
    { key: "ssj2", name: "Super Saiyan 2", level: 1, threshold: 500, auraColor: "#fff9a2", accentColor: "#e0b8ff", thumbCrop: { x: 50, y: 0.1, scale: 2.08 } },
    { key: "ssj3", name: "Super Saiyan 3", level: 2, threshold: 600, auraColor: "#ffd36a", accentColor: "#ff6f3c", thumbCrop: { x: 50, y: 0.1, scale: 2.08 } },
    { key: "ssj-god", name: "Super Saiyan God", level: 2, threshold: 650, auraColor: "#ff4d78", accentColor: "#ffb06a", thumbCrop: { x: 35, y: 5, scale: 2.6 } },
    { key: "ssj-blue", name: "Super Saiyan Blue", level: 2, threshold: 700, auraColor: "#52bcff", accentColor: "#a4f7ff", thumbCrop: { x: 50, y: 5, scale: 2.08 } },
    { key: "ssj-blue-kaioken", name: "SSJ Blue Kaioken", level: 2, threshold: 750, auraColor: "#8ee6ff", accentColor: "#ff5782", thumbCrop: { x: 50, y: 5, scale: 2.08 } },
    {
      key: "ssj4",
      name: "Super Saiyan 4",
      level: 2,
      threshold: 800,
      auraColor: "#ff3e5b",
      accentColor: "#ffdc72",
      thumbCrop: { x: 30, y: 0.2, scale: 2.08 },
      poseAdjust: {
        power: { x: -0.59, y: 0 },
      },
    },
    {
      key: "ultra-instinct",
      name: "Ultra Instinct",
      level: 3,
      threshold: 850,
      auraColor: "#eaf7ff",
      accentColor: "#7fd1ff",
      thumbCrop: { x: 50, y: 6, scale: 2.08 },
      poseAdjust: {
        power: { x: -0.08, y: 0 },
      },
    },
    { key: "super-ultra-instinct", name: "Super Ultra Instinct", level: 3, threshold: 900, auraColor: "#c4ebff", accentColor: "#ffffff", thumbCrop: { x: 50, y: 6, scale: 2.08 } },
    {
      key: "ssj5",
      name: "Super Saiyan 5",
      level: 3,
      threshold: 950,
      auraColor: "#f8f2ff",
      accentColor: "#ff7de9",
      thumbCrop: { x: 30, y: 5, scale: 2.08 },
      poseAdjust: {
        power: { x: -2.4, y: 0 },
      },
    },
    { key: "beast", name: "Super Saiyan Beast", level: 3, threshold: 1000, auraColor: "#ff6ecf", accentColor: "#7ec8ff", thumbCrop: { x: 35, y: 6, scale: 2.8 } },
    {
      key: "elite",
      name: "Super Saiyan Elite",
      level: 3,
      threshold: 0,
      auraColor: "#ffe27d",
      accentColor: "#ffffff",
      thumbCrop: { x: 30, y: 6, scale: 2.8 },
      poseAdjust: {
        stand: { x: 2.6, y: 0 },
        power: { x: 2.4, y: 0 },
      },
    },
  ],
};

const DEBUG_MODE = new URLSearchParams(window.location.search).has("debug");

for (const form of GAME_DATA.forms) {
  form.portrait = `./public/assets/portraits/${form.key}.webp`;
  form.stand = `./public/assets/forms/${form.key}-stand.webp`;
  form.power = `./public/assets/forms/${form.key}-power.webp`;
}

const elements = {
  shell: document.getElementById("gameShell"),
  arena: document.getElementById("arena"),
  topHud: document.querySelector(".top-hud"),
  bottomHud: document.querySelector(".bottom-hud"),
  background: document.getElementById("backgroundLayer"),
  formStrip: document.getElementById("formStrip"),
  levelPill: document.getElementById("levelPill"),
  formName: document.getElementById("formName"),
  statusLine: document.getElementById("statusLine"),
  spriteLayer: document.getElementById("spriteLayer"),
  characterStack: document.getElementById("characterStack"),
  energyFill: document.getElementById("energyFill"),
  energyGlow: document.getElementById("energyGlow"),
  energyState: document.getElementById("energyState"),
  tapCallout: document.getElementById("tapCallout"),
  introOverlay: document.getElementById("introOverlay"),
  unlockToast: document.getElementById("unlockToast"),
  flash: document.getElementById("screenFlash"),
  impactRing: document.getElementById("impactRing"),
  tapBloom: document.getElementById("tapBloom"),
  canvas: document.getElementById("fxCanvas"),
  rockField: document.getElementById("rockField"),
  backgroundCrater: document.getElementById("backgroundCraterLayer"),
};

const ctx = elements.canvas.getContext("2d", { alpha: true });
const state = {
  currentIndex: 0,
  highestUnlocked: 0,
  visibleLevel: 1,
  chargeAmount: 0,
  chargeAfterTap: 0,
  displayedRatio: 0,
  lastTapAt: 0,
  transforming: false,
  transformUntil: 0,
  toastTimeout: null,
  particles: [],
  arcs: [],
  waves: [],
  recentTaps: [],
  flashStrength: 0,
  shake: 0,
  bloomStrength: 0,
  lastFrame: performance.now(),
  audioReady: false,
  audioContext: null,
  audioCache: new Map(),
  currentAuraLevel: null,
  currentChargeLevel: null,
  wasCharging: false,
  transformTimerIds: [],
  bgmStarted: false,
  bgmInterval: null,
  finalLoopTarget: 0,
  rocks: [],
  spriteFloat: 0,
  spriteLift: 0,
  spriteShakeX: 0,
  spriteShakeY: 0,
  craterActive: false,
  craterTimer: 0,
  landingTime: 0,
  jumpTimer: 0,
  jumpElapsed: 0,
  offscreenCanvas: null,
  offscreenCtx: null,
  lightningVideo1: null,
  lightningVideo2: null,
  baseLightningVideo: null,
  beastLightningVideo: null,
  ssj123LightningVideo: null,
  superUltraVideo: null,
  falseSsjVideo: null,
  kaiokenVideo: null,
  activeLightningVideo: null,
  lightningActive: false,
  lightningTimer: 0,
  offscreenLightningCanvas: null,
  offscreenLightningCtx: null,
  chargeStartTime: 0,
  currentBgSrc: null,
  performanceMode: "full",
};

function detectPerformanceMode() {
  const params = new URLSearchParams(window.location.search);
  const requestedMode = params.get("performance");
  if (requestedMode === "lite" || requestedMode === "mobile-lite") {
    return "mobile-lite";
  }
  if (requestedMode === "full") {
    return "full";
  }

  const userAgent = navigator.userAgent || "";
  const touchCapable = navigator.maxTouchPoints > 0 || "ontouchstart" in window;
  const isMobileOS = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(userAgent);
  const smallViewport = Math.min(window.innerWidth, window.innerHeight) <= 900;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || isMobileOS || touchCapable || smallViewport) {
    return "mobile-lite";
  }

  return "full";
}

function isLiteMode() {
  return state.performanceMode === "mobile-lite";
}

function applyPerformanceMode() {
  state.performanceMode = detectPerformanceMode();
  elements.shell.classList.toggle("performance-lite", isLiteMode());
}


function getForm(index = state.currentIndex) {
  return GAME_DATA.forms[index];
}

function getLevelRange(level = state.visibleLevel) {
  const start = (level - 1) * 5;
  return { start, end: start + 4 };
}

function isLevelComplete(level) {
  return state.highestUnlocked >= getLevelRange(level).end;
}

function highestSwipeableLevel() {
  if (isLevelComplete(2)) {
    return 3;
  }
  if (isLevelComplete(1)) {
    return 2;
  }
  return 1;
}

function maxUnlockedLevel() {
  return getForm(state.highestUnlocked).level;
}

function currentTarget() {
  const form = getForm();
  return form.threshold || 1000;
}

function isFinalForm() {
  return state.currentIndex >= GAME_DATA.forms.length - 1;
}

// Bridge the short gap between consecutive taps without holding the pose.
const TAP_POSE_MS = 220;
const ENERGY_HOLD_MS = 5000;
const ENERGY_DRAIN_MS = 5000;

function isCharging(now = performance.now()) {
  return state.lastTapAt > 0 && now - state.lastTapAt < TAP_POSE_MS;
}

function updateIdleEnergy(now) {
  if (state.transforming || !state.chargeAmount) return;
  const elapsed = now - state.lastTapAt - ENERGY_HOLD_MS;
  if (elapsed <= 0) return;
  if (riseArmed) resetRise();
  state.chargeAmount = state.chargeAfterTap * Math.max(0, 1 - elapsed / ENERGY_DRAIN_MS);
}

function chargeRatio() {
  return Math.max(0, Math.min(1, state.chargeAmount / currentTarget()));
}

function updateTheme() {
  const form = getForm();
  const charging = isCharging();
  const poseKey = charging ? "power" : "stand";
  const poseAdjust = form.poseAdjust?.[poseKey] ?? { x: 0, y: 0 };
  elements.shell.style.setProperty("--aura-color", form.auraColor);
  elements.shell.style.setProperty("--accent-color", form.accentColor);
  elements.shell.style.setProperty("--sprite-offset-x", `${poseAdjust.x ?? 0}%`);
  elements.shell.style.setProperty("--sprite-offset-y", `${poseAdjust.y ?? 0}%`);
  const CLEAN_BG = {
    1: "./public/assets/backgrounds/level-1.webp",
    2: "./public/assets/backgrounds/level-2.webp",
    3: "./public/assets/backgrounds/level-3.webp"
  };
  const CRATER_BG = {
    1: "./public/assets/backgrounds/level-1-crater.webp",
    2: "./public/assets/backgrounds/level-2-crater.jpg",
    3: "./public/assets/backgrounds/level-3-crater.jpg"
  };

  const bgSrc = charging ? (CRATER_BG[form.level] || CLEAN_BG[form.level]) : CLEAN_BG[form.level];
  state.currentBgSrc = bgSrc;
  if (state.lastAppliedBgSrc !== bgSrc) {
    state.lastAppliedBgSrc = bgSrc;
    elements.background.src = bgSrc;
  }
  elements.levelPill.textContent = `LEVEL ${state.visibleLevel}`;
  const targetSpriteSrc = charging ? form.power : form.stand;
  state.lastAppliedSpriteSrc = targetSpriteSrc;
  elements.spriteLayer.src = targetSpriteSrc;
  syncAudio(true);
}

function visualAuraCharge(now = performance.now()) {
  if (state.transforming || isCharging(now)) {
    return Math.max(0, Math.min(1, state.displayedRatio));
  }
  return 0;
}

function createDebugPanel() {
  const panel = document.createElement("div");
  panel.className = "debug-panel";
  panel.innerHTML = `
    <button id="debug-force-next" type="button">Next Form</button>
    <button id="debug-charge-mid" type="button">Charge 40%</button>
    <button id="debug-age-tap" type="button">Age Tap</button>
    <button id="debug-base" type="button">Select Base</button>
  `;

  panel.querySelector("#debug-force-next").addEventListener("click", () => {
    state.chargeAmount = currentTarget();
    tryTransform();
  });
  panel.querySelector("#debug-charge-mid").addEventListener("click", () => {
    state.chargeAmount = currentTarget() * 0.4;
    state.lastTapAt = performance.now();
    updateStatus();
  });
  panel.querySelector("#debug-age-tap").addEventListener("click", () => {
    state.lastTapAt = performance.now() - 2500;
  });
  panel.querySelector("#debug-base").addEventListener("click", () => {
    handleManualSwitch(0);
  });

  elements.shell.append(panel);
}

function snapshotState() {
  return {
    currentIndex: state.currentIndex,
    highestUnlocked: state.highestUnlocked,
    formName: getForm().name,
    unlockedCount: state.highestUnlocked + 1,
    chargeAmount: state.chargeAmount,
    chargeRatio: chargeRatio(),
    isCharging: isCharging(),
  };
}

function getVisibleFormIndices() {
  const { start } = getLevelRange(state.visibleLevel);
  return GAME_DATA.forms.slice(start, start + 5).map((_, offset) => start + offset);
}

function renderFormStrip() {
  const visibleIndices = getVisibleFormIndices();
  
  let chips = elements.formStrip.querySelectorAll(".form-chip");
  if (chips.length !== 5) {
    elements.formStrip.innerHTML = visibleIndices.map((realIndex) => {
      const formData = GAME_DATA.forms[realIndex];
      const slotNumber = (realIndex % 5) + 1;
      return `
        <button class="form-chip${realIndex > state.highestUnlocked ? ' is-locked' : ''}" data-form-index="${realIndex}">
          <div class="chip-thumb">
            <img src="${formData.portrait}" alt="" />
            <div class="chip-lock" aria-hidden="true">🔒</div>
          </div>
          <div class="chip-number">${slotNumber}</div>
          <div class="chip-label">${formData.name}</div>
        </button>
      `;
    }).join("");
    chips = elements.formStrip.querySelectorAll(".form-chip");
  }

  visibleIndices.forEach((realIndex, idx) => {
    const chip = chips[idx];
    if (!chip) return;

    const formData = GAME_DATA.forms[realIndex];
    const unlocked = realIndex <= state.highestUnlocked;
    const active = realIndex === state.currentIndex;
    const slotNumber = (realIndex % 5) + 1;

    chip.dataset.formIndex = realIndex;
    chip.setAttribute("aria-label", formData.name);
    chip.classList.toggle("is-locked", !unlocked);
    chip.classList.toggle("is-active", active);

    const img = chip.querySelector(".chip-thumb img");
    if (img && img.getAttribute("src") !== formData.portrait) {
      img.src = formData.portrait;
    }

    const lock = chip.querySelector(".chip-lock");
    if (lock) {
      lock.style.display = unlocked ? "none" : "block";
    }

    const num = chip.querySelector(".chip-number");
    if (num && num.textContent !== `${slotNumber}`) {
      num.textContent = `${slotNumber}`;
    }

    const label = chip.querySelector(".chip-label");
    if (label && label.textContent !== formData.name) {
      label.textContent = formData.name;
    }
  });

  const leftArrow = document.getElementById("levelLeftArrow");
  if (leftArrow) {
    const showLeftArrow =
      (state.currentIndex === 5 && state.visibleLevel === 2) ||
      (state.currentIndex === 10 && state.visibleLevel === 3);
    leftArrow.classList.toggle("is-visible", showLeftArrow);
    elements.formStrip.classList.toggle("has-left-arrow", showLeftArrow);
  }

  const rightArrow = document.getElementById("levelRightArrow");
  if (rightArrow) {
    const showRightArrow =
      (state.currentIndex === 4 && state.visibleLevel === 1) ||
      (state.currentIndex === 9 && state.visibleLevel === 2);
    rightArrow.classList.toggle("is-visible", showRightArrow);
    elements.formStrip.classList.toggle("has-right-arrow", showRightArrow);
  }
}

function setCurrentForm(index, { resetCharge = true } = {}) {
  if (riseArmed) resetRise();
  state.currentIndex = Math.max(0, Math.min(index, state.highestUnlocked));
  state.visibleLevel = getForm().level;
  if (resetCharge) {
    state.chargeAmount = 0;
  }
  updateTheme();
  renderFormStrip();
}

function setVisibleLevel(level) {
  const safeLevel = Math.max(1, Math.min(highestSwipeableLevel(), level));
  if (safeLevel === state.visibleLevel) {
    return;
  }
  state.visibleLevel = safeLevel;
  renderFormStrip();
  updateTheme();
  updateStatus();
}

function setTextContent(el, text) {
  if (el && el.textContent !== text) {
    el.textContent = text;
  }
}

function updateStatus(now = performance.now()) {
  const form = getForm();
  const active = isCharging(now);

  // Always keep formName as the actual Form Name (e.g. "Base", "Super Saiyan 1")
  setTextContent(elements.formName, form.name);

  if (state.transforming) {
    setTextContent(elements.statusLine, `TRANSFORMATION SURGE`);
    setTextContent(elements.energyState, `BREAKING LIMIT`);
    setTextContent(elements.tapCallout, `TRANSFORMING TO ${GAME_DATA.forms[Math.min(state.currentIndex + 1, GAME_DATA.forms.length - 1)].name.toUpperCase()}`);
    return;
  }

  if (isFinalForm()) {
    setTextContent(elements.statusLine, `FINAL ASCENSION`);
    setTextContent(elements.energyState, active ? `MAX AURA` : `FINAL FORM`);
    setTextContent(elements.tapCallout, active ? `ULTIMATE AURA ACTIVE` : `TAP TO ASCEND ULTIMATE FORM`);
    return;
  }

  if (active) {
    setTextContent(elements.statusLine, `POWERING ${form.name.toUpperCase()}`);
    setTextContent(elements.energyState, `SURGING`);
    setTextContent(elements.tapCallout, `TAP TO POWER UP & TRANSFORM`);
    return;
  }

  setTextContent(elements.statusLine, `FORM READY`);
  setTextContent(elements.energyState, `READY`);
  setTextContent(elements.tapCallout, `TAP ANYWHERE TO POWER UP`);
}

function ensureAudioContext() {
  if (!state.audioContext) {
    state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (state.audioContext.state === "suspended") {
    state.audioContext.resume().catch(() => { });
  }
}

function getLevelAudio(level) {
  if (!state.audioCache.has(level)) {
    const channels = GAME_DATA.audio[level];
    state.audioCache.set(level, {
      aura: Object.assign(new Audio(channels.aura), { loop: true, preload: "auto", volume: 0.12 }),
      charge: Object.assign(new Audio(channels.charge), { loop: true, preload: "auto", volume: 0 }),
    });
  }
  return state.audioCache.get(level);
}

function startLoop(audio, volume) {
  audio.volume = volume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => { });
  }
}

function stopLoop(audio) {
  audio.pause();
  audio.currentTime = 0;
}

function syncAudio(force = false) {
  if (!state.audioReady) {
    return;
  }

  const level = getForm().level;
  const charging = isCharging();
  const intensity = tapIntensity();

  for (const [cachedLevel, channels] of state.audioCache.entries()) {
    if (cachedLevel !== level || force || !charging) {
      channels.aura.pause();
      channels.charge.pause();
    }
  }

  const channels = getLevelAudio(level);
  if (charging) {
    if (state.currentAuraLevel !== level || force || channels.aura.paused) {
      startLoop(channels.aura, 0.2);
      state.currentAuraLevel = level;
    } else {
      channels.aura.volume = 0.2;
    }
  } else {
    channels.aura.pause();
    state.currentAuraLevel = null;
  }

  if (charging && !state.transforming) {
    channels.charge.volume = 0.22 + intensity * 0.12;
    if (channels.charge.paused) startLoop(channels.charge, channels.charge.volume);
    state.currentChargeLevel = level;
  } else if (state.currentChargeLevel !== null) {
    const existing = getLevelAudio(state.currentChargeLevel);
    existing.charge.pause();
    existing.charge.currentTime = 0;
    state.currentChargeLevel = null;
  }
}

// All three original level recordings share the same final impact.
const transformRise = new Audio("./public/assets/audio/transform-rise.wav");
const transformBlast = new Audio("./public/assets/audio/transform-blast.wav");
for (const clip of [transformRise, transformBlast]) {
  clip.preload = "auto";
  clip.volume = 0.75;
}
let riseArmed = false;
function resetRise() {
  riseArmed = false;
  transformRise.pause();
  transformRise.currentTime = 0;
}
function startRiseNearFull() {
  if (riseArmed || isFinalForm()) return;
  const remaining = currentTarget() - state.chargeAmount;
  // Give faster tappers more lead, while staying within the final 12%.
  const lead = Math.min(currentTarget() * 0.12, Math.max(3, state.recentTaps.filter(t => performance.now() - t < 1000).length * 2.86));
  if (remaining > lead) return;
  riseArmed = true;
  transformRise.play().catch(() => {});
}
function playTransformSound(reveal) {
  let started = false;
  let revealed = false;
  function onImpact() {
    if (revealed) return;
    revealed = true;
    transformBlast.removeEventListener("playing", onImpact);
    transformBlast.removeEventListener("error", onImpact);
    reveal();
  }
  function blast() {
    if (started) return;
    started = true;
    transformRise.removeEventListener("ended", blast);
    transformRise.removeEventListener("error", blast);
    resetRise();
    transformBlast.currentTime = 0;
    transformBlast.addEventListener("playing", onImpact, {once:true});
    transformBlast.addEventListener("error", onImpact, {once:true});
    transformBlast.play().catch(onImpact);
    queueTransformStep(onImpact, 1500);
  }
  if (transformRise.paused || transformRise.ended) return blast();
  transformRise.addEventListener("ended", blast, {once:true});
  transformRise.addEventListener("error", blast, {once:true});
  queueTransformStep(blast, 3400);
}

function pulseTone({ frequency, duration, gain, type = "triangle", glideTo }) {
  if (!state.audioReady || !state.audioContext) {
    return;
  }

  const now = state.audioContext.currentTime;
  const oscillator = state.audioContext.createOscillator();
  const volume = state.audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  if (glideTo) {
    oscillator.frequency.exponentialRampToValueAtTime(glideTo, now + duration);
  }

  volume.gain.setValueAtTime(0.0001, now);
  volume.gain.exponentialRampToValueAtTime(gain, now + 0.02);
  volume.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(volume).connect(state.audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function noiseBurst({ duration = 0.18, gain = 0.03, filterType = "bandpass", frequency = 1200, q = 1.5, fadeOut = 1.8 } = {}) {
  if (!state.audioReady || !state.audioContext) {
    return;
  }

  const sampleRate = state.audioContext.sampleRate;
  const frameCount = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = state.audioContext.createBuffer(1, frameCount, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frameCount; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
  }

  const source = state.audioContext.createBufferSource();
  const filter = state.audioContext.createBiquadFilter();
  const volume = state.audioContext.createGain();
  const now = state.audioContext.currentTime;

  source.buffer = buffer;
  filter.type = filterType;
  filter.frequency.setValueAtTime(frequency, now);
  filter.Q.value = q;
  volume.gain.setValueAtTime(gain, now);
  volume.gain.exponentialRampToValueAtTime(0.0001, now + duration * fadeOut);

  source.connect(filter).connect(volume).connect(state.audioContext.destination);
  source.start(now);
  source.stop(now + duration + 0.05);
}

function playTapTone() {
  pulseTone({ frequency: 230, glideTo: 390, duration: 0.08, gain: 0.035, type: "square" });
  noiseBurst({ duration: 0.04, gain: 0.01, frequency: 1800, q: 2.6 });
}

function playUnlockTone() {
  pulseTone({ frequency: 520, glideTo: 920, duration: 0.18, gain: 0.06, type: "sawtooth" });
  setTimeout(() => pulseTone({ frequency: 760, glideTo: 1120, duration: 0.14, gain: 0.045, type: "triangle" }), 90);
}

function playLightningSound() {
  pulseTone({ frequency: 1180, glideTo: 280, duration: 0.16, gain: 0.022, type: "sawtooth" });
  noiseBurst({ duration: 0.12, gain: 0.022, frequency: 2200, q: 0.8 });
}

function playRockLiftSound() {
  pulseTone({ frequency: 96, glideTo: 132, duration: 0.28, gain: 0.028, type: "triangle" });
  noiseBurst({ duration: 0.18, gain: 0.02, frequency: 340, q: 0.7, fadeOut: 1.2 });
}

function playRockFallSound() {
  pulseTone({ frequency: 140, glideTo: 72, duration: 0.22, gain: 0.03, type: "triangle" });
  noiseBurst({ duration: 0.22, gain: 0.028, frequency: 240, q: 0.6, fadeOut: 1.4 });
}

function playEnergyExplosionSound() {
  pulseTone({ frequency: 118, glideTo: 40, duration: 0.55, gain: 0.08, type: "sawtooth" });
  pulseTone({ frequency: 640, glideTo: 180, duration: 0.4, gain: 0.03, type: "triangle" });
  noiseBurst({ duration: 0.42, gain: 0.055, frequency: 880, q: 0.9, fadeOut: 1.8 });
}

function playLevelCompleteSound() {
  pulseTone({ frequency: 490, glideTo: 740, duration: 0.2, gain: 0.04, type: "triangle" });
  setTimeout(() => pulseTone({ frequency: 660, glideTo: 990, duration: 0.22, gain: 0.05, type: "triangle" }), 120);
  setTimeout(() => pulseTone({ frequency: 880, glideTo: 1320, duration: 0.26, gain: 0.055, type: "triangle" }), 240);
}

function startBackgroundMusic() {
  if (!state.audioReady || state.bgmStarted) {
    return;
  }
  state.bgmStarted = true;

  const pattern = [110, 165, 147, 196, 165, 220, 196, 147];
  let step = 0;
  state.bgmInterval = window.setInterval(() => {
    if (document.hidden) {
      return;
    }
    const note = pattern[step % pattern.length];
    pulseTone({ frequency: note, glideTo: note * 1.01, duration: 0.28, gain: 0.012, type: "triangle" });
    pulseTone({ frequency: note * 2, glideTo: note * 2.02, duration: 0.12, gain: 0.005, type: "sine" });
    step += 1;
  }, 340);
}

function initializeAudio() {
  if (state.audioReady) {
    ensureAudioContext();
    return;
  }
  ensureAudioContext();
  state.audioReady = true;
  syncAudio(true);
  startBackgroundMusic();
}

function resizeCanvas() {
  applyPerformanceMode();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const realVh = vh * 0.01;
  document.documentElement.style.setProperty("--real-vh", `${realVh}px`);

  const shellWidth = Math.min(vw, Math.max(280, Math.min(640, vh * 0.65)));
  const hudScale = Math.max(0.55, Math.min(1.0, Math.min(shellWidth / 440, vh / 740)));

  document.documentElement.style.setProperty("--shell-width", `${shellWidth}px`);
  document.documentElement.style.setProperty("--hud-scale", `${hudScale.toFixed(3)}`);

  // Dynamically measure rendered HUD bounds to calculate exact arena space
  const topHudEl = elements.topHud || document.querySelector(".top-hud");
  const bottomHudEl = elements.bottomHud || document.querySelector(".bottom-hud");

  const topHudHeight = topHudEl ? topHudEl.getBoundingClientRect().height : 85;
  const bottomHudHeight = bottomHudEl ? bottomHudEl.getBoundingClientRect().height : 80;

  const availableArenaHeight = Math.max(140, vh - topHudHeight - bottomHudHeight);
  const baseScale = Math.max(0.72, Math.min(1.15, shellWidth / 390));
  const characterHeight = Math.max(130, Math.min(Math.floor(availableArenaHeight * 0.70), Math.floor(360 * baseScale)));
  const characterWidth = Math.max(110, Math.min(400, Math.floor(characterHeight * 0.65)));

  document.documentElement.style.setProperty("--character-width", `${characterWidth}px`);
  document.documentElement.style.setProperty("--character-height", `${characterHeight}px`);

  const maxDpr = 3;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  elements.canvas.width = Math.floor(shellWidth * dpr);
  elements.canvas.height = Math.floor(vh * dpr);
  elements.canvas.style.width = `${shellWidth}px`;
  elements.canvas.style.height = `${vh}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function tapIntensity() {
  const now = performance.now();
  state.recentTaps = state.recentTaps.filter((stamp) => now - stamp < 1000);
  return Math.min(1, state.recentTaps.length / 11);
}

// Object Pooling to eliminate Garbage Collection allocations during gameplay
const pools = {
  particles: [],
  waves: [],
};

function getParticleFromPool() {
  return pools.particles.pop() || { x: 0, y: 0, vx: 0, vy: 0, size: 0, color: "#fff", life: 0, maxLife: 0, type: "" };
}

function releaseParticleToPool(particle) {
  if (pools.particles.length < 120) {
    pools.particles.push(particle);
  }
}

function getWaveFromPool() {
  return pools.waves.pop() || { x: 0, y: 0, radius: 0, grow: 0, width: 0, color: "#fff", life: 0, maxLife: 0 };
}

function releaseWaveToPool(wave) {
  if (pools.waves.length < 30) {
    pools.waves.push(wave);
  }
}

function spawnParticles(count, options = {}) {
  if (isLiteMode()) {
    count = Math.max(4, Math.ceil(count * 0.45));
  }

  // Cap active particles for 60 FPS mobile performance
  const particleCap = isLiteMode() ? 22 : 40;
  const particleTrimTarget = isLiteMode() ? 14 : 30;
  if (state.particles.length > particleCap) {
    const trimmed = state.particles.splice(0, state.particles.length - particleTrimTarget);
    trimmed.forEach(releaseParticleToPool);
  }

  const rect = elements.characterStack.getBoundingClientRect();
  const canvasRect = elements.canvas.getBoundingClientRect();
  const rawX = options.x ?? (rect.left + rect.width / 2);
  const rawY = options.y ?? (rect.top + rect.height * 0.46);
  const baseX = rawX - canvasRect.left;
  const baseY = rawY - canvasRect.top;
  const palette = options.palette ?? [getForm().auraColor, getForm().accentColor, "#ffffff"];

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = options.speedMin + Math.random() * (options.speedMax - options.speedMin);
    const lifeVal = options.lifeMin + Math.random() * (options.lifeMax - options.lifeMin);
    const p = getParticleFromPool();
    p.x = baseX + (Math.random() - 0.5) * (options.scatterX ?? 40);
    p.y = baseY + (Math.random() - 0.5) * (options.scatterY ?? 120);
    p.vx = Math.cos(angle) * speed;
    p.vy = Math.sin(angle) * speed - (options.lift ?? 0);
    p.size = options.sizeMin + Math.random() * (options.sizeMax - options.sizeMin);
    p.color = palette[Math.floor(Math.random() * palette.length)];
    p.life = lifeVal;
    p.maxLife = lifeVal;
    p.type = "";
    state.particles.push(p);
  }
}

function spawnWave(options = {}) {
  const waveCap = isLiteMode() ? 6 : 12;
  const waveTrimTarget = isLiteMode() ? 4 : 8;
  if (state.waves.length > waveCap) {
    const trimmed = state.waves.splice(0, state.waves.length - waveTrimTarget);
    trimmed.forEach(releaseWaveToPool);
  }
  const rect = elements.characterStack.getBoundingClientRect();
  const canvasRect = elements.canvas.getBoundingClientRect();
  const rawX = options.x ?? (rect.left + rect.width / 2);
  const rawY = options.y ?? (rect.top + rect.height * 0.72);
  const lifeVal = options.life ?? 0.55;
  const w = getWaveFromPool();
  w.x = rawX - canvasRect.left;
  w.y = rawY - canvasRect.top;
  w.radius = options.radius ?? 24;
  w.grow = options.grow ?? 340;
  w.width = options.width ?? 3;
  w.color = options.color ?? getForm().accentColor;
  w.life = lifeVal;
  w.maxLife = lifeVal;
  state.waves.push(w);
}

function spawnArc(options = {}) {
  const arcCap = isLiteMode() ? 6 : 12;
  const arcTrimTarget = isLiteMode() ? 4 : 8;
  if (state.arcs.length > arcCap) {
    state.arcs.splice(0, state.arcs.length - arcTrimTarget);
  }
  const rect = elements.characterStack.getBoundingClientRect();
  const canvasRect = elements.canvas.getBoundingClientRect();
  const centerX = (rect.left + rect.width / 2) - canvasRect.left;
  const centerY = (rect.top + rect.height * 0.44) - canvasRect.top;
  const radius = options.radius ?? (70 + Math.random() * 90);
  const startAngle = options.startAngle ?? Math.random() * Math.PI * 2;
  const points = [];
  const segments = options.segments ?? 6;

  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    const angle = startAngle + progress * (options.arcSpan ?? (0.8 + Math.random() * 0.7));
    const jitter = (Math.random() - 0.5) * (options.jitter ?? 22);
    points.push({
      x: centerX + Math.cos(angle) * (radius + jitter),
      y: centerY + Math.sin(angle) * (radius * 0.92 + jitter),
    });
  }

  state.arcs.push({
    points,
    color: options.color ?? (Math.random() > 0.5 ? getForm().accentColor : "#ffffff"),
    width: options.width ?? (1.5 + Math.random() * 2.2),
    life: options.life ?? 0.16,
    maxLife: options.life ?? 0.16,
  });
}

function spawnTapBurst(x, y) {
  spawnParticles(isLiteMode() ? 8 : 14, {
    x,
    y,
    speedMin: 18,
    speedMax: 48,
    sizeMin: 2.5,
    sizeMax: 6.5,
    lifeMin: 0.24,
    lifeMax: 0.52,
    scatterX: 20,
    scatterY: 20,
    lift: 28,
  });
  spawnWave({ x, y, radius: 8, grow: 140, life: 0.24, width: 2.5 });
  
  // Electric Lightning Bolts (Bijli Effect on Tap)
  const form = getForm();
  if (!isLiteMode()) {
    spawnArc({ radius: 55 + Math.random() * 55, life: 0.18, width: 2.6, jitter: 18, arcSpan: 0.85, color: form.accentColor });
    spawnArc({ radius: 38 + Math.random() * 40, life: 0.14, width: 2.0, jitter: 14, arcSpan: 0.65, color: "#ffffff" });
  }
}

function spawnAuraEmbers() {
  const charging = isCharging();
  const form = getForm();
  const intensity = charging ? 6 : 2;

  spawnParticles(intensity, {
    speedMin: 8,
    speedMax: 28,
    sizeMin: 1.8,
    sizeMax: 5.0,
    lifeMin: 0.5,
    lifeMax: 1.1,
    scatterX: 130,
    scatterY: 250,
    lift: 28,
  });

  if (!charging) return;

  // Continuous Electric Lightning Arcs (Bijli Effect)
  if (charging || form.level >= 1) {
    const chance = charging ? 0.95 : 0.45;
    if (Math.random() < chance) {
      spawnArc({
        radius: 65 + Math.random() * 85,
        life: 0.16 + Math.random() * 0.14,
        width: 2.2 + tapIntensity() * 3.0,
        jitter: 22,
        arcSpan: 0.9,
        color: Math.random() > 0.35 ? form.accentColor : "#ffffff",
      });
      if (Math.random() < 0.25) {
        playLightningSound();
      }
    }
  }

  // Spawns tight body-hugging sparks (animating body lines)
  if (Math.random() < (charging ? 0.85 : 0.45)) {
    let sparkColor;
    const formKey = getForm().key;
    if (formKey === "false-ssj") {
      const colors = ["#ff3b30", "#8b0000", "#ff8d2f", "#222222"];
      sparkColor = colors[Math.floor(Math.random() * colors.length)];
    } else {
      sparkColor = Math.random() > 0.3 ? getForm().accentColor : "#ffffff";
    }

    spawnArc({
      radius: 35 + Math.random() * 55, // tight around Goku's torso and waist
      life: 0.12 + Math.random() * 0.10, // fast flicker
      width: 1.8 + Math.random() * 2.2,
      jitter: 14 + Math.random() * 14,
      arcSpan: 0.4 + Math.random() * 0.4,
      color: sparkColor
    });
  }
}

function spawnTransformBurst() {
  spawnParticles(80, {
    speedMin: 45,
    speedMax: 130,
    sizeMin: 3,
    sizeMax: 8,
    lifeMin: 0.45,
    lifeMax: 1.2,
    scatterX: 60,
    scatterY: 60,
    lift: 46,
  });
  spawnWave({ radius: 30, grow: 760, life: 0.9, width: 5, color: "#ffffff" });
  for (let i = 0; i < 10; i += 1) {
    spawnArc({ radius: 62 + i * 10, life: 0.2 + Math.random() * 0.16, width: 2.4 + Math.random() * 2.2, jitter: 28, arcSpan: 1.1 + Math.random() * 0.7 });
  }
}

function animateImpactRing() {
  elements.impactRing.animate(
    [
      { opacity: 0.95, visibility: "visible", transform: "translate(-50%, 50%) scale(0.3)" },
      { opacity: 0.45, visibility: "visible", transform: "translate(-50%, 50%) scale(1.1)" },
      { opacity: 0, visibility: "hidden", transform: "translate(-50%, 50%) scale(1.55)" },
    ],
    { duration: 360, easing: "ease-out" },
  );
  state.bloomStrength = Math.min(1, state.bloomStrength + 0.8);
}

function flashScreen(strength = 1) {
  state.flashStrength = Math.min(1.2, state.flashStrength + strength);
}

function shakeScreen(amount = 10) {
  state.shake = 0;
}

function showToast(message) {
  elements.unlockToast.textContent = message;
  elements.unlockToast.classList.remove("is-visible");
  void elements.unlockToast.offsetWidth;
  elements.unlockToast.classList.add("is-visible");

  if (state.toastTimeout) {
    clearTimeout(state.toastTimeout);
  }
  state.toastTimeout = setTimeout(() => {
    elements.unlockToast.classList.remove("is-visible");
  }, 1200);
}

function clearTransformTimers() {
  state.transformTimerIds.forEach((timerId) => clearTimeout(timerId));
  state.transformTimerIds = [];
}

function queueTransformStep(callback, delay) {
  const timerId = window.setTimeout(callback, delay);
  state.transformTimerIds.push(timerId);
}

function tryTransform() {
  if (state.transforming || isFinalForm()) {
    return;
  }
  const nextIndex = state.currentIndex + 1;
  if (state.chargeAmount < currentTarget() || nextIndex >= GAME_DATA.forms.length) {
    return;
  }

  const unlocking = nextIndex > state.highestUnlocked;
  const nextForm = GAME_DATA.forms[nextIndex];
  saveProgress(true, nextIndex);
  state.transforming = true;
  state.lastTapAt = performance.now();
  clearTransformTimers();

  playTransformSound(() => {
    elements.shell.classList.add("is-transforming");
    if (unlocking) {
      state.highestUnlocked = nextIndex;
    }
    setCurrentForm(nextIndex);
    flashScreen(0.3);
    spawnTransformBurst();

    if (unlocking) {
      state.visibleLevel = nextForm.level;
      showToast(`${nextForm.name} UNLOCKED`);
    } else {
      state.visibleLevel = nextForm.level;
      showToast(`${nextForm.name}`);
    }
    renderFormStrip();
    queueTransformStep(() => {
      state.transforming = false;
      state.chargeAmount = 0;
      state.lastTapAt = 0;
      elements.shell.classList.remove("is-transforming", "is-vanishing", "is-reappearing");
      updateTheme();
      updateStatus();
      clearTransformTimers();
    }, 400);
  });
}

function handleTap(clientX, clientY) {
  initializeAudio();

  if (state.transforming) {
    state.lastTapAt = performance.now();
    return;
  }

  const now = performance.now();
  updateIdleEnergy(now);

  state.lastTapAt = now;
  state.recentTaps.push(state.lastTapAt);
  state.chargeAmount += 1;
  if (isFinalForm()) {
    state.chargeAmount = Math.min(currentTarget(), state.chargeAmount);
  }

  state.chargeAfterTap = state.chargeAmount;
  const targetPowerSrc = getForm().power;
  if (state.lastAppliedSpriteSrc !== targetPowerSrc) {
    state.lastAppliedSpriteSrc = targetPowerSrc;
    elements.spriteLayer.src = targetPowerSrc;
  }
  startRiseNearFull();
  spawnTapBurst(clientX, clientY);
  playTapTone();
  tryTransform();
  if (!state.transforming) saveProgress();
  updateStatus();
  syncAudio();
}

function handleManualSwitch(index) {
  if (index > state.highestUnlocked || state.transforming) {
    shakeScreen(8);
    flashScreen(0.08);
    return;
  }

  state.chargeAmount = 0;
  state.lastTapAt = 0;
  setCurrentForm(index);
  saveProgress(true);
  updateStatus();
}

// Power-pose silhouette samples in image coordinates: height, left edge, right edge.
const auraContours = {"ssj-god":[[0.125,0.38,0.696],[0.212,0.435,0.565],[0.287,0.25,0.75],[0.369,0.217,0.761],[0.456,0.054,0.946],[0.544,0.239,0.75],[0.631,0.109,0.88],[0.725,0.065,0.935],[0.831,0.087,0.913],[0.925,0.054,0.946]],"kaioken":[[0.106,0.347,0.589],[0.194,0.316,0.663],[0.275,0.221,0.779],[0.356,0.211,0.8],[0.444,0.021,0.989],[0.531,0.189,0.821],[0.625,0.084,0.895],[0.719,0.053,0.937],[0.831,0.095,0.926],[0.919,0.032,0.968]],"ssj5":[[0.319,0.354,0.72],[0.381,0.232,0.744],[0.444,0.232,0.854],[0.5,0.207,0.878],[0.562,0.085,0.927],[0.625,0.28,0.707],[0.688,0.122,0.793],[0.756,0.134,0.866],[0.838,0.171,0.866],[0.9,0.098,0.915]],"ssj1":[[0.113,0.374,0.654],[0.194,0.43,0.598],[0.275,0.131,0.888],[0.35,0.14,0.879],[0.438,0.262,0.766],[0.525,0.29,0.72],[0.613,0.168,0.85],[0.713,0.121,0.897],[0.819,0.131,0.879],[0.906,0.112,0.897]],"elite":[[0.163,0.248,0.571],[0.244,0.219,0.667],[0.312,0.19,0.705],[0.381,0.162,0.705],[0.463,0.048,0.81],[0.544,0.257,0.905],[0.619,0.152,0.752],[0.713,0.095,0.762],[0.806,0.105,0.743],[0.887,0.086,0.762]],"ssj2":[[0.169,0.307,0.68],[0.25,0.4,0.587],[0.325,0.213,0.76],[0.4,0.187,0.773],[0.481,0.053,0.947],[0.562,0.253,0.707],[0.65,0.227,0.72],[0.744,0.187,0.773],[0.844,0.16,0.8],[0.925,0.147,0.813]],"beast":[[0.194,0.345,0.736],[0.275,0.31,0.747],[0.344,0.207,0.816],[0.412,0.149,0.874],[0.494,0.057,0.954],[0.575,0.31,0.943],[0.65,0.184,0.966],[0.744,0.092,0.92],[0.838,0.115,0.908],[0.919,0.092,0.92]],"false-ssj":[[0.1,0.352,0.593],[0.181,0.33,0.67],[0.256,0.022,0.978],[0.331,0.033,0.967],[0.419,0.165,0.835],[0.5,0.165,0.835],[0.581,0.066,0.923],[0.675,0.033,0.956],[0.781,0.132,0.857],[0.863,0.132,0.857]],"super-ultra-instinct":[[0.169,0.262,0.769],[0.25,0.369,0.662],[0.325,0.185,0.831],[0.4,0.092,0.908],[0.481,0.154,0.862],[0.562,0.262,0.754],[0.65,0.2,0.8],[0.744,0.154,0.862],[0.844,0.138,0.877],[0.925,0.092,0.908]],"ssj-blue-kaioken":[[0.106,0.343,0.637],[0.194,0.382,0.618],[0.275,0.275,0.725],[0.356,0.235,0.765],[0.444,0.059,0.941],[0.531,0.255,0.735],[0.625,0.157,0.824],[0.719,0.098,0.892],[0.831,0.098,0.892],[0.919,0.078,0.912]],"ultra-instinct":[[0.256,0.297,0.703],[0.331,0.422,0.578],[0.394,0.203,0.812],[0.463,0.172,0.844],[0.537,0.328,0.672],[0.606,0.266,0.734],[0.681,0.188,0.828],[0.762,0.125,0.906],[0.856,0.125,0.891],[0.931,0.094,0.938]],"ssj4":[[0.156,0.383,0.654],[0.231,0.355,0.664],[0.3,0.299,0.888],[0.369,0.262,0.822],[0.444,0.093,0.935],[0.519,0.262,0.794],[0.594,0.178,0.85],[0.681,0.14,0.888],[0.775,0.159,0.869],[0.85,0.15,0.879]],"ssj3":[[0.106,0.306,0.714],[0.194,0.235,0.765],[0.275,0.224,0.796],[0.356,0.122,0.878],[0.444,0.082,0.929],[0.531,0.133,0.888],[0.625,0.102,0.918],[0.719,0.082,0.918],[0.831,0.082,0.918],[0.919,0.061,0.949]],"ssj-blue":[[0.106,0.358,0.663],[0.194,0.389,0.589],[0.275,0.242,0.747],[0.356,0.063,0.937],[0.444,0.084,0.884],[0.531,0.242,0.737],[0.625,0.084,0.853],[0.719,0.053,0.905],[0.831,0.105,0.916],[0.919,0.011,0.958]],"base":[[0.168,0.348,0.536],[0.252,0.321,0.67],[0.329,0.268,0.723],[0.399,0.25,0.75],[0.483,0.089,0.911],[0.566,0.268,0.741],[0.65,0.152,0.857],[0.741,0.116,0.884],[0.846,0.116,0.884],[0.923,0.089,0.911]]};

const plumePalette = {"base": [[233, 175, 96], [250, 231, 137]], "kaioken": [[233, 68, 125], [237, 118, 165]], "false-ssj": [[213, 139, 66], [244, 194, 101]], "ssj1": [[226, 193, 55], [230, 227, 219]], "ssj2": [[155, 204, 67], [198, 250, 171]], "ssj3": [[162, 199, 37], [225, 232, 73]], "ssj-god": [[247, 171, 57], [251, 233, 64]], "ssj-blue": [[68, 200, 246], [201, 246, 255]], "ssj-blue-kaioken": [[230, 64, 122], [239, 252, 255]], "ssj4": [[216, 92, 59], [241, 168, 111]], "ultra-instinct": [[139, 155, 244], [237, 245, 255]], "super-ultra-instinct": [[121, 154, 179], [208, 237, 248]], "ssj5": [[113, 216, 250], [227, 247, 252]], "beast": [[159, 113, 250], [240, 229, 251]], "elite": [[251, 223, 114], [252, 251, 227]]};
// Distances to the opaque power-pose pixels, packed in form order.
const plumeWidth = 192, plumeHeight = 288;
const plumeCanvas = document.getElementById("plume");
const plumeContext = plumeCanvas.getContext("2d");
const plumeFrame = plumeContext.createImageData(plumeWidth, plumeHeight);
const plumeMasks = [];
const plumeAtlas = new Image();
plumeAtlas.onload = () => {
  const tile = document.createElement("canvas");
  tile.width = plumeWidth;
  tile.height = plumeHeight;
  const reader = tile.getContext("2d", {willReadFrequently:true});
  GAME_DATA.forms.forEach((form, i) => {
    reader.drawImage(plumeAtlas, i % 5 * plumeWidth, Math.floor(i / 5) * plumeHeight,
      plumeWidth, plumeHeight, 0, 0, plumeWidth, plumeHeight);
    const pixels = reader.getImageData(0, 0, plumeWidth, plumeHeight).data;
    plumeMasks[i] = Uint8Array.from({length:plumeWidth * plumeHeight}, (_, p) => pixels[p * 4]);
  });
};
plumeAtlas.src = "./public/assets/aura-distance.png";

// A continuous moving field bends the energy streams as they rise.
const plumeNoise = Float32Array.from({length:65536}, () => Math.random());
function flowNoise(x,y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let u = x-ix, v = y-iy;
  u *= u*(3-2*u);
  v *= v*(3-2*v);
  const row=(iy&255)*256, next=((iy+1)&255)*256, a=ix&255, b=(ix+1)&255;
  return (1-v)*(plumeNoise[row+a]*(1-u)+plumeNoise[row+b]*u)
       + v*(plumeNoise[next+a]*(1-u)+plumeNoise[next+b]*u);
}
let lastPlumeFrame = -Infinity;
function drawBodyAura(now) {
  const sprite=elements.spriteLayer, mask=plumeMasks[state.currentIndex];
  const active=isCharging(now) && mask && sprite.complete && sprite.naturalWidth;
  plumeCanvas.hidden=!active;
  if (!active) return;
  const form=getForm();
  const [color,light]=plumePalette[form.key];
  const box=sprite.getBoundingClientRect(), parent=elements.characterStack.getBoundingClientRect();
  const scale=Math.min(box.width/sprite.naturalWidth,box.height/sprite.naturalHeight);
  const w=sprite.naturalWidth*scale, h=sprite.naturalHeight*scale;
  const x=box.left-parent.left+(box.width-w)/2, y=box.bottom-parent.top-h;
  plumeCanvas.style.cssText=`left:${x-w*.46}px;top:${y-h*.385}px;width:${w*1.92}px;height:${h*1.44}px`;
  // A small, sliding reflection over the limbs keeps the face and costume readable.
  const mainView=elements.canvas.getBoundingClientRect();
  const t=now*.001;
  for(let i=0;i<4;i++) {
    const sweep=(t*(.78+i*.048)+i*.27)%1;
    const row=(1-sweep)*8, j=Math.floor(row);
    const a=auraContours[form.key][j], b=auraContours[form.key][j+1];
    const side=i%2+1, mix=row-j;
    const cx=x+parent.left-mainView.left+w*(a[side]+(b[side]-a[side])*mix);
    const cy=y+parent.top-mainView.top+h*(a[0]+(b[0]-a[0])*mix);
    const radius=w*.09;
    if(radius<=0) continue;
    const sheen=ctx.createRadialGradient(cx,cy,0,cx,cy,radius);
    sheen.addColorStop(0,`rgba(${light},${.22*Math.sin(sweep*Math.PI)})`);
    sheen.addColorStop(1,`rgba(${color},0)`);
    ctx.fillStyle=sheen;
    ctx.fillRect(cx-radius,cy-radius,radius*2,radius*2);
  }
  if(now-lastPlumeFrame<30) return;
  lastPlumeFrame=now;
  const pixels=plumeFrame.data;
  const isInstinct=form.key.includes("instinct");
  const strength=.91+.17*chargeRatio();
  const clock=t*(isInstinct?1.38:1.65);
  for(let py=0,p=0;py<plumeHeight;py++) {
    const up=(277-py)/200;
    const bottomFade=Math.max(0,Math.min(1,(283-py)/12));
    for(let px=0;px<plumeWidth;px++,p+=4) {
      const index=py*plumeWidth+px;
      const coarse=flowNoise(px*.045,py*.018+clock*1.65);
      const curl=flowNoise(px*.066+2.1*coarse,py*.023+clock*2.65);
      const side=(px-96)/96;
      const warp=(coarse-.5)*19+(curl-.5)*10+Math.sin(py*.033+clock*2)*3;
      const sx=Math.max(0,Math.min(191,Math.round(px-warp-side*12)));
      const lift=14+up*17+coarse*23;
      const sy=Math.min(287,Math.max(0,Math.round(py+lift)));
      const dist=Math.min(mask[index]*.25,mask[sy*plumeWidth+sx]*.25+4);
      const fine=flowNoise(px*.18+curl*4,py*.044+clock*3.5);
      const energy=1-dist/(strength*(7+coarse*19+curl*11));
      const veil=Math.max(0,Math.min(1,energy));
      const streak=Math.pow(Math.max(0,1-Math.abs(curl+fine*.3-.69)*3.6),2);
      const hot=Math.min(1,streak*(.32+.68*veil)+Math.max(0,.7-mask[index]*.06)*.4);
      const edge=Math.max(0,Math.min(1,Math.min(px,191-px,py)/8));
      const alpha=bottomFade*edge*veil*(.38+.53*streak+.10*fine);
      for(let c=0;c<3;c++) pixels[p+c]=color[c]+(light[c]-color[c])*hot;
      pixels[p+3]=255*alpha;
    }
  }
  plumeContext.putImageData(plumeFrame,0,0);
}

function renderParticles(deltaSeconds) {
  ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);

  drawBodyAura(performance.now());
  // Lightning uses the device-resolution arc paths drawn below.

  ctx.globalCompositeOperation = "screen";

  for (let index = state.waves.length - 1; index >= 0; index -= 1) {
    const wave = state.waves[index];
    wave.life -= deltaSeconds;
    if (wave.life <= 0) {
      const removed = state.waves.splice(index, 1)[0];
      if (removed) releaseWaveToPool(removed);
      continue;
    }
    wave.radius += wave.grow * deltaSeconds;
    const alpha = wave.life / wave.maxLife;
    ctx.beginPath();
    ctx.strokeStyle = `${wave.color}${Math.round(alpha * 180)
      .toString(16)
      .padStart(2, "0")}`;
    ctx.lineWidth = wave.width * alpha;
    ctx.ellipse(wave.x, wave.y, wave.radius, wave.radius * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let index = state.arcs.length - 1; index >= 0; index -= 1) {
    const arc = state.arcs[index];
    arc.life -= deltaSeconds;
    if (arc.life <= 0) {
      state.arcs.splice(index, 1);
      continue;
    }
    const alpha = arc.life / arc.maxLife;
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowColor = arc.color || "#ffffff";
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.strokeStyle = arc.color || "#ffffff";
    ctx.globalAlpha = Math.min(1, alpha * 1.6);
    ctx.lineWidth = Math.min(3, arc.width || 2.5);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    arc.points.forEach((point, pointIndex) => {
      if (pointIndex === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    ctx.restore();
  }

  const rect = elements.characterStack.getBoundingClientRect();
  const canvasRect = elements.canvas.getBoundingClientRect();
  const targetX = (rect.left + rect.width / 2) - canvasRect.left;
  const targetY = (rect.top + rect.height * 0.46) - canvasRect.top;

  for (let index = state.particles.length - 1; index >= 0; index -= 1) {
    const particle = state.particles[index];
    particle.life -= deltaSeconds;
    if (particle.life <= 0) {
      const removed = state.particles.splice(index, 1)[0];
      if (removed) releaseParticleToPool(removed);
      continue;
    }

    if (particle.type === "inflow") {
      const dx = targetX - particle.x;
      const dy = targetY - particle.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 15) {
        const removed = state.particles.splice(index, 1)[0];
        if (removed) releaseParticleToPool(removed);
        continue;
      }
      const speed = (280 + Math.random() * 120) * deltaSeconds;
      particle.x += (dx / dist) * speed;
      particle.y += (dy / dist) * speed;
    } else {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.986;
      particle.vy += 0.24;
    }

    const alpha = particle.life / particle.maxLife;
    ctx.fillStyle = `${particle.color}${Math.round(alpha * 255)
      .toString(16)
      .padStart(2, "0")}`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalCompositeOperation = "source-over";
}

function spawnInflowParticles(count) {
  const rect = elements.characterStack.getBoundingClientRect();
  const canvasRect = elements.canvas.getBoundingClientRect();
  const targetX = (rect.left + rect.width / 2) - canvasRect.left;
  const targetY = (rect.top + rect.height * 0.46) - canvasRect.top;
  const palette = [getForm().auraColor, getForm().accentColor, "#ffffff"];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 240 + Math.random() * 140;
    const x = targetX + Math.cos(angle) * dist;
    const y = targetY + Math.sin(angle) * dist;

    const p = getParticleFromPool();
    p.x = x;
    p.y = y;
    p.vx = 0;
    p.vy = 0;
    p.size = 1.5 + Math.random() * 2.5;
    p.color = palette[Math.floor(Math.random() * palette.length)];
    p.life = 0.8 + Math.random() * 0.4;
    p.maxLife = 1.2;
    p.type = "inflow";
    state.particles.push(p);
  }
}

function updateVisualState(now) {
  const activePower = isCharging(now);
  const form = getForm();
  const auraCharge = visualAuraCharge(now);
  elements.shell.classList.toggle("is-charging", activePower);
  elements.shell.classList.toggle("is-idle", !activePower && !state.transforming);

  // Guard spriteLayer.src changes so browser doesn't re-parse image texture on every frame
  const targetSpriteSrc = activePower ? form.power : form.stand;
  if (state.lastAppliedSpriteSrc !== targetSpriteSrc) {
    state.lastAppliedSpriteSrc = targetSpriteSrc;
    elements.spriteLayer.src = targetSpriteSrc;
  }

  elements.shell.style.setProperty("--charge", `${auraCharge.toFixed(3)}`);
  elements.shell.style.setProperty("--intensity", `${tapIntensity().toFixed(3)}`);
}

function animate(now) {
  const deltaSeconds = Math.min(0.04, (now - state.lastFrame) / 1000);
  state.lastFrame = now;

  updateIdleEnergy(now);

  const charging = isCharging(now);
  const ratio = chargeRatio();

  // Handle jump slam animation
  let jumpOffset = 0;
  if (state.jumpTimer > 0) {
    state.jumpElapsed += deltaSeconds;
    if (state.jumpElapsed >= state.jumpTimer) {
      // LANDED! Trigger landing slam effects
      state.jumpTimer = 0;
      state.craterActive = true;
      state.craterTimer = 2.5;
      state.landingTime = now;

      // Screen flash and heavy shake
      flashScreen(0.4);
      shakeScreen(15);

      // Low frequency sound burst for ground impact
      noiseBurst({ duration: 0.28, gain: 0.05, frequency: 110, q: 1.4 });

      // Ground shockwaves
      spawnWave({ radius: 8, grow: 460, life: 0.45, width: 5 });
      spawnWave({ radius: 24, grow: 320, life: 0.35, width: 3, color: "#ffffff" });

      // Exploding ground particles (dirt, gravel, shards)
      spawnParticles(35, {
        speedMin: 22,
        speedMax: 70,
        sizeMin: 3.5,
        sizeMax: 9,
        lifeMin: 0.45,
        lifeMax: 1.15,
        scatterX: 110,
        scatterY: 20,
        lift: 38,
        palette: ["#635144", "#4a3b30", "#8a7566", "#362a21"],
      });

      // Activate the rocks to shoot up!
      if (state.rocks && state.rocks.length > 0) {
        state.rocks.forEach((rock) => {
          rock.active = true;
          rock.opacity = 1.0;
          rock.currentY = rock.baseY;
          rock.currentRot = rock.baseRot;
          rock.velocity = -280 - Math.random() * 220;
          rock.targetRot = rock.baseRot + (Math.random() - 0.5) * 60;
        });
      }


    } else {
      const progress = state.jumpElapsed / state.jumpTimer;
      jumpOffset = -95 * Math.sin(progress * Math.PI);
    }
  }

  // Handle crater active state
  state.craterActive = charging;

  // Track when charging started (for Level 2 progressive ground crack)
  if (charging && !state.wasCharging) {
    state.chargeStartTime = now;
  } else if (!charging) {
    state.chargeStartTime = 0;
  }

  // ==============================================================
  //  CRATER / GROUND-CRACK OVERLAY — TAP pe background change
  //
  //  LEVEL 2:  click/tap karo → crater dikhta hai
  //            chod do       → wapas clean Namek
  //
  //  ✏️  Background image badlni ho to:
  //      Game/public/assets/backgrounds/  folder mein file daalo
  //      aur neeche wala LEVEL_2_CRATER_IMAGE path update karo.
  //
  //  LEVEL 1:  jump-slam ke baad crater dikhta hai  (level-1-crater.webp)
  //  LEVEL 3:  abhi koi crater overlay nahi hai.
  // ==============================================================

  // ← LEVEL 2: tap pe yahi image overlay hogi — path yahan badlein
  const form = getForm();
  const CLEAN_BG = {
    1: "./public/assets/backgrounds/level-1.webp",
    2: "./public/assets/backgrounds/level-2.webp",
    3: "./public/assets/backgrounds/level-3.webp"
  };
  const CRATER_BG = {
    1: "./public/assets/backgrounds/level-1-crater.webp",
    2: "./public/assets/backgrounds/level-2-crater.jpg",
    3: "./public/assets/backgrounds/level-3-crater.jpg"
  };

  const targetBgSrc = charging ? (CRATER_BG[form.level] || CLEAN_BG[form.level]) : CLEAN_BG[form.level];
  if (state.lastAppliedBgSrc !== targetBgSrc) {
    state.lastAppliedBgSrc = targetBgSrc;
    elements.background.src = targetBgSrc;
  }

  const emberChance = isLiteMode() ? (charging ? 0.2 : 0.06) : (charging ? 0.54 : 0.18);
  if (!charging) state.arcs.length = 0;
  if (charging && state.arcs.length === 0) spawnArc({ segments: 9, jitter: 28 });
  if (Math.random() < emberChance) {
    spawnAuraEmbers();
  }

  if (charging && Math.random() < (isLiteMode() ? 0.14 : 0.45)) {
    spawnInflowParticles(2);
  }

  if (charging && !state.wasCharging) {
    playRockLiftSound();
    noiseBurst({ duration: 0.18, gain: 0.016, frequency: 520, q: 0.8 });
  } else if (!charging && state.wasCharging && !state.transforming) {
    playRockFallSound();
    spawnParticles(24, {
      speedMin: 12,
      speedMax: 46,
      sizeMin: 2,
      sizeMax: 6,
      lifeMin: 0.24,
      lifeMax: 0.72,
      scatterX: 180,
      scatterY: 24,
      lift: 10,
      palette: ["#d8b98e", "#b18f66", "#ffffff"],
    });
  }
  state.wasCharging = charging;

  // Sprite Lift: smooth lerp to target
  const targetLift = charging ? -22 * ratio : 0;
  state.spriteLift += (targetLift - state.spriteLift) * Math.min(1, deltaSeconds * 8);
  const totalSpriteLift = state.spriteLift + jumpOffset;

  // Sprite Float: gentle hover
  const floatSpeed = charging ? 150 : 320;
  const floatAmplitude = charging ? 10 * (1 + ratio * 0.8) : 6;
  state.spriteFloat = Math.sin(now / floatSpeed) * floatAmplitude;

  // Sprite Shake (disabled per user request)
  state.spriteShakeX = 0;
  state.spriteShakeY = 0;

  // Apply custom properties to spriteLayer
  elements.spriteLayer.style.setProperty("--sprite-lift", `${totalSpriteLift}px`);
  elements.spriteLayer.style.setProperty("--sprite-float", `${state.spriteFloat}px`);
  elements.spriteLayer.style.setProperty("--sprite-shake-x", `${state.spriteShakeX}px`);
  elements.spriteLayer.style.setProperty("--sprite-shake-y", `${state.spriteShakeY}px`);


  // Animate rocks (physical launch on ground smash, then vanish)
  if (state.rocks && state.rocks.length > 0) {
    state.rocks.forEach((rock, index) => {
      if (rock.active) {
        // Move with velocity & gravity
        rock.currentY += rock.velocity * deltaSeconds;
        rock.velocity += 650 * deltaSeconds; // gravity pull
        rock.currentRot += (rock.targetRot - rock.currentRot) * Math.min(1, deltaSeconds * 6);

        // Fade out
        rock.opacity = Math.max(0, rock.opacity - deltaSeconds * 1.6);
        if (rock.opacity <= 0) {
          rock.active = false;
        }
      } else {
        const hover = -14 - index * 3 + 5 * Math.sin(now * .004 + index);
        const follow = Math.min(1, deltaSeconds * 12);
        rock.currentY += ((charging ? hover : rock.baseY) - rock.currentY) * follow;
        rock.currentRot += ((charging ? rock.baseRot + hover : rock.baseRot) - rock.currentRot) * follow;
        rock.opacity += ((charging ? .76 : 0) - rock.opacity) * follow;
      }

      rock.element.style.setProperty("--rock-y", `${rock.currentY}px`);
      rock.element.style.setProperty("--rock-r", `${rock.currentRot}deg`);
      rock.element.style.opacity = `${rock.opacity}`;
    });
  }

  const targetRatio = state.transforming ? 1 : ratio;
  state.displayedRatio = targetRatio < state.displayedRatio ? targetRatio
    : state.displayedRatio + (targetRatio - state.displayedRatio) * Math.min(1, deltaSeconds * 18);
  const percent = `${(state.displayedRatio * 100).toFixed(2)}%`;
  elements.energyFill.style.width = percent;
  elements.energyGlow.style.width = percent;

  state.flashStrength = Math.max(0, state.flashStrength - deltaSeconds * 1.8);
  const targetFlashOpacity = state.flashStrength > 0.001 ? `${state.flashStrength.toFixed(3)}` : "0";
  if (elements.flash.style.opacity !== targetFlashOpacity) {
    elements.flash.style.opacity = targetFlashOpacity;
  }
  state.bloomStrength = Math.max(0, state.bloomStrength - deltaSeconds * 2.4);
  if (elements.tapBloom) {
    elements.tapBloom.style.opacity = `${Math.min(0.9, state.bloomStrength * 0.9)}`;
    elements.tapBloom.style.transform = `translateX(-50%) scale(${0.65 + state.bloomStrength * 0.85})`;
  }

  // Camera zoom / scale (fixed 1.0 to eliminate black edge exposure on high energy)
  state.shake = 0;
  elements.shell.style.transform = "none";

  updateVisualState(now);
  updateStatus(now);
  renderParticles(deltaSeconds);
  syncAudio();
  requestAnimationFrame(animate);
}

function bindEvents() {
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", () => setTimeout(resizeCanvas, 80));

  // Prevent default browser image drag preview behavior globally
  document.addEventListener("dragstart", (event) => {
    if (event.target.tagName === "IMG") {
      event.preventDefault();
    }
  }, { passive: false });

  let blockChipClick = false;
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeLastX = 0;
  let swipeTracking = false;
  let swipeTriggered = false;

  const beginStripSwipe = (clientX, clientY) => {
    swipeStartX = clientX;
    swipeStartY = clientY;
    swipeLastX = clientX;
    swipeTracking = true;
    swipeTriggered = false;
  };

  const moveStripSwipe = (clientX, clientY) => {
    if (!swipeTracking) {
      return;
    }
    swipeLastX = clientX;
    const deltaX = clientX - swipeStartX;
    const deltaY = clientY - swipeStartY;
    if (swipeTriggered || Math.abs(deltaX) < 24 || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }
    swipeTriggered = true;
    blockChipClick = true;
    setVisibleLevel(deltaX < 0 ? state.visibleLevel + 1 : state.visibleLevel - 1);
  };

  const endStripSwipe = (clientX, clientY) => {
    if (!swipeTracking) {
      return;
    }
    const deltaX = (swipeTriggered ? swipeLastX : clientX) - swipeStartX;
    const deltaY = clientY - swipeStartY;
    if (!swipeTriggered && Math.abs(deltaX) >= 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
      blockChipClick = true;
      setVisibleLevel(deltaX < 0 ? state.visibleLevel + 1 : state.visibleLevel - 1);
    }
    swipeTracking = false;
    swipeTriggered = false;
  };

  elements.formStrip.addEventListener("click", (event) => {
    if (blockChipClick) {
      blockChipClick = false;
      return;
    }

    // Intercept clicks on the level transition arrow to switch level/character
    if (event.target.closest("#levelRightArrow")) {
      event.stopPropagation();
      event.preventDefault();
      if (state.highestUnlocked >= 5) {
        setCurrentForm(5);
      } else {
        setVisibleLevel(2);
      }
      return;
    }

    const chip = event.target.closest("[data-form-index]");
    if (!chip) {
      return;
    }
    handleManualSwitch(Number(chip.dataset.formIndex));
  });

  elements.formStrip.addEventListener("pointerdown", (event) => {
    beginStripSwipe(event.clientX, event.clientY);
  });

  elements.formStrip.addEventListener("pointermove", (event) => {
    moveStripSwipe(event.clientX, event.clientY);
  });

  elements.formStrip.addEventListener("pointerup", (event) => {
    endStripSwipe(event.clientX, event.clientY);
  });

  elements.formStrip.addEventListener("pointercancel", () => {
    swipeTracking = false;
    swipeTriggered = false;
  });

  elements.formStrip.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    beginStripSwipe(touch.clientX, touch.clientY);
  }, { passive: true });

  elements.formStrip.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    moveStripSwipe(touch.clientX, touch.clientY);
  }, { passive: true });

  elements.formStrip.addEventListener("touchend", () => {
    endStripSwipe(swipeLastX, swipeStartY);
  });

  let lastTapTime = 0;
  const handlePointerOrTouch = (event) => {
    if (event.target.closest("[data-form-index]") || event.target.closest("button") || event.target.closest(".level-left-arrow") || event.target.closest(".level-right-arrow")) {
      return;
    }

    const now = performance.now();
    if (now - lastTapTime < 40) {
      return;
    }
    lastTapTime = now;

    let clientX = 0;
    let clientY = 0;
    if (event.touches && event.touches.length > 0) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else if (event.changedTouches && event.changedTouches.length > 0) {
      clientX = event.changedTouches[0].clientX;
      clientY = event.changedTouches[0].clientY;
    } else {
      clientX = event.clientX || 0;
      clientY = event.clientY || 0;
    }

    handleTap(clientX, clientY);
  };

  elements.arena.addEventListener("pointerdown", handlePointerOrTouch);
  elements.arena.addEventListener("touchstart", handlePointerOrTouch, { passive: true });
  elements.tapCallout.addEventListener("pointerdown", handlePointerOrTouch);

  elements.arena.addEventListener("keydown", (event) => {
    if (event.repeat) {
      return;
    }
    if (event.code === "Space" || event.code === "Enter") {
      event.preventDefault();
      const rect = elements.arena.getBoundingClientRect();
      handleTap(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      for (const channels of state.audioCache.values()) {
        channels.aura.pause();
        channels.charge.pause();
      }
    } else {
      syncAudio(true);
    }
  });



  const leftArrow = document.getElementById("levelLeftArrow");
  if (leftArrow) {
    leftArrow.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.transforming) return;
      if (state.currentIndex === 5) {
        setCurrentForm(4); // Switch back to SSJ2 (last character of Level 1)
      } else if (state.currentIndex === 10) {
        setCurrentForm(9); // Switch back to Super Saiyan Elite (last character of Level 2)
      }
    });
  }

  const rightArrow = document.getElementById("levelRightArrow");
  if (rightArrow) {
    rightArrow.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.transforming) return;
      if (state.currentIndex === 4) {
        if (state.highestUnlocked >= 5) {
          setCurrentForm(5); // Switch to Level 2
        } else {
          setVisibleLevel(2);
        }
      } else if (state.currentIndex === 9) {
        if (state.highestUnlocked >= 10) {
          setCurrentForm(10); // Switch to Level 3
        } else {
          setVisibleLevel(3);
        }
      }
    });
  }
}

function initRocks() {
  const rockElements = elements.rockField.children;
  const baseLifts = [18, 28, 14, 32, 10, 28, 22];
  const baseRots = [-10, 14, -16, 4, -8, 12, -14];

  state.rocks = Array.from(rockElements).map((element, idx) => {
    element.style.opacity = "0";
    return {
      element,
      baseY: baseLifts[idx] ?? 18,
      baseRot: baseRots[idx] ?? 0,
      currentY: baseLifts[idx] ?? 18,
      currentRot: baseRots[idx] ?? 0,
      velocity: 0,
      opacity: 0,
      active: false,
    };
  });
}

function preloadAllAssets() {
  state.imageCache = {};
  const initialUrls = [
    "./public/assets/backgrounds/level-1.webp",
    "./public/assets/backgrounds/level-2.webp",
    "./public/assets/backgrounds/level-3.webp",
    "./public/assets/backgrounds/level-1-crater.webp",
    "./public/assets/backgrounds/level-2-crater.jpg",
    "./public/assets/backgrounds/level-3-crater.jpg"
  ];

  GAME_DATA.forms.forEach((form) => {
    if (form.stand) initialUrls.push(form.stand);
    if (form.power) initialUrls.push(form.power);
  });

  initialUrls.forEach((url) => {
    if (!state.imageCache[url]) {
      const img = new Image();
      img.src = url;
      state.imageCache[url] = img;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    }
  });
}

async function bootstrap() {
  cloudGame?.firstFrameReady();
  try {
    await restoreProgress();
  } catch {
    const retry = document.createElement("button");
    retry.textContent = "Couldn’t load saved progress. Tap to retry.";
    retry.style.cssText = "position:fixed;inset:40% 12% auto;z-index:99;padding:16px";
    document.body.append(retry);
    retry.onclick = () => location.reload();
    return;
  }
  window.addEventListener("pagehide", flushCloud);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void flushCloud();
  });
  applyPerformanceMode();
  preloadAllAssets();
  resizeCanvas();
  renderFormStrip();
  updateTheme();
  updateStatus();
  bindEvents();
  initRocks();

  const tutorial = elements.introOverlay;
  if (!tutorialSeen) {
    tutorial.showModal();
    tutorial.addEventListener("cancel", event => event.preventDefault());
    document.getElementById("startGame").addEventListener("click", () => {
      tutorial.close();
      tutorialSeen = true;
      saveProgress(true);
      elements.arena.focus({ preventScroll: true });
    }, { once: true });
  }

  // Fallback handlers for images to guarantee visibility
  if (elements.background) {
    elements.background.addEventListener("error", () => {
      if (!elements.background.src.endsWith("level-1.webp")) {
        elements.background.src = "./public/assets/backgrounds/level-1.webp";
      }
    });
  }
  if (elements.spriteLayer) {
    elements.spriteLayer.addEventListener("error", () => {
      if (!elements.spriteLayer.src.endsWith("base-stand.webp")) {
        elements.spriteLayer.src = "./public/assets/forms/base-stand.webp";
      }
    });
  }

  requestAnimationFrame(animate);
  cloudGame?.gameReady();
}

bootstrap();
