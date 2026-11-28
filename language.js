"use strict";

let interfaceLanguage = "bn";
try {
  if (localStorage.getItem("imaniyat-language") === "en") interfaceLanguage = "en";
} catch {}

function uiText(bangla, english) {
  return interfaceLanguage === "en" ? english : bangla;
}

const localizedElements = Array.from(
  document.querySelectorAll("[data-en], [data-en-label], [data-en-placeholder]"),
  element => ({
    element,
    text: element.textContent,
    label: element.getAttribute("aria-label"),
    placeholder: element.getAttribute("placeholder"),
  }),
);

function applyInterfaceLanguage() {
  document.documentElement.lang = interfaceLanguage;
  for (const { element, text, label, placeholder } of localizedElements) {
    if (element.hasAttribute("data-en")) element.textContent = uiText(text, element.dataset.en);
    if (element.hasAttribute("data-en-label")) element.setAttribute("aria-label", uiText(label, element.dataset.enLabel));
    if (element.hasAttribute("data-en-placeholder")) {
      element.setAttribute("placeholder", uiText(placeholder, element.dataset.enPlaceholder));
    }
  }
}

const englishLabels = {
  emotions: "Emotions",
  trials: "Grief, illness and hardship",
  family: "Family and marriage",
  relationships: "Friendship and relationships",
  livelihood: "Work, money and livelihood",
  faith: "Faith, worship and returning to Allah",
  growth: "Decisions, learning and growth",
  society: "Community, rights and justice",
  blessings: "Joy, gratitude and good deeds",
  hope: "Feeling hopeless",
  calm: "Feeling anxious",
  lonely: "Feeling lonely",
  fear: "Feeling afraid",
  anger: "Managing anger",
  envy: "Envy and comparison",
  shame: "Ashamed of a mistake",
  overwhelmed: "Feeling overwhelmed",
  resentment: "Holding on to resentment",
  impatience: "Finding it hard to wait",
  grief: "Grieving",
  illness: "Illness and physical pain",
  patience: "I need patience",
  loss: "Dealing with loss or a setback",
  missing: "Missing someone",
  mortality: "Thinking about death and the Hereafter",
  migration: "Leaving home for a new place",
  "injustice-hurt": "I have been treated unfairly",
  parents: "My relationship with my parents",
  "family-pressure": "Family pressure and disagreements",
  marriage: "Love and peace in marriage",
  "marital-conflict": "Conflict in marriage",
  divorce: "Separation and divorce",
  children: "Raising children",
  "want-children": "Praying for children",
  kinship: "Family ties",
  orphans: "Care and rights of orphans",
  "forgive-others": "I want to forgive someone",
  conflict: "Resolving a dispute",
  gossip: "Gossip and backbiting",
  suspicion: "Suspicion and misunderstandings",
  friends: "Choosing good company",
  ridicule: "Mockery or bullying",
  "hard-conversation": "Having a difficult conversation",
  privacy: "Boundaries and privacy",
  trust: "Honoring a trust",
  provision: "Money worries",
  job: "Looking for work or provision",
  debt: "Debt and borrowing",
  trade: "Honesty in business",
  budget: "Balancing my spending",
  charity: "I want to give and help",
  food: "Halal earnings and food",
  wealth: "Attachment to wealth or worry about it",
  forgiveness: "Seeking Allah's forgiveness",
  dua: "I want to make dua",
  reliance: "Trusting Allah",
  remembrance: "I want to remember Allah",
  prayer: "Returning to prayer",
  "faith-uncertain": "Doubts or struggles with faith",
  "god-near": "Seeking closeness to Allah",
  guidance: "Finding my way back",
  fasting: "Fasting and self-restraint",
  decision: "I can't make a decision",
  learning: "Learning and seeking knowledge",
  speech: "Choosing my words carefully",
  promise: "Keeping promises",
  temptation: "Resisting temptation",
  "self-check": "Reflecting on my actions",
  purpose: "Looking for purpose in life",
  humility: "Guarding against pride",
  consistency: "Staying consistent in good deeds",
  justice: "Standing up for justice",
  dignity: "Prejudice and discrimination",
  neighbor: "The rights of neighbors",
  "different-beliefs": "Treating people of different beliefs",
  rumours: "Rumors and checking the facts",
  cooperate: "Doing good together",
  vulnerable: "Standing with people in need",
  environment: "Caring for nature and resources",
  gratitude: "I want to give thanks",
  joy: "Feeling happy and wanting to share it",
  reward: "Rewards for good deeds",
  success: "What to remember when things go well",
  contentment: "Being content with what I have",
  "good-deeds": "Making a fresh start with good deeds",
  "quran-aqeedah-islamic-creed": "Faith and Islamic belief",
  "quran-ibadah-worship": "Acts of worship",
  "quran-akhlaq-ethics-and-character": "Ethics and character",
  "quran-mu-amalat-social-relations": "Social and economic life",
  "quran-ahkam-islamic-law": "Islamic rulings",
  "quran-tazkiyah-spiritual-purification": "Spiritual growth and purification",
  "quran-akhirah-the-hereafter": "The Hereafter and Judgment Day",
  "quran-quran-and-revelation": "The Quran and revelation",
  "quran-prophethood-and-seerah": "Prophets and history",
  "quran-ilm-knowledge-and-education": "Knowledge and guidance",
  "quran-da-wah-calling-to-islam": "Inviting people to Islam",
  "quran-creation-and-the-natural-world": "Creation and the natural world",
  "quran-trials-tests-and-divine-wisdom": "Trials and divine wisdom",
  "quran-quranic-literary-features": "Literary features of the Quran",
  "quran-women-in-the-quran": "Women in the Quran",
  "quran-interfaith-relations-and-coexistence": "Interfaith relations and coexistence",
  "quran-environmental-ethics-and-stewardship": "The Earth and environment",
  "quran-spiritual-and-prophetic-experiences": "Prophetic experiences and sacred places",
  "quran-tawheed-oneness-of-allah": "Allah's oneness and worship",
  "quran-belief-in-the-unseen-al-ghayb": "Belief in the unseen",
  "quran-qadr-divine-decree": "Divine decree",
  "quran-faith-and-disbelief": "Faith, disbelief and hypocrisy",
  "quran-salah": "Prayer and its rulings",
  "quran-sawm-fasting": "Fasting and Ramadan",
  "quran-zakat-and-sadaqah": "Zakat and charity",
  "quran-hajj-and-umrah": "Hajj and Umrah",
  "quran-oaths-and-vows": "Oaths, vows and expiation",
  "quran-halal-and-haram": "What is permissible and forbidden",
  "quran-criminal-law": "Crime, testimony and judgment",
  "quran-jihad-and-defense": "Conflict, self-defense and treaties",
  "quran-day-of-judgment": "Resurrection and Judgment Day",
  "quran-human-reactions-on-the-day": "Human responses on Judgment Day",
  "quran-signs-of-the-hour": "Signs of the Hour and the trumpet",
  "quran-prophethood-nubuwwah": "Prophethood and the role of messengers",
  "quran-stories-of-prophets-qasas-al-anbiya": "Stories of the prophets",
  "quran-adam": "The story of Adam",
  "quran-nuh": "The story of Nuh",
  "quran-ibrahim": "The story of Ibrahim",
  "quran-musa": "The story of Musa",
  "quran-isa": "The story of Isa",
  "quran-yusuf": "The story of Yusuf",
  "quran-dawud-and-sulayman": "The stories of Dawud and Sulayman",
  "quran-lut": "The story of Lut",
  "quran-al-khidr": "The story of Al-Khidr",
  "quran-dhul-qarnayn": "The story of Dhul-Qarnayn",
  "quran-zakariyya-and-yahya": "The stories of Zakariyya and Yahya",
  "quran-seerah-of-prophet-muhammad": "The life of Prophet Muhammad",
  "quran-character-of-the-prophet-muhammad": "The character of Prophet Muhammad",
  "quran-divine-address-to-prophet-muhammad": "Allah's words to Prophet Muhammad",
  "quran-methods-of-da-wah": "Ways of inviting people to Islam",
  "quran-maryam-mary": "Maryam",
  "quran-women-s-rights-and-spiritual-equality": "Women's rights and spiritual equality",
  "quran-theology-of-other-faiths": "Other faiths and fair treatment",
  "quran-ascension-and-divine-visions": "Isra, Mi'raj and prophetic dreams",
};

function englishTopicLabel(item) {
  return englishLabels[item.id] ?? item.id.replace(/^quran-/, "")
    .replace(/-/g, " ").replace(/\b(?:allah|quran)\b/g, word => word[0].toUpperCase() + word.slice(1))
    .replace(/^./, letter => letter.toUpperCase());
}

function topicLabel(item) {
  return uiText(item.label, englishTopicLabel(item));
}

applyInterfaceLanguage();
