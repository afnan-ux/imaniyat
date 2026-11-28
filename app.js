"use strict";

const topicShapes = ["flower", "arch", "diamond", "octagon"];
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

const number = new Intl.NumberFormat("bn-BD").format;
const themeSwitch = document.getElementById("theme-switch");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  themeSwitch.setAttribute("aria-checked", String(dark));
  setIcon(themeSwitch, dark ? "sun" : "moon");
  themeSwitch.title = dark ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন";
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
const readerConnection = document.getElementById("reader-connection");
const readerBackLabel = document.getElementById("reader-back-label");
const backButton = document.getElementById("back-button");
const card = document.getElementById("verse-card");
const reference = document.getElementById("verse-reference");
const position = document.getElementById("verse-position");
const arabic = document.getElementById("verse-arabic");
const meaning = document.getElementById("verse-meaning");
const context = document.getElementById("verse-context");
const source = document.getElementById("verse-source");
const previous = document.getElementById("previous-verse");
const next = document.getElementById("next-verse");
const verseMatch = document.getElementById("verse-match");
const verseContent = document.getElementById("verse-content");
const verseLoading = document.getElementById("verse-loading");
const verseLoadMessage = document.getElementById("verse-load-message");
const verseRetry = document.getElementById("verse-retry");
const translationNotes = document.getElementById("translation-notes");
const translationNoteText = document.getElementById("translation-note-text");
document.getElementById("translation-version").textContent = QURAN_INDEX.version;
const announcement = document.getElementById("verse-announcement");
const recitation = document.getElementById("recitation");
const listen = document.getElementById("listen-button");
const listenLabel = document.getElementById("listen-label");
const audioTrack = document.getElementById("audio-track");
const audioProgress = document.getElementById("audio-progress");
const audioError = document.getElementById("audio-error");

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

