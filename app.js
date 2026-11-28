"use strict";

const topicShapes = ["capsule", "leaf", "wave", "rounded", "flower", "arch", "diamond", "octagon"];
const firstTopics = ["hope", "joy", "calm", "lonely", "provision", "patience", "gratitude", "forgiveness", "reward"];

const feelingGroups = TOPIC_GROUPS.map(group => ({
  ...group,
  topics: group.topics.map(topic => {
    const [thematic, contextual] = QURAN_INDEX.crosswalk[topic.id];
    const featuredRefs = new Set(topic.verses);
    const thematicRefs = new Set(thematic);
    return {
      ...topic,
      featuredRefs,
      thematicRefs,
      verses: [...new Set([...topic.verses, ...thematic, ...contextual])],
    };
  }),
}));
const themeGroups = QURAN_INDEX.groups.map(([id, label, topics]) => ({
  id,
  label,
  topics: topics.map(([id, label, verses]) => ({ id, label, verses })),
}));
const allTopicGroups = [...feelingGroups, ...themeGroups];
const topicsById = new Map(allTopicGroups.flatMap(group => group.topics.map(topic => [topic.id, topic])));
const feelingTopics = feelingGroups.flatMap(group => group.topics);
const floatingTopics = [
  ...firstTopics.map(id => topicsById.get(id)),
  ...feelingTopics.filter(topic => !firstTopics.includes(topic.id)),
];

const surahs = {
  1: "আল-ফাতিহা",
  2: "আল-বাকারা",
  3: "আলে ইমরান",
  4: "আন-নিসা",
  5: "আল-মায়িদা",
  6: "আল-আনআম",
  7: "আল-আ’রাফ",
  8: "আল-আনফাল",
  9: "আত-তওবা",
  10: "ইউনুস",
  11: "হূদ",
  12: "ইউসুফ",
  13: "আর-রা’দ",
  14: "ইবরাহিম",
  15: "আল-হিজর",
  16: "আন-নাহল",
  17: "আল-ইসরা",
  18: "আল-কাহফ",
  19: "মারইয়াম",
  20: "ত্বা-হা",
  21: "আল-আম্বিয়া",
  22: "আল-হজ",
  23: "আল-মুমিনূন",
  24: "আন-নূর",
  25: "আল-ফুরকান",
  26: "আশ-শু’আরা",
  27: "আন-নামল",
  28: "আল-কাসাস",
  29: "আল-আনকাবূত",
  30: "আর-রূম",
  31: "লুকমান",
  32: "আস-সাজদা",
  33: "আল-আহযাব",
  34: "সাবা",
  35: "ফাতির",
  36: "ইয়া-সীন",
  37: "আস-সাফফাত",
  38: "সাদ",
  39: "আয-যুমার",
  40: "গাফির",
  41: "ফুসসিলাত",
  42: "আশ-শূরা",
  43: "আয-যুখরুফ",
  44: "আদ-দুখান",
  45: "আল-জাসিয়া",
  46: "আল-আহকাফ",
  47: "মুহাম্মদ",
  48: "আল-ফাতহ",
  49: "আল-হুজুরাত",
  50: "কাফ",
  51: "আয-যারিয়াত",
  52: "আত-তূর",
  53: "আন-নাজম",
  54: "আল-কামার",
  55: "আর-রহমান",
  56: "আল-ওয়াকিয়া",
  57: "আল-হাদীদ",
  58: "আল-মুজাদালা",
  59: "আল-হাশর",
  60: "আল-মুমতাহিনা",
  61: "আস-সাফ",
  62: "আল-জুমু’আ",
  63: "আল-মুনাফিকূন",
  64: "আত-তাগাবুন",
  65: "আত-তালাক",
  66: "আত-তাহরীম",
  67: "আল-মুলক",
  68: "আল-কলম",
  69: "আল-হাক্কাহ",
  70: "আল-মা’আরিজ",
  71: "নূহ",
  72: "আল-জিন",
  73: "আল-মুযযাম্মিল",
  74: "আল-মুদ্দাসসির",
  75: "আল-কিয়ামাহ",
  76: "আল-ইনসান",
  77: "আল-মুরসালাত",
  78: "আন-নাবা",
  79: "আন-নাযিআত",
  80: "আবাসা",
  81: "আত-তাকওয়ীর",
  82: "আল-ইনফিতার",
  83: "আল-মুতাফফিফীন",
  84: "আল-ইনশিকাক",
  85: "আল-বুরূজ",
  86: "আত-তারিক",
  87: "আল-আ’লা",
  88: "আল-গাশিয়াহ",
  89: "আল-ফাজর",
  90: "আল-বালাদ",
  91: "আশ-শামস",
  92: "আল-লাইল",
  93: "আদ-দুহা",
  94: "আশ-শারহ",
  95: "আত-তীন",
  96: "আল-আলাক",
  97: "আল-কদর",
  98: "আল-বাইয়িনাহ",
  99: "আয-যালযালাহ",
  100: "আল-আদিয়াত",
  101: "আল-কারিয়াহ",
  102: "আত-তাকাসুর",
  103: "আল-আসর",
  104: "আল-হুমাযাহ",
  105: "আল-ফীল",
  106: "কুরাইশ",
  107: "আল-মাউন",
  108: "আল-কাউসার",
  109: "আল-কাফিরূন",
  110: "আন-নাসর",
  111: "আল-মাসাদ",
  112: "আল-ইখলাস",
  113: "আল-ফালাক",
  114: "আন-নাস",
};

