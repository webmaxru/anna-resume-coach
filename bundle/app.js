import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";
import { QUESTIONS, CATEGORIES, STOPWORDS, PHRASES } from "./data/questions.js";

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };

/* ------------------------------------------------------------------ text */

const S = {
  en: {
    app: "Resume & Interview Coach",
    tabMatch: "Match", tabCv: "CV", tabPractice: "Practice",
    matchTitle: "Your CV against this job",
    matchIntro: "Paste the ad and your CV. The comparison runs on your own device, and nothing on this screen spends credits.",
    cvLabel: "Your CV", cvPh: "Paste your CV here, or fill in the CV tab",
    jobLabel: "The job ad", jobPh: "Paste the job ad here",
    compare: "Compare", useCvTab: "Use the CV from the CV tab",
    score: "Keyword coverage", of: "of", wordsInAd: "key words in the ad",
    matched: "You already say", missing: "Missing from your CV", noneMatched: "Nothing matched yet.",
    missingHelp: "These are the words the ad uses that your CV does not. Put the true ones into your CV in your own words.",
    needBoth: "Paste both the ad and your CV first.",
    cvTitle: "Your CV", cvIntro: "Fill this in once. It stays on your device and it is what the comparison and the export use.",
    name: "Name", title: "Title", email: "Email", phone: "Phone", city: "City",
    summary: "Profile", summaryPh: "Three lines on what you do and what you are good at",
    experience: "Experience", experiencePh: "One line per bullet, for example: Cut checkout drop-off by 18% by rewriting the payment step",
    education: "Education", educationPh: "One line per entry", skills: "Skills", skillsPh: "Comma separated, for example: TypeScript, React, user research",
    lint: "Check my CV", exportText: "Copy as text", exportMd: "Copy as Markdown", copied: "Copied",
    copyFail: "Copying did not work here. Select the text and copy it yourself.",
    lintClean: "Nothing to fix. That is unusual, so read it once more yourself.",
    needCv: "Fill in a little of the CV first.",
    practiceTitle: "Practice the interview",
    practiceIntro: "Questions by the kind of job you are going for. Write your answer in the four boxes, or use the timer and speak it out loud.",
    category: "Kind of job", nextQuestion: "Another question", timer: "Start the clock", stopTimer: "Stop",
    situation: "Situation", task: "Task", action: "What you did", result: "Result",
    saveAnswer: "Save this answer", remove: "Remove", savedTitle: "Your answers", noAnswers: "No answers saved yet.",
    aiTitle: "AI, when you want it",
    aiIntro: "The comparison, the CV check and the practice bank never use credits. These three do, and each says how much before it runs.",
    bulletTitle: "Rewrite one bullet", bulletHelp: "Takes one line from your experience and rewrites it for this ad, without inventing anything.",
    bulletPh: "Paste the line to rewrite", bulletRun: "Rewrite it",
    letterTitle: "A cover letter paragraph", letterHelp: "Writes one paragraph that connects your CV to this ad. You edit it before you send anything.",
    letterRun: "Write the paragraph",
    scoreTitle: "Score this answer", scoreHelp: "Reads your STAR answer and says what is missing, in two or three sentences.",
    scoreRun: "Score it",
    estimate: "About {n} credits", confirm: "This will use about {n} credits. Continue?", continue: "Continue", cancel: "Cancel",
    spent: "That used {n} credits.", spentUnknown: "Done.",
    working: "Working", stopWaiting: "Stop waiting", stopped: "Stopped waiting. The request may still finish and cost credits.",
    err: "That did not work. Try again in a moment.", quota: "You are out of credits for now. The rest of the app still works.",
    offline: "Running without the host: what you write is kept in this window only.",
    disclaimer: "Your CV stays on this device unless you copy it out. Nothing is sent anywhere by this app.",
  },
  nb: {
    app: "CV- og intervjutrener",
    tabMatch: "Match", tabCv: "CV", tabPractice: "Øv",
    matchTitle: "CV-en din mot denne jobben",
    matchIntro: "Lim inn annonsen og CV-en. Sammenligningen skjer på din egen enhet, og ingenting her bruker kreditter.",
    cvLabel: "CV-en din", cvPh: "Lim inn CV-en her, eller fyll ut CV-fanen",
    jobLabel: "Stillingen", jobPh: "Lim inn annonseteksten her",
    compare: "Sammenlign", useCvTab: "Bruk CV-en fra CV-fanen",
    score: "Dekning av nøkkelord", of: "av", wordsInAd: "nøkkelord i annonsen",
    matched: "Dette sier du allerede", missing: "Mangler i CV-en", noneMatched: "Ingen treff ennå.",
    missingHelp: "Dette er ordene annonsen bruker som CV-en din ikke har. Ta med de som er sanne, med egne ord.",
    needBoth: "Lim inn både annonsen og CV-en først.",
    cvTitle: "CV-en din", cvIntro: "Fyll dette ut én gang. Det blir på enheten din, og det er dette sammenligningen og eksporten bruker.",
    name: "Navn", title: "Tittel", email: "E-post", phone: "Telefon", city: "Sted",
    summary: "Profil", summaryPh: "Tre linjer om hva du gjør og hva du er god på",
    experience: "Erfaring", experiencePh: "Én linje per punkt, for eksempel: Kuttet frafall i kassen med 18 % ved å skrive om betalingssteget",
    education: "Utdanning", educationPh: "Én linje per post", skills: "Ferdigheter", skillsPh: "Kommaseparert, for eksempel: TypeScript, React, brukerinnsikt",
    lint: "Sjekk CV-en", exportText: "Kopier som tekst", exportMd: "Kopier som Markdown", copied: "Kopiert",
    copyFail: "Kopiering virket ikke her. Merk teksten og kopier selv.",
    lintClean: "Ingenting å rette. Det er uvanlig, så les gjennom en gang selv.",
    needCv: "Fyll inn litt av CV-en først.",
    practiceTitle: "Øv på intervjuet",
    practiceIntro: "Spørsmål etter typen jobb du søker. Skriv svaret i de fire boksene, eller bruk klokken og si det høyt.",
    category: "Type jobb", nextQuestion: "Nytt spørsmål", timer: "Start klokken", stopTimer: "Stopp",
    situation: "Situasjon", task: "Oppgave", action: "Hva du gjorde", result: "Resultat",
    saveAnswer: "Lagre svaret", remove: "Fjern", savedTitle: "Svarene dine", noAnswers: "Ingen svar lagret ennå.",
    aiTitle: "KI, når du vil",
    aiIntro: "Sammenligningen, CV-sjekken og spørsmålene bruker aldri kreditter. Disse tre gjør det, og hver av dem sier hvor mye før den kjører.",
    bulletTitle: "Skriv om ett punkt", bulletHelp: "Tar én linje fra erfaringen din og skriver den om for denne annonsen, uten å dikte.",
    bulletPh: "Lim inn linjen som skal skrives om", bulletRun: "Skriv den om",
    letterTitle: "Et avsnitt til søknaden", letterHelp: "Skriver ett avsnitt som binder CV-en til annonsen. Du redigerer det før du sender noe.",
    letterRun: "Skriv avsnittet",
    scoreTitle: "Vurder dette svaret", scoreHelp: "Leser STAR-svaret ditt og sier hva som mangler, i to eller tre setninger.",
    scoreRun: "Vurder det",
    estimate: "Cirka {n} kreditter", confirm: "Dette bruker cirka {n} kreditter. Fortsette?", continue: "Fortsett", cancel: "Avbryt",
    spent: "Det brukte {n} kreditter.", spentUnknown: "Ferdig.",
    working: "Jobber", stopWaiting: "Slutt å vente", stopped: "Sluttet å vente. Forespørselen kan fortsatt bli fullført og koste kreditter.",
    err: "Det virket ikke. Prøv igjen om litt.", quota: "Du har ikke flere kreditter nå. Resten av appen virker fortsatt.",
    offline: "Kjører uten vert: det du skriver holdes bare i dette vinduet.",
    disclaimer: "CV-en blir på denne enheten til du kopierer den ut. Appen sender ingenting videre.",
  },
};

