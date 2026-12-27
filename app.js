"use strict";

const INVITE_URL = "https://discord.gg/RB2EZFbDSA";

const TEXT = {
  en: {
    title: "Revlets · Turn your revs into a frog",
    description: "Live engine revs drive animated characters on your phone. Join the Revlets waitlist on Discord.",
    headline: 'Turn your <em class="revs">revs</em> into a <em class="frog">frog.</em>',
    videoLabel: "A green frog-car on a pond. Its long tongue climbs a rev counter as the engine revs.",
    caption: "The tongue is the rev counter.",
    lede: "Plug a €10 Bluetooth OBD2 adapter into most petrol cars (2001+ EU / 1996+ US) and diesels (2004+), and your live engine revs drive animated characters on your phone.",
    joinTitle: "The waitlist is on Discord",
    join: "Join the Discord waitlist",
    copy: "Copy invite",
    copied: "Invite link copied.",
    copyFailed: "Couldn't copy. The invite is selected, so copy it by hand.",
    inside: "What's inside",
    perkCar: "Drop your car and year in <b>#your-car</b>",
    perkCharacter: "Suggest the next character in <b>#character-ideas</b>",
    perkBeta: "Get early Android beta builds",
    made: "Android first · built for a 90s Twingo",
    credits: "Credits",
    creditsIntro: "For the Revlets app, this page and the @therevlets videos. Thank you all.",
    creditsApp: "3D cars in the app",
    creditsChanged: "From Sketchfab. All 3D models were changed: reshaped, recoloured, badges removed, faces added.",
    creditsCult: "3D cult cars in the videos",
    creditsChangedToo: "From Sketchfab (Objaverse copy), changed the same way.",
    creditsProps: "Props in the videos",
    creditsCut: "From Wikimedia Commons, cut out.",
    creditsPhotos: "Car photos in the videos",
    creditsPhotosNote: "From Wikimedia Commons. Cut out, number plates blanked, other cars removed from the edge; on the BMW E46 the windows are darkened.",
    creditsVoice: "Voice in the videos",
    affiliation: "Revlets is not affiliated with any car maker.",
    pause: "Pause video",
    play: "Play video",
  },
  de: {
    title: "Revlets · Mach aus deiner Drehzahl einen Frosch",
    description: "Deine Live-Drehzahl steuert animierte Figuren auf dem Handy. Ab auf die Revlets-Warteliste auf Discord.",
    headline: 'Mach aus deiner <em class="revs">Drehzahl</em> einen <em class="frog">Frosch.</em>',
    videoLabel: "Ein grünes Froschauto auf einem Teich. Seine lange Zunge wandert beim Gasgeben den Drehzahlmesser hoch.",
    caption: "Die Zunge ist der Drehzahlmesser.",
    lede: "Steck einen 10-€-Bluetooth-OBD2-Adapter in die meisten Benziner (EU ab 2001, USA ab 1996) und Diesel (ab 2004), und deine Live-Drehzahl steuert animierte Figuren auf deinem Handy.",
    joinTitle: "Die Warteliste ist auf Discord",
    join: "Zur Discord-Warteliste",
    copy: "Kopieren",
    copied: "Einladungslink kopiert.",
    copyFailed: "Kopieren ging nicht. Die Einladung ist markiert, kopier sie von Hand.",
    inside: "Was dich erwartet",
    perkCar: "Schreib Auto und Baujahr in <b>#your-car</b>",
    perkCharacter: "Schlag die nächste Figur in <b>#character-ideas</b> vor",
    perkBeta: "Bekomm frühe Android-Beta-Versionen",
    made: "Zuerst für Android · gebaut für einen 90er-Twingo",
    credits: "Danksagungen",
    creditsIntro: "Für die Revlets-App, diese Seite und die Videos von @therevlets. Danke an alle.",
    creditsApp: "3D-Autos in der App",
    creditsChanged: "Von Sketchfab. Alle 3D-Modelle wurden verändert: umgeformt, umgefärbt, Logos entfernt, Gesichter ergänzt.",
    creditsCult: "3D-Kultautos in den Videos",
    creditsChangedToo: "Von Sketchfab (Objaverse-Kopie), genauso verändert.",
    creditsProps: "Requisiten in den Videos",
    creditsCut: "Von Wikimedia Commons, freigestellt.",
    creditsPhotos: "Autofotos in den Videos",
    creditsPhotosNote: "Von Wikimedia Commons. Freigestellt, Kennzeichen unkenntlich gemacht, andere Autos am Rand entfernt; beim BMW E46 sind die Scheiben abgedunkelt.",
    creditsVoice: "Stimme in den Videos",
    affiliation: "Revlets steht in keiner Verbindung zu einem Autohersteller.",
    pause: "Video anhalten",
    play: "Video abspielen",
  },
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- language ---------- */

let lang = "en";
let copyState = null; // TEXT key of the shown message, so it follows the language

function detectLanguage() {
  const asked = new URLSearchParams(location.search).get("lang");
  if (TEXT[asked]) return asked;
  try {
    const saved = localStorage.getItem("revlets-lang");
    if (TEXT[saved]) return saved;
  } catch { /* storage blocked: detect instead */ }
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  return browser.toLowerCase().startsWith("de") ? "de" : "en";
}

function setLanguage(next) {
  lang = next;
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $('meta[name="description"]').content = t.description;
  $$("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  // only our own strings from TEXT, never anything a visitor typed
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t[el.dataset.i18nHtml]; });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (copyState) showCopyState(copyState);
  labelPlayButton();
}

$$(".lang button").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("revlets-lang", lang); } catch { /* not remembered */ }
  });
});

/* ---------- video ---------- */

const clip = $("#clip");
const playPause = $("#playpause");

function labelPlayButton() {
  playPause.classList.toggle("paused", clip.paused);
  playPause.setAttribute("aria-label", TEXT[lang][clip.paused ? "play" : "pause"]);
}

clip.muted = true; // some in-app browsers only autoplay when set from script too
clip.addEventListener("play", labelPlayButton);
clip.addEventListener("pause", labelPlayButton);
playPause.addEventListener("click", () => {
  if (clip.paused) clip.play().catch(() => {});
  else clip.pause();
});
playPause.hidden = false;

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  clip.autoplay = false;
  clip.pause();
} else {
  clip.play().catch(() => labelPlayButton());
}

/* ---------- copy invite ---------- */

const copyButton = $("#copy");

function showCopyState(key) {
  copyState = key;
  const el = $("#copy-status");
  el.textContent = TEXT[lang][key];
  el.hidden = false;
}

// in-app browsers (Instagram, TikTok) often lack or block the clipboard API
function copyByHand() {
  const range = document.createRange();
  range.selectNodeContents($("#invite-text"));
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  const area = document.createElement("textarea");
  area.value = INVITE_URL;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.append(area);
  area.select();
  let done = false;
  try { done = document.execCommand("copy"); } catch { /* not supported */ }
  area.remove();
  if (!done) {
    selection.removeAllRanges();
    selection.addRange(range);
  }
  return done;
}

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(INVITE_URL);
    showCopyState("copied");
  } catch {
    showCopyState(copyByHand() ? "copied" : "copyFailed");
  }
});
copyButton.hidden = false;

/* ---------- #credits link ---------- */

function openCredits() {
  if (location.hash !== "#credits") return;
  const credits = $("#credits");
  credits.open = true;
  credits.scrollIntoView();
}
window.addEventListener("hashchange", openCredits);

setLanguage(detectLanguage());
openCredits();