const numberFormats = { bn: new Intl.NumberFormat("bn-BD"), en: new Intl.NumberFormat("en") };
const number = value => numberFormats[interfaceLanguage].format(value);
const themeSwitch = document.getElementById("theme-switch");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  themeSwitch.setAttribute("aria-checked", String(dark));
  setIcon(themeSwitch, dark ? "sun" : "moon");
  themeSwitch.title = dark ? uiText("লাইট মোড চালু করুন", "Switch to light mode")
    : uiText("ডার্ক মোড চালু করুন", "Switch to dark mode");
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
}

applyTheme(document.documentElement.dataset.theme);
themeSwitch.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("imaniyat-theme", theme);
  } catch {}
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mobileRows = matchMedia("(max-width: 720px)");
const landing = document.getElementById("landing");
const scene = landing.querySelector(".scene");
const topicField = document.getElementById("topic-field");
const topicButtonTemplate = document.getElementById("topic-button-template");
const homeLink = document.getElementById("home-link");
const landingSearchForm = document.getElementById("landing-search-form");
const landingSearch = document.getElementById("landing-search");
const landingTitle = document.getElementById("landing-title");
const allTopicsLink = document.getElementById("all-topics-link");
const catalog = document.getElementById("catalog");
const catalogBack = document.getElementById("catalog-back");
const catalogTitle = document.getElementById("catalog-title");
const catalogCount = document.getElementById("catalog-count");
const catalogGroups = document.getElementById("catalog-groups");
const catalogEmpty = document.getElementById("catalog-empty");
const topicSearch = document.getElementById("topic-search");
const topicGroup = document.getElementById("topic-group");
const clearSearch = document.getElementById("clear-search");
const reader = document.getElementById("reader");
const readerTitle = document.getElementById("reader-title");
const readerCount = document.getElementById("reader-count");
const backButton = document.getElementById("back-button");
const card = document.getElementById("verse-card");
const reference = document.getElementById("verse-reference");
const position = document.getElementById("verse-position");
const arabic = document.getElementById("verse-arabic");
const meaning = document.getElementById("verse-meaning");
const context = document.getElementById("verse-context");
const source = document.getElementById("verse-source");
const verseSources = document.getElementById("verse-sources");
const sourceInfo = document.getElementById("source-info");
const sourceLinks = document.getElementById("verse-source-links");
const previous = document.getElementById("previous-verse");
const next = document.getElementById("next-verse");
const verseMatch = document.getElementById("verse-match");
const verseContent = document.getElementById("verse-content");
const verseLoading = document.getElementById("verse-loading");
const verseLoadMessage = document.getElementById("verse-load-message");
const verseRetry = document.getElementById("verse-retry");
const translationNotes = document.getElementById("translation-notes");
const translationNoteText = document.getElementById("translation-note-text");
const announcement = document.getElementById("verse-announcement");
const recitation = document.getElementById("recitation");
const listen = document.getElementById("listen-button");
const listenLabel = document.getElementById("listen-label");
const audioTrack = document.getElementById("audio-track");
const audioProgress = document.getElementById("audio-progress");
const audioError = document.getElementById("audio-error");
const reciter = document.getElementById("reciter");
const autoAdvance = document.getElementById("auto-advance");
const verseCountdown = document.getElementById("verse-countdown");
const verseCountdownLabel = document.getElementById("verse-countdown-label");
const verseCountdownTime = document.getElementById("verse-countdown-time");
const verseProgress = document.getElementById("verse-progress");
try {
  const savedReciter = localStorage.getItem("imaniyat-reciter");
  if (Array.from(reciter.options).some(option => option.value === savedReciter)) reciter.value = savedReciter;
  autoAdvance.checked = localStorage.getItem("imaniyat-auto-advance") !== "off";
} catch {}

