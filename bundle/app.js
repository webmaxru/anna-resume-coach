import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";

const APP = { slug: "resume-coach" };
const I18N = {
  en: { title: "Resume & Interview Coach", tabTailor: "Tailor", tabInter: "Interview", cvH: "Your CV", cvFile: "Load a .txt file (or paste below)", cvPh: "Paste your CV text",
    jobH: "The job ad", jobPh: "Paste the job ad", tone: "Tone", tPro: "Professional", tWarm: "Warm", tShort: "Short and direct", tailorBtn: "Tailor my application",
    match: "Match", strengths: "Strengths", gaps: "Gaps", tailoredCv: "Tailored CV", letter: "Cover letter", copy: "Copy",
    interHelp: "Uses the CV and job ad from the Tailor tab.", startBtn: "Start mock interview", ansPh: "Type your answer", mic: "Dictate", fbBtn: "Get feedback",
    nextQ: "Next question", finish: "See summary", question: "Question", score: "Score", good: "What worked", improve: "Improve", sample: "Stronger answer",
    avg: "Average score", needBoth: "Add your CV and the job ad first.", needAns: "Type an answer first.", working: "Working...", err: "Something went wrong. Try again.",
    quota: "You are out of credits for now.", copied: "Copied", copyFail: "Could not copy", again: "Practice again",
    disclaimer: "AI can make mistakes. Check every fact in the CV and letter before you send them. Your CV is stored only in this app." },
  nb: { title: "CV- og intervjutrener", tabTailor: "Tilpass", tabInter: "Intervju", cvH: "Din CV", cvFile: "Last inn en .txt-fil (eller lim inn under)", cvPh: "Lim inn CV-teksten din",
    jobH: "Stillingsannonsen", jobPh: "Lim inn stillingsannonsen", tone: "Tone", tPro: "Profesjonell", tWarm: "Varm", tShort: "Kort og direkte", tailorBtn: "Tilpass søknaden min",
    match: "Match", strengths: "Styrker", gaps: "Hull", tailoredCv: "Tilpasset CV", letter: "Søknadsbrev", copy: "Kopier",
    interHelp: "Bruker CV og stillingsannonse fra Tilpass-fanen.", startBtn: "Start prøveintervju", ansPh: "Skriv svaret ditt", mic: "Diktér", fbBtn: "Få tilbakemelding",
    nextQ: "Neste spørsmål", finish: "Se oppsummering", question: "Spørsmål", score: "Poeng", good: "Det som fungerte", improve: "Forbedre", sample: "Sterkere svar",
    avg: "Snittpoeng", needBoth: "Legg til CV og stillingsannonse først.", needAns: "Skriv et svar først.", working: "Jobber...", err: "Noe gikk galt. Prøv igjen.",
    quota: "Du har ikke flere kreditter akkurat nå.", copied: "Kopiert", copyFail: "Kunne ikke kopiere", again: "Øv på nytt",
    disclaimer: "KI kan ta feil. Sjekk alle fakta i CV og brev før du sender dem. CV-en lagres bare i denne appen." },
};