let lang = "en";
let anna = null;
let profile = { name: "", title: "", email: "", phone: "", city: "", summary: "", experience: "", education: "", skills: "" };
let cvText = "";
let jobText = "";
let match = null;
let answers = [];
let current = { cat: "general", idx: 0 };
let timer = null;
let timerLeft = 0;
let busyTimer = null;
let stopRequested = false;

const t = (k, vars) => {
  const s = (S[lang] && S[lang][k]) || S.en[k] || k;
  return vars ? s.replace(/\{(\w+)\}/g, (_, v) => (vars[v] ?? "")) : s;
};

/* --------------------------------------------------------------- storage */

async function load(key, fallback) {
  if (!anna) return fallback;
  try { const r = await anna.storage.get({ key: "resume-coach:" + key }); return r && r.value !== undefined && r.value !== null ? r.value : fallback; }
  catch { return fallback; }
}
async function save(key, value) {
  if (!anna) return;
  try { await anna.storage.set({ key: "resume-coach:" + key, value }); } catch { /* keep working */ }
}

/* ------------------------------------------------------- keyword engine */

const WORD = /[\p{L}\p{N}][\p{L}\p{N}+#.-]*/gu;

function stem(word) {
  let w = word;
  for (const suffix of ["ingene", "ing", "heten", "het", "else", "ene", "ane", "ene", "er", "en", "et", "s", "e"]) {
    if (w.length > suffix.length + 3 && w.endsWith(suffix)) { w = w.slice(0, -suffix.length); break; }
  }
  return w;
}

function tokensOf(text) {
  const out = [];
  const flat = String(text || "").toLowerCase().replace(/\s+/g, " ");
  for (const m of flat.matchAll(WORD)) {
    const raw = m[0].replace(/^[.-]+|[.-]+$/g, "");
    if (!raw || raw.length < 3) continue;
    if (/^\d+$/.test(raw)) continue;
    if (STOPWORDS.has(raw)) continue;
    out.push(raw);
  }
  return out;
}

function analyseAd(adText, cv) {
  const adTokens = tokensOf(adText);
  const counts = new Map();
  for (const token of adTokens) counts.set(token, (counts.get(token) || 0) + 1);

  // Two-word phrases count as one keyword and replace their parts.
  const phrases = [];
  const lowerAd = String(adText || "").toLowerCase();
  for (const phrase of PHRASES) {
    if (lowerAd.includes(phrase)) {
      phrases.push(phrase);
      for (const part of phrase.split(" ")) counts.delete(part);
    }
  }

  const cvTokens = new Set(tokensOf(cv).map(stem));
  const lowerCv = String(cv || "").toLowerCase();

  const matched = [];
  const missing = [];
  for (const [word, count] of counts) {
    const hit = cvTokens.has(stem(word)) || lowerCv.includes(word);
    (hit ? matched : missing).push({ word, count });
  }
  for (const phrase of phrases) {
    const hit = lowerCv.includes(phrase);
    (hit ? matched : missing).push({ word: phrase, count: 2 });
  }

  matched.sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  missing.sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  const total = matched.length + missing.length;
  return { matched, missing, total, score: total ? Math.round((matched.length / total) * 100) : 0 };
}

/* --------------------------------------------------------------- CV lint */

const WEAK_OPENERS = [
  "responsible for", "helped with", "worked on", "assisted with", "involved in", "duties included",
  "ansvarlig for", "jobbet med", "var med på", "bidro med", "arbeidet med",
];

function cvBullets() {
  return String(profile.experience || "")
    .split("\n")
    .map((s) => s.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean);
}

function lintCv() {
  const issues = [];
  const add = (key, vars) => issues.push({ key, vars });

  if (!profile.name.trim()) add("lintName");
  if (!profile.email.trim() && !profile.phone.trim()) add("lintContact");
  if (tokensOf(profile.summary).length < 25) add("lintSummary");

  const bullets = cvBullets();
  if (bullets.length < 3) add("lintFewBullets");
  const noNumber = bullets.filter((b) => !/\d/.test(b)).length;
  if (noNumber) add("lintNumbers", { n: noNumber });
  const long = bullets.filter((b) => b.length > 220).length;
  if (long) add("lintLong", { n: long });
  const weak = bullets.filter((b) => WEAK_OPENERS.some((w) => b.toLowerCase().startsWith(w))).length;
  if (weak) add("lintWeak", { n: weak });

  const skills = String(profile.skills || "").split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
  if (skills.length < 5) add("lintSkills", { n: skills.length });

  const words = tokensOf(`${profile.summary} ${profile.experience} ${profile.education}`).length;
  if (words > 700) add("lintLength", { n: words });
  return issues;
}

const LINT_TEXT = {
  lintName: { en: "Add your name at the top.", nb: "Ha med navnet ditt øverst." },
  lintContact: { en: "Add an email or a phone number, or both.", nb: "Ha med e-post eller telefon, eller begge." },
  lintSummary: { en: "The profile is short. Three lines on what you do and what you are good at.", nb: "Profilen er kort. Tre linjer om hva du gjør og hva du er god på." },
  lintFewBullets: { en: "Fewer than three lines under experience. Most readers want at least three.", nb: "Færre enn tre linjer under erfaring. De fleste vil se minst tre." },
  lintNumbers: {
    en: "{n} lines have no number in them. Sizes, times and results are what get remembered.",
    one: { en: "One line has no number in it. Sizes, times and results are what get remembered." },
    nb: "{n} linjer har ingen tall. Størrelser, tider og resultater er det folk husker.",
  },
  lintLong: {
    en: "{n} lines are long. Keep each one to a single breath.",
    one: { en: "One line is long. Keep it to a single breath." },
    nb: "{n} linjer er lange. Hold hver linje til ett åndedrag.",
  },
  lintWeak: {
    en: "{n} lines open with a phrase that says nothing. Start with the verb.",
    one: { en: "One line opens with a phrase that says nothing. Start with the verb." },
    nb: "{n} linjer starter med en frase som ikke sier noe. Start med verbet.",
  },
  lintSkills: {
    en: "Only {n} skills listed. Name the tools and methods you actually use.",
    one: { en: "Only one skill listed. Name the tools and methods you actually use." },
    nb: "Bare {n} ferdigheter oppført. Navngi verktøyene og metodene du faktisk bruker.",
  },
  lintLength: { en: "{n} words. Two pages is the ceiling for almost every job.", nb: "{n} ord. To sider er taket for nesten alle jobber." },
};

/* --------------------------------------------------------------- export */

function cvAsText(markdown) {
  const b = markdown ? "**" : "";
  const lines = [];
  if (profile.name) lines.push(`${b}${profile.name}${b}${profile.title ? " — " + profile.title : ""}`);
  const contact = [profile.email, profile.phone, profile.city].filter(Boolean).join(" · ");
  if (contact) lines.push(contact);
  if (profile.summary.trim()) lines.push("", `${b}${t("summary")}${b}`, profile.summary.trim());
  if (profile.experience.trim()) {
    lines.push("", `${b}${t("experience")}${b}`);
    for (const bullet of cvBullets()) lines.push(`- ${bullet}`);
  }
  if (profile.education.trim()) {
    lines.push("", `${b}${t("education")}${b}`);
    for (const line of profile.education.split("\n").map((s) => s.trim()).filter(Boolean)) lines.push(`- ${line}`);
  }
  if (profile.skills.trim()) lines.push("", `${b}${t("skills")}${b}`, profile.skills.trim());
  return lines.join("\n");
}

/* ------------------------------------------------------------- rendering */

function setTab(name) {
  status("");
  document.querySelectorAll("#tabs button").forEach((b) => {
    const on = b.dataset.tab === name;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  for (const v of ["match", "cv", "practice"]) {
    const node = $("view-" + v);
    if (node) node.hidden = v !== name;
  }
  if (name === "cv") renderCv();
  if (name === "practice") renderPractice();
  window.scrollTo(0, 0);
}

function status(msg, isError) {
  const node = $("status");
  node.textContent = msg || "";
  node.classList.toggle("error", !!isError);
}

function renderMatch() {
  const box = $("matchOut");
  box.innerHTML = "";
  if (!match) { box.appendChild(el("p", "empty", t("needBoth"))); return; }

  const head = el("div", "score-card");
  head.appendChild(el("span", "score-label", t("score")));
  const value = el("span", "score-value", `${match.score}%`);
  head.appendChild(value);
  head.appendChild(el("span", "score-detail", `${match.matched.length} ${t("of")} ${match.total} ${t("wordsInAd")}`));
  const bar = el("div", "bar");
  const fill = el("div", "bar-fill");
  fill.style.width = Math.max(2, match.score) + "%";
  bar.appendChild(fill);
  head.appendChild(bar);
  box.appendChild(head);

  box.appendChild(el("h3", "", t("matched")));
  const have = el("div", "chips");
  if (!match.matched.length) have.appendChild(el("p", "empty", t("noneMatched")));
  for (const item of match.matched.slice(0, 40)) {
    const chip = el("span", "chip good", item.word);
    have.appendChild(chip);
  }
  box.appendChild(have);

  box.appendChild(el("h3", "", t("missing")));
  const miss = el("div", "chips");
  for (const item of match.missing.slice(0, 40)) {
    const chip = el("span", "chip", item.word);
    if (item.count > 1) chip.appendChild(el("b", "chip-count", ` ${item.count}`));
    miss.appendChild(chip);
  }
  box.appendChild(miss);
  box.appendChild(el("p", "hint", t("missingHelp")));
}

function renderCv() {
  for (const key of ["name", "title", "email", "phone", "city", "summary", "experience", "education", "skills"]) {
    const node = $("cv-" + key);
    if (node && node.value !== profile[key]) node.value = profile[key];
  }
  const box = $("lintOut");
  box.innerHTML = "";
}

function renderPractice() {
  const q = QUESTIONS.filter((x) => x.cat === current.cat)[current.idx % QUESTIONS.filter((x) => x.cat === current.cat).length];
  $("question").textContent = q ? q[lang] || q.en : "";
  $("qcount").textContent = `${current.idx + 1} / ${QUESTIONS.filter((x) => x.cat === current.cat).length}`;
  renderAnswers();
}

function renderAnswers() {
  const box = $("answerList");
  box.innerHTML = "";
  if (!answers.length) { box.appendChild(el("p", "empty", t("noAnswers"))); return; }
  for (const a of answers) {
    const row = el("div", "answer");
    row.appendChild(el("p", "answer-q", a.question));
    row.appendChild(el("p", "answer-text", a.text));
    const del = el("button", "ghost quiet small", t("remove"));
    del.onclick = () => { answers = answers.filter((x) => x !== a); save("answers", answers); renderAnswers(); };
    row.appendChild(del);
    box.appendChild(row);
  }
}

/* -------------------------------------------------------------------- AI */

const AI_BULLET = 2;
const AI_LETTER = 6;
const AI_SCORE = 3;

function explainError(err) {
  const code = err && (err.code || (err.error && err.error.code));
  if (code === "quota_exceeded" || code === -32011) return t("quota");
  return t("err");
}

function startBusy(label) {
  stopRequested = false;
  const started = Date.now();
  status(label + "…");
  $("busy").hidden = false;
  clearInterval(busyTimer);
  busyTimer = setInterval(() => {
    const s = Math.round((Date.now() - started) / 1000);
    status(`${label}… ${s}s`);
  }, 1000);
}
function endBusy() { clearInterval(busyTimer); busyTimer = null; $("busy").hidden = true; }

async function callModel(prompt, maxTokens) {
  if (!anna) throw new Error("no-host");
  const r = await anna.llm.complete({ messages: [{ role: "user", content: prompt }], maxTokens });
  const out = (r && r.content && r.content.text) || "";
  const credits = r && r.usage && typeof r.usage.credits === "number" ? r.usage.credits : null;
  return { out, credits };
}

function confirmCost(n, run) {
  const box = $("confirm");
  box.innerHTML = "";
  box.hidden = false;
  box.appendChild(el("p", "", t("confirm", { n })));
  const yes = el("button", "primary", t("continue"));
  const no = el("button", "ghost", t("cancel"));
  yes.onclick = () => { box.hidden = true; run(); };
  no.onclick = () => { box.hidden = true; };
  box.append(yes, no);
}

function reportSpent(credits) {
  if (credits === null) return status(t("spentUnknown"));
  status(t("spent", { n: Math.round(credits * 10) / 10 }));
}

function showOut(id, value) {
  const box = $(id);
  box.hidden = false;
  box.textContent = value;
}

async function runBullet() {
  const line = $("bullet").value.trim();
  if (!line) return status(t("needCv"), true);
  confirmCost(AI_BULLET, async () => {
    startBusy(t("bulletRun"));
    try {
      const ad = jobText || $("job").value;
      const prompt = `Rewrite this CV line so it speaks to the job ad. Keep it to one line, start with a strong verb, keep every fact and number that is already there, and invent nothing. Write in ${lang === "nb" ? "Norwegian" : "English"}. Return only the rewritten line.\n\nLine: ${line}\n\nJob ad (excerpt):\n${String(ad).slice(0, 3000)}`;
      const { out, credits } = await callModel(prompt, 400);
      if (stopRequested) return;
      showOut("bulletOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

async function runLetter() {
  const ad = (jobText || $("job").value || "").trim();
  if (!ad) return status(t("needBoth"), true);
  confirmCost(AI_LETTER, async () => {
    startBusy(t("letterRun"));
    try {
      const prompt = `Write one paragraph for a cover letter, four to six sentences, that connects this CV to this job ad. Use only what is in the CV, invent nothing, no greeting and no sign-off. Write in ${lang === "nb" ? "Norwegian" : "English"}.\n\nCV:\n${cvAsText(false).slice(0, 4000)}\n\nJob ad:\n${ad.slice(0, 4000)}`;
      const { out, credits } = await callModel(prompt, 700);
      if (stopRequested) return;
      showOut("letterOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

async function runScore() {
  const answer = starText();
  if (!answer.trim()) return status(t("needCv"), true);
  confirmCost(AI_SCORE, async () => {
    startBusy(t("scoreRun"));
    try {
      const q = $("question").textContent;
      const prompt = `Read this interview answer to the question below and say in two or three sentences what is missing or vague. Be specific and kind, and do not rewrite it for them. Write in ${lang === "nb" ? "Norwegian" : "English"}.\n\nQuestion: ${q}\n\nAnswer: ${answer}`;
      const { out, credits } = await callModel(prompt, 500);
      if (stopRequested) return;
      showOut("scoreOut", out.trim());
      reportSpent(credits);
    } catch (e) { status(explainError(e), true); }
    finally { endBusy(); }
  });
}

/* ------------------------------------------------------------------ wire */

function starText() {
  const parts = ["situation", "task", "action", "result"]
    .map((k) => { const v = $("star-" + k).value.trim(); return v ? `${t(k)}: ${v}` : ""; })
    .filter(Boolean);
  return parts.join("\n");
}

async function copyText(value) {
  try { await navigator.clipboard.writeText(value); status(t("copied")); return; }
  catch { /* fall through */ }
  const ta = $("copyFallback");
  ta.value = value;
  ta.hidden = false;
  ta.focus();
  ta.select();
  status(t("copyFail"), true);
}

function profileFromCvTab() {
  for (const key of ["name", "title", "email", "phone", "city", "summary", "experience", "education", "skills"]) {
    const node = $("cv-" + key);
    if (node) profile[key] = node.value;
  }
  save("profile", profile);
}

function applyText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
  $("lang").value = lang;
  $("bulletCost").textContent = t("estimate", { n: AI_BULLET });
  $("letterCost").textContent = t("estimate", { n: AI_LETTER });
  $("scoreCost").textContent = t("estimate", { n: AI_SCORE });
  if (match) renderMatch();
  const catSel = $("cat");
  if (catSel && catSel.options.length) {
    let i = 0;
    for (const [, label] of Object.entries(CATEGORIES)) {
      if (catSel.options[i]) catSel.options[i].textContent = label[lang] || label.en;
      i += 1;
    }
  }
  renderPractice();
}

function wire() {
  document.querySelectorAll("#tabs button").forEach((b) => { b.onclick = () => setTab(b.dataset.tab); });
  $("lang").onchange = (e) => { lang = e.target.value; save("lang", lang); applyText(); renderCv(); };

  $("compare").onclick = () => {
    cvText = $("cv").value.trim() || cvAsText(false);
    jobText = $("job").value.trim();
    if (!cvText || !jobText) { match = null; renderMatch(); return status(t("needBoth"), true); }
    match = analyseAd(jobText, cvText);
    save("job", jobText);
    renderMatch();
  };
  $("useCvTab").onclick = () => { profileFromCvTab(); $("cv").value = cvAsText(false); status(""); };

  for (const key of ["name", "title", "email", "phone", "city", "summary", "experience", "education", "skills"]) {
    const node = $("cv-" + key);
    if (node) node.oninput = () => { profile[key] = node.value; save("profile", profile); };
  }

  $("lint").onclick = () => {
    profileFromCvTab();
    const issues = lintCv();
    const box = $("lintOut");
    box.innerHTML = "";
    if (!issues.length) { box.appendChild(el("p", "empty", t("lintClean"))); return; }
    const ul = el("ul", "lint");
    for (const issue of issues) {
      const entry = LINT_TEXT[issue.key] || {};
      const singular = issue.vars && issue.vars.n === 1 && entry.one;
      const text = (singular ? entry.one[lang] || entry.one.en : entry[lang] || entry.en) || issue.key;
      ul.appendChild(el("li", "", text.replace(/\{n\}/g, String((issue.vars && issue.vars.n) ?? ""))));
    }
    box.appendChild(ul);
  };
  $("exportText").onclick = () => { profileFromCvTab(); copyText(cvAsText(false)); };
  $("exportMd").onclick = () => { profileFromCvTab(); copyText(cvAsText(true)); };

  const cat = $("cat");
  cat.innerHTML = "";
  for (const [key, label] of Object.entries(CATEGORIES)) {
    const o = document.createElement("option");
    o.value = key;
    o.textContent = label[lang] || label.en;
    cat.appendChild(o);
  }
  cat.value = current.cat;
  cat.onchange = (e) => { current = { cat: e.target.value, idx: 0 }; renderPractice(); };
  $("nextQuestion").onclick = () => { current.idx += 1; for (const k of ["situation", "task", "action", "result"]) $("star-" + k).value = ""; $("scoreOut").hidden = true; renderPractice(); };

  $("startTimer").onclick = () => {
    if (timer) return;
    timerLeft = 120;
    const tick = () => {
      const m = Math.floor(timerLeft / 60), s = timerLeft % 60;
      $("timer").textContent = `${m}:${String(s).padStart(2, "0")}`;
      if (timerLeft <= 0) { clearInterval(timer); timer = null; $("timer").textContent = t("stopTimer"); return; }
      timerLeft -= 1;
    };
    tick();
    timer = setInterval(tick, 1000);
  };
  $("stopTimer").onclick = () => { if (timer) { clearInterval(timer); timer = null; } $("timer").textContent = ""; };

  $("saveAnswer").onclick = () => {
    const text = starText();
    if (!text.trim()) return status(t("needCv"), true);
    answers = [{ question: $("question").textContent, text, at: new Date().toISOString() }, ...answers].slice(0, 40);
    save("answers", answers);
    renderAnswers();
    status("");
  };

  $("bulletRun").onclick = runBullet;
  $("letterRun").onclick = runLetter;
  $("scoreRun").onclick = runScore;
  $("stopBtn").onclick = () => { stopRequested = true; endBusy(); status(t("stopped")); };
}

async function main() {
  try { anna = await AnnaAppRuntime.connect(); } catch { anna = null; }
  const nav = (navigator.language || "en").toLowerCase();
  lang = nav.startsWith("nb") || nav.startsWith("no") ? "nb" : "en";
  const storedLang = await load("lang", null);
  if (storedLang === "en" || storedLang === "nb") lang = storedLang;

  const storedProfile = await load("profile", null);
  if (storedProfile && typeof storedProfile === "object") profile = { ...profile, ...storedProfile };
  answers = await load("answers", []);
  if (!Array.isArray(answers)) answers = [];
  const storedJob = await load("job", "");
  if (typeof storedJob === "string") jobText = storedJob;

  applyText();
  wire();
  if (jobText) $("job").value = jobText;
  $("cv").value = cvAsText(false);
  setTab("match");
  renderMatch();
  if (anna) {
    try { await anna.window.set_title({ title: t("app") }); } catch { /* older hosts */ }
    try { await anna.window.ready({}); } catch { /* older hosts */ }
  } else {
    status(t("offline"));
  }
}

main();