let activeTopic = null;
let currentRoute = null;
let lastCatalogLink = null;
let catalogReturnTarget = landingTitle;
let verseIndex = 0;
let verseRequest = 0;
const chapterRequests = new Map();
let selectionTimer = null;
let streamFrame = null;
let lastFrameTime = 0;
let scrollRemainder = 0;
let scriptedScrollTop = 0;
let manualUntil = 0;
let activePointer = null;
let hoveredTopic = null;
let suppressTopicClick = false;
let audioUrl = "";
let audioRequest = 0;
let listenMode = "idle";
let continuingRecitation = false;
let readingTimer = null;
let readingClock = null;
let readingStartedAt = 0;
let readingTimeLeft = null;
let readingDuration = 0;

function setIcon(element, name) {
  element.querySelector("use").setAttribute("href", "#i-" + name);
}

function showVerseSources(open) {
  sourceLinks.hidden = !open;
  sourceInfo.setAttribute("aria-expanded", String(open));
  scheduleReadingAdvance();
}

verseSources.addEventListener("pointerenter", event => {
  if (event.pointerType === "mouse") showVerseSources(true);
});
verseSources.addEventListener("pointerleave", event => {
  if (event.pointerType === "mouse" && !sourceLinks.contains(document.activeElement)) showVerseSources(false);
});
sourceInfo.addEventListener("click", event => {
  showVerseSources(event.pointerType === "mouse" || sourceLinks.hidden);
});
verseSources.addEventListener("keydown", event => {
  if (event.key !== "Escape" || sourceLinks.hidden) return;
  showVerseSources(false);
  sourceInfo.focus({ preventScroll: true });
});
verseSources.addEventListener("focusout", event => {
  if (!verseSources.contains(event.relatedTarget) && !verseSources.matches(":hover")) showVerseSources(false);
});
document.addEventListener("pointerdown", event => {
  if (!sourceLinks.hidden && !verseSources.contains(event.target)) showVerseSources(false);
});

function clearPendingSelection() {
  clearTimeout(selectionTimer);
  selectionTimer = null;
  scene.removeAttribute("data-selected");
  topicField.querySelector("[data-selected]")?.removeAttribute("data-selected");
}

const visibleTopics = new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) {
    target.tabIndex = intersectionRatio >= .85 ? 0 : -1;
  }
}, { root: topicField, threshold: .85 });

function setTopicScroll(top) {
  topicField.scrollTop = top;
  scriptedScrollTop = topicField.scrollTop;
}

function keepStreamLooping() {
  const cycleHeight = topicField.firstElementChild.offsetHeight;
  const top = topicField.scrollTop;
  if (!cycleHeight) return;
  if (top < cycleHeight / 2) setTopicScroll(top + cycleHeight);
  else if (top >= cycleHeight * 2) setTopicScroll(top - cycleHeight);
}

function renderTopicRows() {
  visibleTopics.disconnect();
  const columns = mobileRows.matches ? 2 : 3;
  const cycle = document.createElement("div");
  cycle.className = "topic-cycle";
  for (let index = 0; index < floatingTopics.length; index += columns) {
    const row = document.createElement("div");
    row.className = "topic-row";
    floatingTopics.slice(index, index + columns).forEach((topic, column) => {
      const button = topicButtonTemplate.content.firstElementChild.cloneNode(true);
      button.tabIndex = -1;
      button.dataset.topic = topic.id;
      button.dataset.shape = topicShapes[(index + column) % topicShapes.length];
      button.firstElementChild.textContent = topicLabel(topic);
      row.append(button);
    });
    cycle.append(row);
  }
  topicField.replaceChildren(cycle.cloneNode(true), cycle, cycle.cloneNode(true));
  topicField.querySelectorAll(".topic-button").forEach(button => visibleTopics.observe(button));
  setTopicScroll(cycle.offsetHeight);
}

function scrollTopicsAutomatically(now) {
  const elapsed = lastFrameTime ? Math.min(now - lastFrameTime, 48) : 0;
  lastFrameTime = now;
  if (!activePointer && !hoveredTopic?.isConnected && now >= manualUntil && selectionTimer === null
      && !topicField.matches(":focus-visible") && !topicField.querySelector(".topic-button:focus-visible")) {
    scrollRemainder += elapsed * .024;
    const distance = Math.floor(scrollRemainder);
    if (distance) {
      scrollRemainder -= distance;
      setTopicScroll(topicField.scrollTop + distance);
      keepStreamLooping();
    }
  }
  streamFrame = requestAnimationFrame(scrollTopicsAutomatically);
}

function syncTopicMotion() {
  if (landing.hidden || backgroundDialog.open || reducedMotion.matches) {
    cancelAnimationFrame(streamFrame);
    streamFrame = null;
    lastFrameTime = 0;
    if (landing.hidden) hoveredTopic = null;
  } else if (streamFrame === null) {
    streamFrame = requestAnimationFrame(scrollTopicsAutomatically);
  }
}

function pauseForManualScroll() {
  manualUntil = performance.now() + 1400;
}