const $ = (id) => document.getElementById(id);
let anna = null, lang = "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const esc = (s) => { const d = document.createElement("div"); d.textContent = String(s ?? ""); return d.innerHTML; };
const setStatus = (m) => { $("status").textContent = m || ""; };
function busy(on) { document.body.classList.toggle("busy", on); if (on) setStatus(t("working")); }
function explain(e) { return e && e.code === "quota_exceeded" ? t("quota") : t("err"); }
function parseJson(text) {
  const s = String(text || ""), a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no json");
  return JSON.parse(s.slice(a, b + 1));
}
// One call, JSON reply. Retries once when the model wraps or breaks the JSON.
async function llm(content, maxTokens) {
  const parts = typeof content === "string" ? [{ type: "text", text: content }] : content;
  let last;
  for (let i = 0; i < 2; i++) {
    const r = await anna.llm.complete({ messages: [{ role: "user", content: parts }], maxTokens });
    try { return parseJson(r.content.text); } catch (e) { last = e; }
  }
  throw last;
}
async function sget(key, def) { try { const r = await anna.storage.get({ key: APP.slug + ":" + key }); return r.value ?? def; } catch { return def; } }
async function sset(key, value) { try { await anna.storage.set({ key: APP.slug + ":" + key, value }); } catch { setStatus(t("err")); } }
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => (e.placeholder = t(e.dataset.i18nPh)));
  document.querySelectorAll("option[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
}
const langName = () => (lang === "nb" ? "Norwegian (bokmål)" : "English");
// Read an image file, downscale, return {data, mime, url}.
function readImage(file) {
  return new Promise((res, rej) => {
    if (!file || file.size > 20 * 1024 * 1024) return rej(new Error("bad file"));
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const url2 = c.toDataURL("image/jpeg", 0.82); URL.revokeObjectURL(url);
      res({ data: url2.split(",")[1], mime: "image/jpeg", url: url2 });
    };
    img.onerror = () => rej(new Error("bad image"));
    img.src = url;
  });
}
function readText(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsText(file); });
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); setStatus(t("copied")); return; } catch {}
  const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); setStatus(t("copied")); } catch { setStatus(t("copyFail")); }
  ta.remove();
}
const list = (arr, tag) => `<${tag}>${(arr || []).map((x) => `<li>${esc(x)}</li>`).join("")}</${tag}>`;
function wireTabs(onTab) {
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => {
    document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll("main > section").forEach((s) => (s.hidden = s.id !== b.dataset.tab));
    if (onTab) onTab(b.dataset.tab);
  }));
}
async function boot(init) {
  try { anna = await AnnaAppRuntime.connect(); } catch { setStatus("Standalone preview (no host)."); }
  const nav = (navigator.language || "en").toLowerCase();
  lang = nav.startsWith("nb") || nav.startsWith("no") ? "nb" : "en";
  if (anna) {
    const s = await sget("lang", null); if (s === "en" || s === "nb") lang = s;
    try { await anna.window.set_title({ title: I18N[lang].title }); } catch {}
  }
  $("lang").value = lang;
  $("lang").onchange = async (e) => { lang = e.target.value; applyLang(); if (window.onLang) window.onLang(); if (anna) await sset("lang", lang); };
  applyLang();
  await init();
  if (anna) { try { await anna.window.ready({}); } catch {} }
}

let result = null, qs = [], qi = 0, scores = [];
const inputs = () => ({ cv: $("cv").value.trim().slice(0, 15000), job: $("job").value.trim().slice(0, 8000) });

