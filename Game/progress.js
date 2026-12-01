// YouTube owns the account boundary. Never mix a browser profile with a YouTube save.
const cloudGame = window.ytgame?.IN_PLAYABLES_ENV ? window.ytgame.game : null;
const progressKey = "ss999.progress.v1";
let pendingProgress = null;
let writingProgress = false;
let cloudTimer = 0;
let tutorialSeen = false;
let latestProgress = "";

function readProgress(raw) {
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (data.version !== 1 || !Number.isInteger(data.highest) || !Number.isInteger(data.form) ||
      data.highest < 0 || data.highest >= GAME_DATA.forms.length || data.form < 0 || data.form > data.highest ||
      !Number.isFinite(data.energy) || !Number.isFinite(data.tapTime)) throw Error("Invalid progress");
  return data;
}

async function restoreProgress() {
  let data;
  if (cloudGame) {
    data = readProgress(await cloudGame.loadData());
  } else {
    try {
      data = readProgress(localStorage.getItem(progressKey));
      tutorialSeen = localStorage.getItem("ss999.tutorial.v1") === "seen";
    } catch {}
  }
  if (!data) return;
  tutorialSeen ||= data.seen === true;
  state.highestUnlocked = data.highest;
  state.currentIndex = data.form;
  state.visibleLevel = getForm().level;
  const age = Math.max(0, Date.now() - data.tapTime);
  state.lastTapAt = performance.now() - age;
  state.chargeAfterTap = Math.max(0, Math.min(currentTarget(), data.energy));
  state.chargeAmount = state.chargeAfterTap;
  updateIdleEnergy(performance.now());
}

async function flushCloud() {
  clearTimeout(cloudTimer);
  cloudTimer = 0;
  if (writingProgress || !pendingProgress) return;
  writingProgress = true;
  const payload = pendingProgress;
  pendingProgress = null;
  try {
    await cloudGame.saveData(payload);
  } catch {
    pendingProgress ??= payload;
  } finally {
    writingProgress = false;
    if (pendingProgress) cloudTimer = setTimeout(flushCloud, 1200);
  }
}

function saveProgress(urgent = false, earnedForm = state.currentIndex) {
  const advancing = earnedForm !== state.currentIndex;
  const data = {
    version: 1, highest: Math.max(state.highestUnlocked, earnedForm), form: earnedForm,
    energy: advancing || !state.chargeAmount ? 0 : state.chargeAfterTap,
    tapTime: advancing || !state.chargeAmount ? 0 : Math.round(Date.now() - performance.now() + state.lastTapAt),
    seen: tutorialSeen
  };
  if (!cloudGame) {
    try {
      const old = readProgress(localStorage.getItem(progressKey));
      if (old && old.highest > data.highest) return;
    } catch {}
    try { localStorage.setItem(progressKey, JSON.stringify(data)); } catch {}
    return;
  }
  const serialized = JSON.stringify(data);
  if (serialized !== latestProgress) {
    latestProgress = serialized;
    pendingProgress = serialized;
  }
  if (urgent) void flushCloud();
  else if (!cloudTimer && !writingProgress && pendingProgress) cloudTimer = setTimeout(flushCloud, 1000);
}