topicField.addEventListener("scroll", () => {
  if (topicField.scrollTop !== scriptedScrollTop) pauseForManualScroll();
  keepStreamLooping();
}, { passive: true });
topicField.addEventListener("wheel", pauseForManualScroll, { passive: true });

function updateTopicHover(event) {
  if (event.pointerType !== "mouse") return;
  const target = event.type === "pointerout" ? event.relatedTarget : event.target;
  hoveredTopic = target instanceof Element && topicField.contains(target)
    ? target.closest(".topic-button") : null;
}

topicField.addEventListener("pointerover", updateTopicHover);
topicField.addEventListener("pointerout", updateTopicHover);

topicField.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  if (event.pointerType !== "mouse") hoveredTopic = null;
  suppressTopicClick = false;
  activePointer = { id: event.pointerId, y: event.clientY, top: topicField.scrollTop, mouse: event.pointerType === "mouse" };
  pauseForManualScroll();
});
window.addEventListener("pointermove", event => {
  if (activePointer?.id !== event.pointerId || !activePointer.mouse) return;
  const distance = activePointer.y - event.clientY;
  if (!suppressTopicClick && Math.abs(distance) < 5) return;
  suppressTopicClick = true;
  setTopicScroll(activePointer.top + distance);
});
for (const eventName of ["pointerup", "pointercancel"]) {
  window.addEventListener(eventName, event => {
    if (activePointer?.id !== event.pointerId) return;
    activePointer = null;
    pauseForManualScroll();
  });
}

topicField.addEventListener("click", event => {
  const button = event.target.closest(".topic-button");
  if (!button || (suppressTopicClick && event.detail !== 0) || selectionTimer !== null) return;
  const topicId = button.dataset.topic;
  scene.setAttribute("data-selected", "");
  button.setAttribute("data-selected", "");
  if (reducedMotion.matches) navigate(topicId);
  else selectionTimer = setTimeout(() => navigate(topicId), 180);
});

reducedMotion.addEventListener("change", syncTopicMotion);
backgroundPicker.addEventListener("click", syncTopicMotion);
backgroundDialog.addEventListener("close", syncTopicMotion);
mobileRows.addEventListener("change", renderTopicRows);
renderTopicRows();

function setListenMode(mode) {
  listenMode = mode;
  const labels = {
    idle: uiText("তিলাওয়াত শুনুন", "Listen to recitation"),
    loading: uiText("লোড হচ্ছে…", "Loading…"),
    playing: uiText("বিরতি দিন", "Pause"),
  };
  listenLabel.textContent = labels[mode];
  setIcon(listen, mode === "playing" || mode === "loading" ? "pause" : "play");
  updateVerseCountdown();
}

function resetAudio() {
  audioRequest++;
  continuingRecitation = false;
  recitation.pause();
  if (recitation.hasAttribute("src")) {
    recitation.removeAttribute("src");
    recitation.load();
  }
  audioUrl = "";
  audioTrack.hidden = true;
  audioProgress.style.transform = "scaleX(0)";
  audioError.hidden = true;
  setListenMode("idle");
}

function showAudioError() {
  if (!audioUrl) return;
  continuingRecitation = false;
  setListenMode("idle");
  updateAudioErrorText();
  audioError.hidden = false;
  scheduleReadingAdvance();
}

function updateAudioErrorText() {
  audioError.textContent = uiText("তিলাওয়াত চালু করা যায়নি। আবার চেষ্টা করুন বা আয়াতের উৎস খুলুন।",
    "Could not play the recitation. Try again or open the verse source.");
}

async function playCurrentRecitation() {
  if (!audioUrl) return;
  continuingRecitation = true;
  audioError.hidden = true;
  if (recitation.getAttribute("src") !== audioUrl || recitation.error) {
    recitation.src = audioUrl;
  }
  const request = ++audioRequest;
  setListenMode("loading");
  scheduleReadingAdvance();
  try {
    await recitation.play();
    if (request === audioRequest) {
      audioTrack.hidden = false;
      setListenMode("playing");
    }
  } catch {
    if (request === audioRequest) showAudioError();
  }
}

listen.addEventListener("click", () => {
  if (!audioUrl) return;
  if (listenMode === "loading" || !recitation.paused) {
    audioRequest++;
    continuingRecitation = false;
    recitation.pause();
    setListenMode("idle");
    scheduleReadingAdvance();
  } else {
    playCurrentRecitation();
  }
});

