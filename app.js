"use strict";

// ---- Badini display: source text is converted to the Kurdish
// Arabic-based alphabet, which is what the student reads. ----
const MAP = {a:"ا",b:"ب",c:"ج",ç:"چ",d:"د",e:"ە",ê:"ێ",f:"ف",g:"گ",h:"ه",
  x:"خ",j:"ژ",k:"ک",l:"ل",m:"م",n:"ن",o:"ۆ",p:"پ",q:"ق",r:"ر",s:"س",
  ş:"ش",t:"ت",u:"و",û:"وو",v:"ڤ",w:"و",y:"ی",î:"ی",z:"ز",i:""};
const VOWELS = "aeêîouûi";
const KEEP_LATIN = ["mozzarella","margherita"];

function convertWord(word){
  const lower = word.toLowerCase();
  if (KEEP_LATIN.includes(lower)) return "\u2066" + lower + "\u2069";
  if (lower === "û") return "و"; // the word "and"
  let out = "";
  for (let i = 0; i < lower.length; i++){
    const ch = lower[i];
    if (ch === "r" && lower[i+1] === "r"){ out += "ڕ"; i++; continue; }
    if (!(ch in MAP)){ out += ch; continue; }
    if (i === 0 && VOWELS.includes(ch)) out += "ئ";
    out += MAP[ch];
  }
  return out;
}
function badini(text){
  return text.split(/(\s+|[/.,!?…:;()«»-])/).map(part =>
    /[A-Za-zÀ-ÿ]/.test(part) ? convertWord(part)
    : part === "?" ? "؟" : part === "," ? "،" : part).join("");
}
function pronHtml(pron){
  return pron.split(/(\s+|-)/).map(part => {
    if (part === "-" || /^\s+$/.test(part)) return part;
    const stressed = part.startsWith("*") && part.endsWith("*");
    const clean = part.replace(/\*/g, "").replace(/,$/, "");
    const comma = part.endsWith(",") ? "،" : "";
    const conv = badini(clean);
    return (stressed ? "<b>" + conv + "</b>" : conv) + comma;
  }).join("");
}

// ---- UI text (Badini) ----
const UI = {
  title: "Îtalî",
  sub: "Fêrî îtalî bibe, gav bi gav",
  install: "⬇ Daxîne",
  phrases: "Riste",
  words: "Peyv",
  learned: "Fêr bûm",
  listen: "🔊 Guhdarî bike",
  slow: "🐢 Hêdî",
  markLearned: "⭐ Fêr bûm",
  back: "→ Vegere",
  emptyLearned: "Hêj çu riste fêr nebûî",
  startNow: "Dest pê bike!",
  phraseUnit: "riste",
  wordUnit: "peyv"
};

// ---- State ----
const TOTAL = CATEGORIES.reduce((n,c) => n + c.phrases.length, 0);
let learned = new Set(JSON.parse(localStorage.getItem("italiano-badini-learned") || "[]"));
let tab = "phrases", openCat = null, openList = null;

const view = document.getElementById("view");
document.getElementById("app-title").textContent = badini(UI.title);
document.getElementById("app-sub").textContent = badini(UI.sub);
document.getElementById("version").textContent = "v1 · " + TOTAL;
const navLabels = document.querySelectorAll("#bottom-nav .nav-label");
navLabels[0].textContent = badini(UI.phrases);
navLabels[1].textContent = badini(UI.words);
navLabels[2].textContent = badini(UI.learned);

function saveLearned(){
  localStorage.setItem("italiano-badini-learned", JSON.stringify([...learned]));
  updateProgress();
}
function updateProgress(){
  const n = [...learned].filter(id => id.includes(":")).length;
  document.getElementById("progress-bar").style.width = (n / TOTAL * 100) + "%";
  document.getElementById("progress-text").textContent = "⭐ " + n + " / " + TOTAL;
}

// ---- Italian audio ----
function speak(text, rate){
  try{
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ""));
    u.lang = "it-IT"; u.rate = rate;
    const voice = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("it"));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }catch(e){}
}
if ("speechSynthesis" in window) speechSynthesis.getVoices();