async function tailor() {
  const { cv, job } = inputs();
  if (!cv || !job) return setStatus(t("needBoth"));
  busy(true);
  try {
    await sset("cv", cv); await sset("job", job);
    result = await llm(`You are a career coach. Compare the CV with the job ad. Never invent jobs, degrees, skills, dates or numbers that are not in the CV; ` +
      `only reorder, rephrase and emphasise what is there. If the ad needs something the CV lacks, list it under gaps. Tone: ${$("tone").value}. Write in ${langName()}.\n` +
      `CV:\n${cv}\n\nJOB AD:\n${job}\n\nReply with JSON only: {"match_percent":0,"strengths":["..."],"gaps":["..."],"tailored_cv":"plain text CV","cover_letter":"plain text letter, under 300 words"}`, 3500);
    renderOut(); setStatus("");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}
function renderOut() {
  const r = result, o = $("out"); o.hidden = false;
  o.innerHTML = `<h2>${esc(t("match"))}: ${esc(r.match_percent)}%</h2><h3>${esc(t("strengths"))}</h3>${list(r.strengths, "ul")}<h3>${esc(t("gaps"))}</h3>${list(r.gaps, "ul")}` +
    `<h3>${esc(t("tailoredCv"))} <button data-copy="cv">${esc(t("copy"))}</button></h3><div class="card"><pre>${esc(r.tailored_cv)}</pre></div>` +
    `<h3>${esc(t("letter"))} <button data-copy="letter">${esc(t("copy"))}</button></h3><div class="card"><pre>${esc(r.cover_letter)}</pre></div>`;
}

async function startInterview() {
  const { cv, job } = inputs();
  if (!cv || !job) return setStatus(t("needBoth"));
  busy(true);
  try {
    const out = await llm(`Write 6 interview questions for this job, mixing role-specific, behavioural and one about a gap in the CV. Write in ${langName()}.\n` +
      `CV:\n${cv}\n\nJOB AD:\n${job}\n\nReply with JSON only: {"questions":[{"q":"","tip":"what a good answer covers"}]}`, 1200);
    qs = (out.questions || []).slice(0, 6); if (!qs.length) throw new Error("empty");
    qi = 0; scores = []; $("sum").innerHTML = ""; showQ(); setStatus("");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}
function showQ() {
  $("qbox").hidden = false; $("fbbox").innerHTML = ""; $("ans").value = ""; $("fb").hidden = false;
  $("qnum").textContent = `${t("question")} ${qi + 1}/${qs.length}`; $("qtext").textContent = qs[qi].q; $("qtip").textContent = qs[qi].tip || "";
}
async function feedback() {
  const a = $("ans").value.trim(); if (!a) return setStatus(t("needAns"));
  busy(true);
  try {
    const { job } = inputs();
    const f = await llm(`You are a fair, kind interviewer. Job ad:\n${job}\n\nQuestion: ${qs[qi].q}\nCandidate answer: ${a}\n` +
      `Write in ${langName()}. Reply with JSON only: {"score":0,"good":"","improve":"","sample":"a stronger answer using only facts the candidate gave"} (score 1-10).`, 1000);
    scores.push(Number(f.score) || 0);
    const last = qi >= qs.length - 1;
    $("fbbox").innerHTML = `<div class="card"><b>${esc(t("score"))}: ${esc(f.score)}/10</b><h3>${esc(t("good"))}</h3><p>${esc(f.good)}</p><h3>${esc(t("improve"))}</h3><p>${esc(f.improve)}</p><h3>${esc(t("sample"))}</h3><p>${esc(f.sample)}</p>` +
      `<button id="next" class="primary">${esc(t(last ? "finish" : "nextQ"))}</button></div>`;
    $("fb").hidden = true;
    $("next").onclick = () => { if (last) summary(); else { qi++; showQ(); } };
    setStatus("");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}
function summary() {
  $("qbox").hidden = true;
  const avg = scores.length ? (scores.reduce((x, y) => x + y, 0) / scores.length).toFixed(1) : "0";
  $("sum").innerHTML = `<div class="card"><h2>${esc(t("avg"))}: ${esc(avg)}/10</h2><button id="again" class="primary">${esc(t("again"))}</button></div>`;
  $("again").onclick = startInterview;
}

boot(async () => {
  $("cv").value = await sget("cv", ""); $("job").value = await sget("job", "");
  $("go").onclick = tailor; $("start").onclick = startInterview; $("fb").onclick = feedback;
  $("cvfile").onchange = async (e) => { try { $("cv").value = (await readText(e.target.files[0])).slice(0, 15000); } catch { setStatus(t("err")); } e.target.value = ""; };
  $("out").onclick = (e) => { const k = e.target.dataset?.copy; if (k) copyText(k === "cv" ? result.tailored_cv : result.cover_letter); };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    $("mic").hidden = false;
    $("mic").onclick = () => { try { const r = new SR(); r.lang = lang === "nb" ? "nb-NO" : "en-US"; r.onresult = (ev) => { $("ans").value += " " + ev.results[0][0].transcript; }; r.start(); } catch { setStatus(t("err")); } };
  }
  wireTabs();
  window.onLang = () => { if (result) renderOut(); if (qs.length && !$("qbox").hidden) showQ(); };
});