recitation.addEventListener("ended", () => {
  audioProgress.style.transform = "scaleX(0)";
  setListenMode("idle");
  if (activeTopic && autoAdvance.checked && !next.disabled) {
    readingTimeLeft = 0;
    scheduleReadingAdvance();
  } else {
    continuingRecitation = false;
  }
});
recitation.addEventListener("pause", () => {
  if (recitation.ended || !recitation.paused || listenMode !== "playing") return;
  continuingRecitation = false;
  setListenMode("idle");
  scheduleReadingAdvance();
});
recitation.addEventListener("error", () => {
  if (recitation.error && recitation.getAttribute("src") === audioUrl) showAudioError();
});
recitation.addEventListener("timeupdate", () => {
  const progress = recitation.duration > 0 ? recitation.currentTime / recitation.duration : 0;
  audioProgress.style.transform = `scaleX(${progress})`;
  if (listenMode === "playing") updateVerseCountdown();
});
recitation.addEventListener("durationchange", updateVerseCountdown);

function stopReadingTimer() {
  if (readingTimer === null) return;
  clearTimeout(readingTimer);
  clearInterval(readingClock);
  readingTimer = null;
  readingClock = null;
  readingTimeLeft = Math.max(0, readingTimeLeft - (performance.now() - readingStartedAt));
}

function canAdvanceReading() {
  return activeTopic && !next.disabled && autoAdvance.checked && !document.hidden
    && sourceLinks.hidden && !translationNotes.open
    && listenMode === "idle";
}

function scheduleReadingAdvance() {
  stopReadingTimer();
  if (readingTimeLeft !== null && canAdvanceReading()) {
    readingStartedAt = performance.now();
    readingTimer = setTimeout(() => {
      stopReadingTimer();
      readingTimeLeft = 0;
      if (canAdvanceReading()) selectVerse(verseIndex + 1);
      else updateVerseCountdown();
    }, readingTimeLeft);
    readingClock = setInterval(updateVerseCountdown, 200);
  }
  updateVerseCountdown();
}

function updateVerseCountdown() {
  verseCountdown.hidden = !activeTopic || !autoAdvance.checked || next.disabled || readingTimeLeft === null;
  verseProgress.hidden = verseCountdown.hidden;
  if (verseCountdown.hidden) return;

  let label = uiText("পরের আয়াত", "Next verse in");
  let secondsLeft = null;
  let totalSeconds = 0;
  if (listenMode === "idle") {
    const elapsed = readingTimer === null ? 0 : performance.now() - readingStartedAt;
    secondsLeft = (readingTimeLeft - elapsed) / 1000;
    totalSeconds = readingDuration / 1000;
    if (readingTimer === null) label = uiText("সময় গণনা থেমে আছে", "Countdown paused");
  } else if (listenMode === "playing" && Number.isFinite(recitation.duration)) {
    secondsLeft = recitation.duration - recitation.currentTime;
    totalSeconds = recitation.duration;
  } else {
    label = uiText("তিলাওয়াত শেষে পরের আয়াত", "Next verse after recitation");
  }
  verseProgress.value = totalSeconds > 0 ? Math.min(1, Math.max(0, 1 - secondsLeft / totalSeconds)) : 0;
  card.style.setProperty("--verse-progress-percent", `${verseProgress.value * 100}%`);
  if (verseCountdownLabel.textContent !== label) verseCountdownLabel.textContent = label;
  verseCountdownTime.hidden = secondsLeft === null;
  if (secondsLeft !== null) {
    const seconds = Math.max(0, Math.ceil(secondsLeft));
    const remainder = seconds % 60;
    const time = `${number(Math.floor(seconds / 60))}:${remainder < 10 ? number(0) : ""}${number(remainder)}`;
    if (verseCountdownTime.textContent !== time) verseCountdownTime.textContent = time;
  }
}

function estimateReadingTime(arabicText, bengaliText) {
  const wordCount = text => text.match(/\p{L}[\p{L}\p{M}]*/gu)?.length ?? 0;
  return Math.max(12, 4 + wordCount(arabicText) / 2.2 + wordCount(bengaliText) / 2.5) * 1000;
}

function recitationUrl(key) {
  const [surah, ayah] = key.split(":");
  return `https://everyayah.com/data/${reciter.value}/${surah.padStart(3, "0")}${ayah.padStart(3, "0")}.mp3`;
}

reciter.addEventListener("change", () => {
  try {
    localStorage.setItem("imaniyat-reciter", reciter.value);
  } catch {}
  if (!activeTopic || !audioUrl) return;
  const wasPlaying = continuingRecitation && !recitation.ended;
  resetAudio();
  audioUrl = recitationUrl(activeTopic.verses[verseIndex]);
  if (wasPlaying) playCurrentRecitation();
  else scheduleReadingAdvance();
});
autoAdvance.addEventListener("change", () => {
  try {
    localStorage.setItem("imaniyat-auto-advance", autoAdvance.checked ? "on" : "off");
  } catch {}
  scheduleReadingAdvance();
});
document.addEventListener("visibilitychange", scheduleReadingAdvance);
translationNotes.addEventListener("toggle", scheduleReadingAdvance);