// ---- Rendering ----
function el(tag, cls, html){
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

function phraseCard(catId, index, phrase){
  const [italian, pron, meaning, icon] = phrase;
  const id = catId + ":" + index;
  const card = el("article", "card" + (learned.has(id) ? " learned" : ""));
  const top = el("div", "card-top");
  top.append(el("div", "emoji", icon));
  top.append(el("div", "italian", esc(italian)));
  card.append(top);
  card.append(el("div", "pron", pronHtml(pron)));
  card.append(el("div", "meaning", esc(badini(meaning))));
  const actions = el("div", "actions");
  const bListen = el("button", "listen", badini(UI.listen));
  bListen.onclick = () => speak(italian, 0.95);
  const bSlow = el("button", "", badini(UI.slow));
  bSlow.onclick = () => speak(italian, 0.6);
  const bDone = el("button", "done" + (learned.has(id) ? " on" : ""), badini(UI.markLearned));
  bDone.onclick = () => {
    learned.has(id) ? learned.delete(id) : learned.add(id);
    saveLearned(); render();
  };
  actions.append(bListen, bSlow, bDone);
  card.append(actions);
  return card;
}

function backButton(onClick){
  const b = el("button", "back-btn", badini(UI.back));
  b.onclick = onClick;
  return b;
}

function renderPhrases(){
  if (!openCat){
    const grid = el("div", "grid");
    for (const cat of CATEGORIES){
      const done = cat.phrases.filter((_,i) => learned.has(cat.id + ":" + i)).length;
      const card = el("button", "cat-card");
      card.append(el("span", "icon", cat.icon));
      card.append(el("span", "name", esc(badini(cat.name))));
      card.append(el("span", "count", cat.phrases.length + " " + badini(UI.phraseUnit) +
        (done ? " · ⭐ " + done : "")));
      card.onclick = () => { openCat = cat.id; render(); window.scrollTo(0,0); };
      grid.append(card);
    }
    view.append(grid);
    return;
  }
  const cat = CATEGORIES.find(c => c.id === openCat);
  view.append(backButton(() => { openCat = null; render(); }));
  view.append(el("h2", "section", cat.icon + " " + esc(badini(cat.name))));
  cat.phrases.forEach((p,i) => view.append(phraseCard(cat.id, i, p)));
}

function renderWords(){
  if (!openList){
    const grid = el("div", "grid");
    for (const list of WORD_LISTS){
      const card = el("button", "cat-card");
      card.append(el("span", "icon", list.icon));
      card.append(el("span", "name", esc(badini(list.name))));
      card.append(el("span", "count", list.words.length + " " + badini(UI.wordUnit)));
      card.onclick = () => { openList = list.id; render(); window.scrollTo(0,0); };
      grid.append(card);
    }
    view.append(grid);
    return;
  }
  const list = WORD_LISTS.find(l => l.id === openList);
  view.append(backButton(() => { openList = null; render(); }));
  view.append(el("h2", "section", list.icon + " " + esc(badini(list.name))));
  for (const [italian, pron, meaning] of list.words){
    const card = el("article", "card");
    const row = el("div", "word-row");
    const main = el("div", "word-main");
    main.append(el("div", "word-it", esc(italian)));
    main.append(el("div", "word-pron", pronHtml(pron)));
    main.append(el("div", "word-meaning", esc(badini(meaning))));
    const btn = el("button", "word-listen", "🔊");
    btn.setAttribute("aria-label", italian);
    btn.onclick = () => speak(italian, 0.8);
    row.append(main, btn);
    card.append(row);
    view.append(card);
  }
}

function renderLearned(){
  const items = [];
  for (const cat of CATEGORIES)
    cat.phrases.forEach((p,i) => { if (learned.has(cat.id + ":" + i)) items.push([cat.id, i, p]); });
  if (!items.length){
    const empty = el("div", "empty");
    empty.append(el("span", "big", "⭐"));
    empty.append(el("div", "", esc(badini(UI.emptyLearned))));
    empty.append(el("div", "", esc(badini(UI.startNow))));
    view.append(empty);
    return;
  }
  items.forEach(([catId,i,p]) => view.append(phraseCard(catId, i, p)));
}

function render(){
  view.innerHTML = "";
  document.querySelectorAll("#bottom-nav button").forEach(b =>
    b.classList.toggle("active", b.dataset.tab === tab));
  if (tab === "phrases") renderPhrases();
  else if (tab === "words") renderWords();
  else renderLearned();
}
document.querySelectorAll("#bottom-nav button").forEach(b => {
  b.onclick = () => { tab = b.dataset.tab; render(); window.scrollTo(0,0); };
});

// ---- Install ----
let installPrompt = null;
const installBtn = document.getElementById("install-btn");
installBtn.textContent = badini(UI.install);
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt = e; installBtn.hidden = false;
});
installBtn.onclick = async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null; installBtn.hidden = true;
};
window.addEventListener("appinstalled", () => { installBtn.hidden = true; });

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
updateProgress();
render();