function setIcon(element, name) {
  element.querySelector("use").setAttribute("href", "#i-" + name);
}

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
      const shape = topicShapes[(index + column) % topicShapes.length];
      button.dataset.shape = topic.label.length > 23 && shape === "diamond" ? "octagon" : shape;
      button.querySelector("span").textContent = topic.label;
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
  if (landing.hidden || reducedMotion.matches) {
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
mobileRows.addEventListener("change", renderTopicRows);
renderTopicRows();

function setListenMode(mode) {
  const labels = {
    idle: "তিলাওয়াত শুনুন",
    loading: "লোড হচ্ছে…",
    playing: "বিরতি দিন",
  };
  listenLabel.textContent = labels[mode];
  setIcon(listen, mode === "playing" || mode === "loading" ? "pause" : "play");
}

function resetAudio() {
  audioRequest++;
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
  setListenMode("idle");
  audioError.textContent = "তিলাওয়াত চালু করা যায়নি। আবার চেষ্টা করুন বা আয়াতের উৎস খুলুন।";
  audioError.hidden = false;
}

listen.addEventListener("click", async () => {
  if (!audioUrl) return;
  if (!recitation.paused) {
    audioRequest++;
    recitation.pause();
    setListenMode("idle");
    return;
  }
  audioError.hidden = true;
  if (recitation.getAttribute("src") !== audioUrl || recitation.error) {
    recitation.src = audioUrl;
  }
  const request = ++audioRequest;
  setListenMode("loading");
  try {
    await recitation.play();
    if (request === audioRequest) {
      audioTrack.hidden = false;
      setListenMode("playing");
    }
  } catch {
    if (request === audioRequest) showAudioError();
  }
});

recitation.addEventListener("ended", () => {
  audioProgress.style.transform = "scaleX(0)";
  setListenMode("idle");
});
recitation.addEventListener("pause", () => setListenMode("idle"));
recitation.addEventListener("error", showAudioError);
recitation.addEventListener("timeupdate", () => {
  const progress = recitation.duration > 0 ? recitation.currentTime / recitation.duration : 0;
  audioProgress.style.transform = `scaleX(${progress})`;
});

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

async function renderVerse({ announce = false } = {}) {
  const request = ++verseRequest;
  resetAudio();
  const topic = activeTopic;
  const key = topic.verses[verseIndex];
  const [surah, ayah] = key.split(":");
  const total = topic.verses.length;

  reference.textContent = `সূরা ${surahs[surah]} · ${number(surah)}:${number(ayah)}`;
  position.textContent = `${number(total)}টির মধ্যে ${number(verseIndex + 1)}`;
  if (topic.featuredRefs?.has(key)) verseMatch.textContent = "বাছাই করা আয়াত";
  else if (!topic.featuredRefs || topic.thematicRefs.has(key)) verseMatch.textContent = "বিষয়সূচির মিল";
  else verseMatch.textContent = "ধারাবাহিক প্রসঙ্গ";
  source.href = `https://quran.com/bn/${key}`;
  previous.disabled = verseIndex === 0;
  next.disabled = verseIndex === total - 1;
  announcement.textContent = announce ? `${position.textContent}। ${reference.textContent}` : "";
  card.removeAttribute("data-turn");
  verseRetry.hidden = true;

  let chapter = QURAN_CHAPTERS[surah];
  if (!chapter) {
    verseContent.hidden = true;
    verseLoading.hidden = false;
    verseLoadMessage.textContent = "আয়াত লোড হচ্ছে…";
    listen.disabled = true;
    try {
      chapter = await loadChapter(surah);
    } catch {
      if (request !== verseRequest || activeTopic !== topic) return;
      verseLoadMessage.textContent = "আয়াত লোড করা যায়নি।";
      verseRetry.hidden = false;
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
  const audioId = surah.padStart(3, "0") + ayah.padStart(3, "0");
  audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${audioId}.mp3`;
  listen.disabled = false;
  if (announce && !reducedMotion.matches) card.setAttribute("data-turn", "");
}

function selectVerse(index) {
  if (!activeTopic || !Number.isInteger(index) || index < 0 || index >= activeTopic.verses.length) return;
  const focusedControl = document.activeElement;
  verseIndex = index;
  renderVerse({ announce: true });
  if (focusedControl === next && next.disabled) previous.focus({ preventScroll: true });
  if (focusedControl === previous && previous.disabled) next.focus({ preventScroll: true });
  if (card.getBoundingClientRect().top < 12) card.scrollIntoView({ block: "start" });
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

function followRoute(event, route, link) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link) lastCatalogLink = link;
  navigate(route);
}

const catalogSections = allTopicGroups.map(group => {
  topicGroup.add(new Option(group.label, group.id));
  const section = document.createElement("section");
  section.className = "catalog-group";
  const heading = document.createElement("h2");
  heading.textContent = group.label;
  const list = document.createElement("ul");
  list.className = "catalog-list";

  const entries = group.topics.map(topic => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "catalog-topic";
    link.href = "#" + topic.id;
    link.innerHTML = '<span></span><small></small><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg>';
    link.firstElementChild.textContent = topic.label;
    link.querySelector("small").textContent = number(topic.verses.length) + "টি আয়াত";
    link.addEventListener("click", event => followRoute(event, topic.id, link));
    item.append(link);
    list.append(item);
    const searchable = normalizeSearch([topic.label, topic.keywords, group.label].join(" "));
    const keywords = normalizeSearch([topic.label, topic.keywords].join(" ")).split(" ");
    return { item, searchable, keywords };
  });

  section.append(heading, list);
  catalogGroups.append(section);
  return { group, section, entries };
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
  catalogCount.textContent = number(matches.size) + (suggesting && matches.size ? "টি সম্ভাব্য বিষয়" : "টি বিষয়");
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

function showRoute({ focus = false } = {}) {
  const route = location.hash.slice(1);
  const topic = topicsById.get(route);
  const nextRoute = topic || route === "topics" ? route : "";
  if (nextRoute === currentRoute) return;
  const oldRoute = currentRoute;
  currentRoute = nextRoute;
  clearPendingSelection();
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
    readerTitle.textContent = topic.label;
    readerCount.textContent = number(topic.verses.length) + "টি আয়াত";
    readerConnection.textContent = topic.connection ?? "";
    readerConnection.hidden = !topic.connection;
    readerBackLabel.textContent = history.state?.imaniyatFrom === "" ? "প্রথম পর্দা" : "সব বিষয়";
    renderVerse();
    focusTarget = readerTitle;
  } else {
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
showRoute();