function loadChapter(surah) {
  if (QURAN_CHAPTERS[surah]) return Promise.resolve(QURAN_CHAPTERS[surah]);
  if (chapterRequests.has(surah)) return chapterRequests.get(surah);

  const request = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `data/quran/${surah.padStart(3, "0")}.js`;
    script.onload = () => {
      script.remove();
      if (QURAN_CHAPTERS[surah]) resolve(QURAN_CHAPTERS[surah]);
      else reject(new Error("Chapter data is unavailable"));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Chapter could not be loaded"));
    };
    document.head.append(script);
  }).finally(() => chapterRequests.delete(surah));
  chapterRequests.set(surah, request);
  return request;
}

function updateVerseLabels(announce = false) {
  const topic = activeTopic;
  const key = topic.verses[verseIndex];
  const [surah, ayah] = key.split(":");
  const total = topic.verses.length;

  reference.textContent = uiText(`সূরা ${surahs[surah]} · ${number(surah)}:${number(ayah)}`,
    `Surah ${number(surah)}:${number(ayah)}`);
  position.textContent = uiText(`আয়াত ${number(verseIndex + 1)} / ${number(total)}`,
    `${number(verseIndex + 1)} of ${number(total)}`);
  if (topic.featuredRefs?.has(key)) verseMatch.textContent = uiText("বাছাই করা আয়াত", "Featured verse");
  else if (!topic.featuredRefs || topic.thematicRefs.has(key)) verseMatch.textContent = uiText("বিষয়সূচির মিল", "Topic match");
  else verseMatch.textContent = uiText("ধারাবাহিক প্রসঙ্গ", "Related context");
  source.href = `https://quran.com/${uiText("bn/", "")}${key}`;
  previous.disabled = verseIndex === 0;
  next.disabled = verseIndex === total - 1;
  announcement.textContent = announce
    ? `${position.textContent}${uiText("।", ".")} ${reference.textContent}` : "";
}

function updateVerseLoadText() {
  verseLoadMessage.textContent = verseRetry.hidden
    ? uiText("আয়াত লোড হচ্ছে…", "Loading verse…")
    : uiText("আয়াত লোড করা যায়নি।", "Could not load this verse.");
}

async function renderVerse({ announce = false, playAudio = false } = {}) {
  const request = ++verseRequest;
  stopReadingTimer();
  readingTimeLeft = null;
  resetAudio();
  showVerseSources(false);
  const topic = activeTopic;
  const key = topic.verses[verseIndex];
  const [surah, ayah] = key.split(":");
  updateVerseLabels(announce);
  card.removeAttribute("data-turn");
  verseRetry.hidden = true;

  let chapter = QURAN_CHAPTERS[surah];
  if (!chapter) {
    verseContent.hidden = true;
    verseLoading.hidden = false;
    updateVerseLoadText();
    listen.disabled = true;
    try {
      chapter = await loadChapter(surah);
    } catch {
      if (request !== verseRequest || activeTopic !== topic) return;
      verseRetry.hidden = false;
      updateVerseLoadText();
      return;
    }
  }
  if (request !== verseRequest || activeTopic !== topic) return;
  const [arabicText, meaningText, notes] = chapter[Number(ayah) - 1];
  arabic.textContent = arabicText;
  arabic.toggleAttribute("data-long", arabicText.length > 76);
  meaning.textContent = meaningText;
  meaning.toggleAttribute("data-long", meaningText.length > 240);
  translationNotes.open = false;
  translationNotes.hidden = !notes;
  translationNoteText.textContent = notes;
  context.textContent = VERSE_CONTEXT[key] ?? "";
  context.hidden = !VERSE_CONTEXT[key];
  verseLoading.hidden = true;
  verseContent.hidden = false;
  audioUrl = recitationUrl(key);
  listen.disabled = false;
  readingDuration = estimateReadingTime(arabicText, meaningText);
  readingTimeLeft = readingDuration;
  if (playAudio) playCurrentRecitation();
  else scheduleReadingAdvance();
  if (announce && !reducedMotion.matches) card.setAttribute("data-turn", "");
}

function selectVerse(index) {
  if (!activeTopic || !Number.isInteger(index) || index < 0 || index >= activeTopic.verses.length) return;
  const focusedControl = document.activeElement;
  verseIndex = index;
  renderVerse({ announce: true, playAudio: continuingRecitation });
  if (focusedControl === next && next.disabled) previous.focus({ preventScroll: true });
  if (focusedControl === previous && previous.disabled) next.focus({ preventScroll: true });
  const cardStart = verseCountdown.hidden ? card : verseCountdown;
  if (cardStart.getBoundingClientRect().top < 12) cardStart.scrollIntoView({ block: "start" });
}

