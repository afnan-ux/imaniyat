"use strict";

const backgroundOptions = {
  day: [
    ["balur-bhor", "বালুর ভোর", "Dawn over the dunes"],
    ["sandstone-arcade", "বেলেপাথরের খিলান", "Sandstone arcade"],
    ["courtyard-palms", "খেজুরগাছের আঙিনা", "Palm courtyard"],
    ["desert-prayer-hall", "মরুর মসজিদ", "Desert mosque"],
    ["jade-mosaic", "সবুজ মোজাইক", "Jade mosaic"],
    ["garden-pavilion", "বাগানের মণ্ডপ", "Garden pavilion"],
    ["coastal-mosque", "সাগরপাড়ের মসজিদ", "Coastal mosque"],
    ["mountain-minaret", "পাহাড়ের মিনার", "Mountain minaret"],
    ["mashrabiya-light", "জালির ভেতর দিয়ে আলো", "Mashrabiya light"],
    ["arch-and-olive", "খিলান ও জলপাই গাছ", "Arch and olive tree"],
    ["morning-mihrab", "সকালের মিহরাব", "Morning mihrab"],
  ],
  night: [
    ["crescent-courtyard", "চাঁদের নিচে আঙিনা", "Crescent courtyard"],
    ["lantern-arcade", "লণ্ঠনের আলোয় খিলান", "Lantern arcade"],
    ["moonlit-dunes", "জ্যোৎস্নায় বালিয়াড়ি", "Moonlit dunes"],
    ["midnight-mosaic", "মধ্যরাতের মোজাইক", "Midnight mosaic"],
    ["blue-hour-domes", "সন্ধ্যার গম্বুজ", "Twilight domes"],
    ["moonlit-garden", "চাঁদের আলোয় বাগান", "Moonlit garden"],
    ["desert-lantern", "মরুর লণ্ঠন", "Desert lantern"],
    ["misty-minarets", "কুয়াশায় মিনার", "Misty minarets"],
    ["indigo-mihrab", "নীল মিহরাব", "Indigo mihrab"],
    ["starlit-caravanserai", "তারার নিচে সরাইখানা", "Starlit caravanserai"],
  ],
};

const backgroundPicker = document.getElementById("background-picker");
const backgroundDialog = document.getElementById("background-dialog");
const backgroundStatus = document.getElementById("background-status");
const backgroundScene = document.querySelector(".scene-media");
const defaultBackground = "balur-bhor";
const backgroundStorageKey = "imaniyat-background";
const backgroundChoices = new Map();
let selectedBackground = defaultBackground;
let backgroundRequest = 0;

function backgroundUrl(id, thumbnail = false) {
  return id === defaultBackground
    ? "assets/balur-bhor.jpg"
    : `assets/backgrounds/${id}${thumbnail ? "-thumb" : ""}.webp`;
}

function applyBackground(id) {
  selectedBackground = id;
  backgroundScene.toggleAttribute("data-custom-background", id !== defaultBackground);
  if (id === defaultBackground) backgroundScene.style.removeProperty("--background-photo");
  else backgroundScene.style.setProperty("--background-photo", `url("${backgroundUrl(id)}")`);
  for (const [optionId, { button }] of backgroundChoices) {
    button.setAttribute("aria-pressed", String(optionId === id));
  }
}

try {
  const saved = localStorage.getItem(backgroundStorageKey);
  if (Object.values(backgroundOptions).some(group => group.some(([id]) => id === saved))) applyBackground(saved);
} catch {}

function refreshBackgroundLanguage() {
  for (const { label, bangla, english } of backgroundChoices.values()) label.textContent = uiText(bangla, english);
}

async function chooseBackground(id) {
  const request = ++backgroundRequest;
  if (id === selectedBackground) {
    backgroundDialog.close();
    return;
  }

  backgroundStatus.textContent = uiText("ছবি লোড হচ্ছে…", "Loading image…");
  backgroundStatus.hidden = false;
  const photo = new Image();
  photo.src = backgroundUrl(id);
  try {
    await photo.decode();
  } catch {
    if (request === backgroundRequest && backgroundDialog.open) {
      backgroundStatus.textContent = uiText("ছবিটি লোড করা যায়নি। আবার চেষ্টা করুন।", "Could not load this image. Try again.");
    }
    return;
  }
  if (request !== backgroundRequest || !backgroundDialog.open) return;

  applyBackground(id);
  try {
    localStorage.setItem(backgroundStorageKey, id);
  } catch {}
  backgroundDialog.close();
}

function buildBackgroundGallery() {
  for (const [group, options] of Object.entries(backgroundOptions)) {
    const grid = document.getElementById(group + "-backgrounds");
    for (const [id, bangla, english] of options) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "background-choice";
      button.setAttribute("aria-pressed", String(id === selectedBackground));
      const thumbnail = document.createElement("img");
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      thumbnail.decoding = "async";
      thumbnail.src = backgroundUrl(id, true);
      const label = document.createElement("span");
      button.append(thumbnail, label);
      grid.append(button);
      backgroundChoices.set(id, { button, label, bangla, english });
      button.addEventListener("click", () => chooseBackground(id));
    }
  }
  refreshBackgroundLanguage();
}

backgroundPicker.addEventListener("click", () => {
  if (!backgroundChoices.size) buildBackgroundGallery();
  backgroundDialog.showModal();
});
backgroundDialog.addEventListener("close", () => {
  backgroundRequest++;
  backgroundStatus.hidden = true;
});
backgroundDialog.addEventListener("click", event => {
  if (event.target !== backgroundDialog) return;
  const bounds = backgroundDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) backgroundDialog.close();
});