previous.addEventListener("click", () => selectVerse(verseIndex - 1));
next.addEventListener("click", () => selectVerse(verseIndex + 1));
verseRetry.addEventListener("click", () => renderVerse());

function normalizeSearch(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[\u200c\u200d]/gu, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

const searchFillers = new Set(["আমি", "আমার", "আমাকে", "আমাদের", "আছে", "খুব", "অনেক", "করি", "করতে", "চাই", "কী", "কি", "কেন", "হচ্ছে", "লাগছে", "নিয়ে", "জন্য", "না", "এখন", "করব", "পাচ্ছি", "পাচ্ছে", "পাইনি", "পারছি", "হয়েছে", "গেছি", "নেই", "অনুভব", "করছি", "ফিল"].map(normalizeSearch));
for (const word of ["i", "am", "feel", "feeling", "my", "me", "very", "about"]) searchFillers.add(word);
const englishSearchAliases = { hope: "hopelessness despair depression", calm: "anxiety stress worry", lonely: "loneliness isolation" };

function followRoute(event, route, link) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link) lastCatalogLink = link;
  navigate(route);
}

const catalogSections = allTopicGroups.map(group => {
  const option = new Option(topicLabel(group), group.id);
  topicGroup.add(option);
  const section = document.createElement("section");
  section.className = "catalog-group";
  const heading = document.createElement("h2");
  heading.textContent = topicLabel(group);
  const list = document.createElement("ul");
  list.className = "catalog-list";

  const entries = group.topics.map(topic => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "catalog-topic";
    link.href = "#" + topic.id;
    link.innerHTML = '<span></span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg>';
    link.firstElementChild.textContent = topicLabel(topic);
    link.addEventListener("click", event => followRoute(event, topic.id, link));
    item.append(link);
    list.append(item);
    const searchable = normalizeSearch([topic.label, topic.keywords, group.label,
      englishTopicLabel(topic), englishTopicLabel(group), englishSearchAliases[topic.id]].join(" "));
    const keywords = normalizeSearch([topic.label, topic.keywords].join(" ")).split(" ");
    return { item, topic, link, searchable, keywords };
  });

  section.append(heading, list);
  catalogGroups.append(section);
  return { group, option, section, heading, entries };
});

let allowVoiceSuggestions = false;

function voiceMatchScore(terms, keywords) {
  return terms.reduce((score, term) => {
    if (keywords.includes(term) && term.length >= 2) return score + 3;
    if (keywords.some(keyword => keyword.length >= 2 && term.startsWith(keyword)
        && /^(?:টা|টি|গুলো|কে|তে|ের|র|না)$/u.test(term.slice(keyword.length)))) return score + 2;
    if (term.length >= 4 && keywords.some(keyword => keyword.length === term.length
        && keyword.replace(/[ীূ]/gu, vowel => vowel === "ী" ? "ি" : "ু")
        === term.replace(/[ীূ]/gu, vowel => vowel === "ী" ? "ি" : "ু"))) return score + 1;
    return score;
  }, 0);
}

function filterCatalog() {
  const rawTerms = normalizeSearch(topicSearch.value).split(" ").filter(Boolean);
  const contentTerms = rawTerms.filter(term => !searchFillers.has(term));
  const terms = contentTerms.length ? contentTerms : rawTerms;
  const candidates = catalogSections.filter(({ group }) => !topicGroup.value || topicGroup.value === group.id)
    .flatMap(({ entries }) => entries);
  const matches = new Set(candidates.filter(({ searchable }) => terms.every(term => {
    if (searchable.includes(term)) return true;
    const stem = term.replace(/(?:গুলো|গুলোর|গুলোতে|দের|য়ের|ের|কে|তে|টা|টি)$/u, "");
    return stem.length >= 2 && stem !== term && searchable.includes(stem);
  })));

  const suggesting = allowVoiceSuggestions && matches.size === 0;
  if (suggesting) {
    const scored = candidates.map(entry => [entry, voiceMatchScore(terms, entry.keywords)]);
    const best = Math.max(0, ...scored.map(([, score]) => score));
    if (best > 0) {
      for (const [entry, score] of scored) if (score === best) matches.add(entry);
    }
  }
  for (const { section, entries } of catalogSections) {
    for (const entry of entries) entry.item.hidden = !matches.has(entry);
    section.hidden = !entries.some(entry => matches.has(entry));
  }
  const count = matches.size;
  catalogCount.textContent = number(count) + (suggesting && count
    ? uiText("টি সম্ভাব্য বিষয়", count === 1 ? " suggested topic" : " suggested topics")
    : uiText("টি বিষয়", count === 1 ? " topic" : " topics"));
  catalogEmpty.hidden = matches.size > 0;
}

topicSearch.addEventListener("input", () => {
  allowVoiceSuggestions = false;
  filterCatalog();
});
topicGroup.addEventListener("change", filterCatalog);
clearSearch.addEventListener("click", () => {
  allowVoiceSuggestions = false;
  topicSearch.value = "";
  topicGroup.value = "";
  filterCatalog();
  topicSearch.focus();
});
filterCatalog();

function routeUrl(id) {
  return id ? "#" + id : location.pathname + location.search;
}

function navigate(id) {
  if (id === currentRoute) return;
  history.pushState({ imaniyatFrom: currentRoute }, "", routeUrl(id));
  showRoute({ focus: true });
}

function updateReaderHeading(topic) {
  readerTitle.textContent = topicLabel(topic);
  readerCount.textContent = number(topic.verses.length) + uiText("টি আয়াত",
    topic.verses.length === 1 ? " verse" : " verses");
  backButton.setAttribute("aria-label", history.state?.imaniyatFrom === ""
    ? uiText("প্রথম পর্দা", "Home") : uiText("সব বিষয়", "All topics"));
}

function showRoute({ focus = false } = {}) {
  const route = location.hash.slice(1);
  const topic = topicsById.get(route);
  const nextRoute = topic || route === "topics" ? route : "";
  if (nextRoute === currentRoute) return;
  const oldRoute = currentRoute;
  currentRoute = nextRoute;
  clearPendingSelection();
  if (nextRoute !== "" && backgroundDialog.open) backgroundDialog.close();
  if (nextRoute !== "") cancelVoiceSearch();

  landing.hidden = nextRoute !== "";
  catalog.hidden = nextRoute !== "topics";
  reader.hidden = !topic;
  if (!landing.hidden && topicField.scrollTop === 0) keepStreamLooping();
  syncTopicMotion();
  let focusTarget;
  if (topic) {
    activeTopic = topic;
    verseIndex = 0;
    updateReaderHeading(topic);
    renderVerse();
    focusTarget = readerTitle;
  } else {
    stopReadingTimer();
    readingTimeLeft = null;
    if (activeTopic) resetAudio();
    activeTopic = null;
    if (nextRoute === "topics") {
      focusTarget = lastCatalogLink?.hash === "#" + oldRoute ? lastCatalogLink : catalogTitle;
    } else {
      focusTarget = oldRoute === "topics" ? catalogReturnTarget : landingTitle;
    }
  }

  window.scrollTo(0, 0);
  if (focus && focusTarget) {
    focusTarget.focus({ preventScroll: true });
    if (focusTarget === lastCatalogLink) focusTarget.scrollIntoView({ block: "nearest" });
  }
}

function goBack(fallback) {
  if (typeof history.state?.imaniyatFrom === "string") {
    history.back();
  } else {
    history.replaceState(null, "", routeUrl(fallback));
    showRoute({ focus: true });
  }
}

landingSearchForm.addEventListener("submit", event => {
  event.preventDefault();
  catalogReturnTarget = landingTitle;
  allowVoiceSuggestions = landingSearch.hasAttribute("data-voice-confirmed");
  landingSearch.removeAttribute("data-voice-confirmed");
  topicSearch.value = landingSearch.value.trim();
  topicGroup.value = "";
  filterCatalog();
  navigate("topics");
});
allTopicsLink.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  catalogReturnTarget = allTopicsLink;
  allowVoiceSuggestions = false;
  topicSearch.value = "";
  topicGroup.value = "";
  filterCatalog();
  navigate("topics");
});
catalogBack.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (history.state?.imaniyatFrom === "") goBack("");
  else navigate("");
});
backButton.addEventListener("click", () => goBack("topics"));
homeLink.addEventListener("click", event => followRoute(event, ""));
window.addEventListener("popstate", () => showRoute({ focus: true }));
window.addEventListener("hashchange", () => showRoute({ focus: true }));

const languageSwitch = document.getElementById("language-switch");
languageSwitch.value = interfaceLanguage;
languageSwitch.addEventListener("change", () => {
  interfaceLanguage = languageSwitch.value;
  try {
    localStorage.setItem("imaniyat-language", interfaceLanguage);
  } catch {}
  applyInterfaceLanguage();
  applyTheme(document.documentElement.dataset.theme);
  for (const button of topicField.querySelectorAll(".topic-button")) {
    button.firstElementChild.textContent = topicLabel(topicsById.get(button.dataset.topic));
  }
  for (const { group, option, heading, entries } of catalogSections) {
    option.textContent = heading.textContent = topicLabel(group);
    for (const { topic, link } of entries) link.firstElementChild.textContent = topicLabel(topic);
  }
  filterCatalog();
  refreshVoiceLanguage();
  refreshBackgroundLanguage();
  if (activeTopic) {
    updateReaderHeading(activeTopic);
    updateVerseLabels();
    updateVerseLoadText();
    updateAudioErrorText();
    setListenMode(listenMode);
  }
});
showRoute();
