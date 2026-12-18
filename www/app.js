const PROGRAM = {
  fundacion: [
    { day: 1, title: "Upper", focus: "Fuerza", weekday: "Lunes", exercises: [
      ["incline", "Press inclinado", "Pecho · multipower", "main", "6–8"],
      ["pecdeck", "Aperturas en máquina", "Pecho · pec deck", "second", "8–10"],
      ["pullup-a", "Dominadas asistidas", "Espalda · agarre amplio", "main", "8–10"],
      ["lateral", "Elevación lateral", "Hombro · polea", "iso", "8–10"],
      ["pendlay", "Remo Pendlay", "Espalda · barra", "second", "6–8"],
      ["oh-ext", "Extensión de tríceps", "Tríceps · por encima, polea", "iso", "8–10"],
      ["bayesian", "Curl bayesiano", "Bíceps · polea", "iso", "8–10"],
    ]},
    { day: 2, title: "Lower", focus: "Fuerza", weekday: "Martes", exercises: [
      ["legcurl-l", "Curl femoral tumbado", "Isquios", "second", "8–10"],
      ["squat", "Sentadilla", "Cuádriceps · multipower", "main", "6–8"],
      ["rdl", "Peso muerto rumano", "Isquios · barra", "main", "6–8"],
      ["legext", "Extensión de cuádriceps", "Cuádriceps", "second", "8–10"],
      ["crunch", "Crunch en polea", "Abdomen", "iso", "8–10"],
    ]},
    { day: 3, title: "Pull", focus: "Hipertrofia", weekday: "Jueves", exercises: [
      ["pullup-n", "Dominadas neutras", "Espalda", "main", "8–10"],
      ["chestrow", "Remo apoyado en pecho", "Espalda · máquina", "second", "8–10"],
      ["seatedrow", "Remo sentado", "Espalda · polea", "second", "10–12"],
      ["reardelt", "Pájaro unilateral", "Hombro posterior · polea", "iso", "10–12"],
      ["shrug", "Encogimientos", "Trapecio · máquina", "iso", "10–12"],
      ["cablecurl", "Curl en polea", "Bíceps", "iso", "10–12"],
      ["machinecurl", "Curl en máquina", "Bíceps", "iso", "12–15"],
    ]},
    { day: 4, title: "Push", focus: "Hipertrofia", weekday: "Viernes", exercises: [
      ["dbbench", "Press de banca", "Pecho · mancuernas", "main", "8–10"],
      ["ohp", "Press militar", "Hombro · máquina", "second", "8–10"],
      ["dbfly", "Aperturas", "Pecho · mancuernas", "second", "8–10"],
      ["lateral2", "Elevación lateral", "Hombro · polea", "iso", "10–12"],
      ["oh-ext2", "Extensión de tríceps", "Tríceps · por encima", "iso", "10–12"],
      ["kickback", "Patada de tríceps", "Tríceps · polea", "iso", "12–15"],
      ["legraise", "Elevación de piernas", "Abdomen", "iso", "10–20"],
    ]},
    { day: 5, title: "Legs", focus: "Hipertrofia", weekday: "Sábado", exercises: [
      ["legpress", "Prensa 45°", "Cuádriceps", "main", "8–10"],
      ["legcurl", "Curl femoral", "Isquios", "second", "10–12"],
      ["bulgarian", "Sentadilla búlgara", "Cuádriceps · mancuernas", "second", "8–10"],
      ["legext2", "Extensión de cuádriceps", "Cuádriceps", "second", "10–12"],
      ["adductor", "Aductores", "Aductor · máquina", "iso", "10–12"],
      ["abductor", "Abductores", "Abductor · máquina", "iso", "10–12"],
    ]},
  ],
  rampa: [
    { day: 1, title: "Upper", focus: "Fuerza", weekday: "Lunes", exercises: [
      ["incline-bb", "Press inclinado", "Pecho · barra", "main", "6–8"],
      ["crossover", "Cruce de poleas", "Pecho", "second", "10–12"],
      ["latpull", "Jalón amplio", "Espalda", "main", "8–10"],
      ["lat-db", "Elevación lateral", "Hombro · mancuerna", "iso", "10–12"],
      ["bbrow", "Remo con barra", "Espalda", "second", "6–8"],
      ["french", "Press francés", "Tríceps · barra", "iso", "8–10"],
      ["hammer", "Curl martillo", "Bíceps", "iso", "8–10"],
    ]},
    { day: 2, title: "Lower", focus: "Fuerza", weekday: "Martes", exercises: [
      ["seatedcurl", "Curl femoral sentado", "Isquios", "second", "8–10"],
      ["bbsquat", "Sentadilla", "Cuádriceps · barra", "main", "6–8"],
      ["dbrdl", "Peso muerto rumano", "Isquios · mancuernas", "main", "8–10"],
      ["hack", "Hack squat", "Cuádriceps", "second", "8–10"],
      ["legext-r", "Extensión de cuádriceps", "Cuádriceps", "second", "10–12"],
      ["calfpress", "Gemelo en prensa", "Gemelo", "iso", "8–10"],
      ["crunch-r", "Crunch en polea", "Abdomen", "iso", "10–12"],
    ]},
    { day: 3, title: "Pull", focus: "Hipertrofia", weekday: "Jueves", exercises: [
      ["neutralpull", "Jalón neutro", "Espalda", "main", "8–10"],
      ["machinerow", "Remo en máquina", "Espalda", "second", "8–10"],
      ["onearmrow", "Remo unilateral", "Espalda · polea", "second", "10–12"],
      ["facepull", "Face pull", "Hombro posterior", "iso", "12–15"],
      ["dbshrug", "Encogimientos", "Trapecio · mancuernas", "iso", "10–12"],
      ["preacher", "Curl predicador", "Bíceps", "iso", "10–12"],
      ["spider", "Curl araña", "Bíceps", "iso", "12–15"],
    ]},
    { day: 4, title: "Push", focus: "Hipertrofia", weekday: "Viernes", exercises: [
      ["bbbench", "Press de banca", "Pecho · barra", "main", "6–8"],
      ["dbohp", "Press militar", "Hombro · mancuernas", "second", "8–10"],
      ["lowfly", "Apertura baja", "Pecho · polea", "second", "10–12"],
      ["lat-c", "Elevación lateral", "Hombro · polea", "iso", "12–15"],
      ["pushdown", "Press de tríceps", "Tríceps · polea", "iso", "10–12"],
      ["overhead", "Extensión por encima", "Tríceps", "iso", "10–12"],
      ["abs-r", "Abdomen", "Core", "iso", "12–15"],
    ]},
    { day: 5, title: "Legs", focus: "Hipertrofia", weekday: "Sábado", exercises: [
      ["frontsquat", "Sentadilla frontal", "Cuádriceps", "main", "6–8"],
      ["legcurl-r", "Curl femoral", "Isquios", "second", "10–12"],
      ["lunge", "Zancadas", "Cuádriceps", "second", "8–10"],
      ["legext-r2", "Extensión de cuádriceps", "Cuádriceps", "second", "10–12"],
      ["hipthrust", "Hip thrust", "Glúteo", "main", "8–10"],
      ["calfraise", "Gemelos de pie", "Gemelo", "iso", "10–12"],
    ]},
  ],
};
const MEASURES = [
  ["cuello", "Cuello", "cm"], ["pecho", "Pecho", "cm"], ["cintura", "Cintura", "cm"],
  ["cadera", "Cadera", "cm"], ["brazo", "Brazo", "cm"], ["muslo", "Muslo", "cm"],
];
const PHOTOS = [["frente", "Frente"], ["perfil", "Perfil"], ["espalda", "Espalda"], ["pose", "Pose"]];
const SETS = {
  intro: { main: 2, second: 2, iso: 2 },
  base: { main: 3, second: 2, iso: 2 },
  sube: { main: 3, second: 3, iso: 2 },
  sube2: { main: 4, second: 3, iso: 3 },
  pico: { main: 4, second: 4, iso: 3 },
};

const KEY = "progressfitt-v1";
const OLD_KEY = "cuaderno-apk-v1";
let S = {
  week: 1, day: 1, view: "hoy", month: 1, name: "", startDate: "",
  logs: {}, renames: {}, hidden: [], extras: {}, extraSets: {},
  weeklyWeight: {}, months: {}, hint: true, restSecs: 90,
  accent: "rojo", done: {}, altOn: {}, gymOn: true, gymTime: "18:00", notifTimer: true, permAsked: false, onboarded: null, lastCheckin: "", snoozeUntil: "", height: "", bodyWeight: "", routine: null, setupStep: 1, recovery: {},
};
let recoveredFromBackup = false;
try {
  const raw = localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY) || "{}";
  Object.assign(S, JSON.parse(raw));
} catch (e) {
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY + ".bak") || "{}")); recoveredFromBackup = true; } catch (_) {}
}

let timerId = null;
let timerLeft = 0;
let timerEnd = 0;
let lastGymSig = "";
const LN = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
async function askNotifPerm() {
  const ln = LN();
  if (!ln) return false;
  try {
    let p = await ln.checkPermissions();
    if (p.display !== "granted") p = await ln.requestPermissions();
    return p.display === "granted";
  } catch (e) { return false; }
}
async function scheduleGym() {
  const ln = LN();
  if (!ln) return;
  try {
    await ln.cancel({ notifications: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ id: 100 + n })) });
    if (!S.gymOn || !Array.isArray(S.routine)) return;
    const [h, m] = (S.gymTime || "18:00").split(":").map(Number);
    const list = [];
    S.routine.forEach((d, i) => {
      if (d.rest) return;
      list.push({ id: 101 + i, title: "Hora de entrenar", body: "Hoy toca " + ((d.focus || d.title) || "entrenar") + ". ¡Vamos!", schedule: { on: { weekday: ((i + 1) % 7) + 1, hour: h, minute: m }, allowWhileIdle: true } });
    });
    if (list.length) await ln.schedule({ notifications: list });
  } catch (e) {}
}
function renderAvisos() {
  if (!$("tgTimer")) return;
  const timerOn=S.notifTimer !== false, gymOn=!!S.gymOn;
  $("tgTimer").classList.add("switch-row");
  $("tgGym").classList.add("switch-row");
  $("tgTimer").innerHTML = `<span>Aviso del cronómetro</span><i class="switch-track ${timerOn?"on":""}"><b></b></i>`;
  $("tgTimer").setAttribute("aria-pressed",String(timerOn));
  $("tgGym").innerHTML = `<span>Recordatorio para ir al gym</span><i class="switch-track ${gymOn?"on":""}"><b></b></i>`;
  $("tgGym").setAttribute("aria-pressed",String(gymOn));
  $("gymTime").value = S.gymTime || "18:00";
}
function weekDots() {
  const L = ["L", "M", "X", "J", "V", "S", "D"];
  return '<div class="dots" aria-label="Días de la semana">' + S.routine.map((d, i) => {
    const st = d.rest ? "rest" : (S.done[S.week + ":" + (i + 1)] ? "done" : "todo");
    const mark = d.rest ? "☾" : (st === "done" ? "✓" : "");
    return `<button type="button" class="dot ${st}${i + 1 === S.day ? " cur" : ""}" data-day="${i+1}" aria-label="${esc(d.title)}${d.rest ? ", descanso" : st === "done" ? ", completado" : ""}"><b>${L[i]}</b><i>${mark}</i></button>`;
  }).join("") + "</div>";
}

const ACCENTS = {
  rojo: ["Rojo", "#E5202E", "#FF3B47", "#fff", "#4a0a12"],
  naranja: ["Naranja", "#F26A1B", "#FF8A3D", "#000", "#4a2108"],
  amarillo: ["Amarillo", "#FFC400", "#FFD43B", "#000", "#4a3a05"],
  verde: ["Verde", "#22C55E", "#4ADE80", "#000", "#0b3a1c"],
  azul: ["Azul", "#2563EB", "#5B9BFF", "#fff", "#0a1f4a"],
  morado: ["Morado", "#7C3AED", "#A78BFA", "#fff", "#2a0f5a"],
  rosado: ["Rosado", "#EC4899", "#F472B6", "#000", "#4a0a2e"],
};
function applyAccent() {
  const a = ACCENTS[S.accent] || ACCENTS.rojo;
  const st = document.documentElement.style;
  st.setProperty("--acc", a[1]); st.setProperty("--acc-t", a[2]);
  st.setProperty("--acc-i", a[3]); st.setProperty("--glow", a[4]);
}
function renderSwatches() {
  const el = $("swatches");
  if (!el) return;
  el.innerHTML = Object.entries(ACCENTS).map(([k, a]) => `<button type="button" class="sw${k === (S.accent || "rojo") ? " on" : ""}" data-acc="${k}" style="background:${a[1]}" aria-label="${a[0]}" title="${a[0]}"></button>`).join("");
}
let remindShown = false;
function dayStr(d = new Date()) { return d.toLocaleDateString("sv-SE"); }
function daysBetween(a, b) { return Math.floor((new Date(b) - new Date(a)) / 864e5); }
function maybeRemind() {
  if (remindShown || !S.onboarded) return;
  remindShown = true;
  const today = dayStr();
  if (!S.lastCheckin) { S.lastCheckin = today; save(); return; }
  if (S.snoozeUntil && today < S.snoozeUntil) return;
  const n = daysBetween(S.lastCheckin, today);
  if (n < 30) return;
  $("remindText").textContent = "Han pasado " + n + " días desde tu última medición. Actualiza peso, medidas y fotos para ver tu avance.";
  $("remindModal").classList.add("show");
}

function save() {
  const { view, month, ...rest } = S;
  const payload = JSON.stringify(rest);
  try {
    const previous = localStorage.getItem(KEY);
    if (previous && previous !== payload && !recoveredFromBackup) {
      try { JSON.parse(previous); localStorage.setItem(KEY + ".bak", previous); } catch (_) { /* never replace a valid recovery copy with corrupt data */ }
    }
    localStorage.setItem(KEY, payload);
    if (localStorage.getItem(KEY) !== payload) throw new Error("No se pudo verificar el guardado");
    S.storageError = false;
    recoveredFromBackup = false;
    return true;
  } catch (err) {
    S.storageError = true;
    console.error("ProgressFitt storage error", err);
    if (typeof toast === "function") toast("No se pudo guardar. Exporta un backup y libera espacio.");
    return false;
  }
}
function blockOf(w) { return w <= 5 ? "fundacion" : "rampa"; }
function phaseOf(w) {
  if (w === 1 || w === 6) return "intro";
  if (w <= 5) return "base";
  if (w <= 8) return "sube";
  if (w <= 10) return "sube2";
  return "pico";
}
function monthOf(w) { return Math.floor((Math.max(1, w) - 1) / 4) + 1; }
function weeksOf(m) { return Array.from({length:4}, (_,i)=>(Math.max(1,+m)-1)*4+i+1); }
function dayDef(block, day) { return PROGRAM[block].find((d) => d.day === day); }
function exercises(block, day) {
  const base = dayDef(block, day).exercises.map((e) => ({ id: e[0], name: e[1], muscle: e[2], role: e[3], reps: e[4] }));
  const extra = S.extras[block + ":" + day] || [];
  return base.concat(extra).filter((ex) => !S.hidden.includes(block + ":" + day + ":" + ex.id)).map((ex) => ({
    ...ex,
    name: (S.renames[block + ":" + ex.id] || "").trim() || ex.name,
  }));
}
function setPlans(ex, week) {
  const phase = phaseOf(week);
  const n = SETS[phase][ex.role] || 2;
  const rows = [];
  for (let i = 0; i < n; i++) {
    let rpe = "8";
    if (phase === "intro") rpe = i === n - 1 ? "8–9" : "7–8";
    else if (i === n - 1) rpe = "fallo";
    else if (n >= 4 && i === 0) rpe = "7";
    else if (i === n - 2) rpe = "8–9";
    rows.push({ rpe });
  }
  const extra = S.extraSets[week + ":" + S.day + ":" + ex.id] || 0;
  for (let i = 0; i < extra; i++) rows.push({ rpe: phase === "intro" ? "8–9" : "fallo" });
  return rows;
}
function logKey(w, d, id, i) { return w + ":" + d + ":" + id + ":" + i; }
function esc(v) {
  const map = { "&": "amp", "<": "lt", ">": "gt", '"': "quot", "'": "#39" };
  return String(v ?? "").replace(/[&<>"']/g, (c) => "&" + map[c] + ";");
}
const $ = (id) => document.getElementById(id);

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function phaseNote(w) {
  const p = phaseOf(w);
  if (p === "intro") return ["Entrada", "Deja 1 a 3 reps en reserva. No hace falta llegar al fallo."];
  if (p === "base") return ["Base", "Volumen estable. La última serie va al fallo técnico."];
  if (p === "sube") return ["Volumen +", "Primera subida de series. Última serie al fallo."];
  if (p === "sube2") return ["Volumen ++", "Segunda subida. Si cierras el rango alto, sube el peso."];
  return ["Pico", "Las semanas más duras. Última serie al fallo."];
}

function renderPhasePanel() {
  const currentWeek=+S.week||1;
  const phase=phaseOf(currentWeek), phaseNames={intro:"Entrada",base:"Base",sube:"Volumen +",sube2:"Volumen ++",pico:"Pico"};
  const backupAge=S.lastBackupAt?daysBetween(S.lastBackupAt,dayStr()):999;
  const backupNote=backupAge>=30?`<p class="backup-note">Consejo: exporta una copia de seguridad. Tu progreso se guarda en este teléfono.</p>`:`<p class="muted">Copia local${S.lastBackupAt?` · último backup ${S.lastBackupAt}`:" · recuerda exportar periódicamente"}.</p>`;
  const panel=$("phasePanel");
  if(panel) panel.innerHTML=`<div class="phase-summary"><b>${phaseNames[phase]||phase}</b><span class="tag">Semana ${currentWeek}</span></div><p class="muted">Programa continuo, sin límite de semanas. ${phaseNote(currentWeek)[1]}</p>${backupNote}`;
}

function render() {
  if (needsSetup()) { renderSetup(); return; }
  document.body.classList.remove("setup");
  maybeRemind();
  if (!S.permAsked) { S.permAsked = true; save(); setTimeout(() => askNotifPerm().then(scheduleGym), 3300); }
  const gsig = JSON.stringify([S.gymOn, S.gymTime, (S.routine || []).map((d) => (d.rest ? 0 : 1))]);
  if (gsig !== lastGymSig) { lastGymSig = gsig; scheduleGym(); }
  const w = S.week;
  const block = blockOf(w);
  const [plabel, pnote] = phaseNote(w);
  $("weekNum").textContent = w;
  renderPhasePanel();
  $("who").textContent = S.name || "ProgressFitt";
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.view === S.view));
  ["hoy", "cuerpo", "rendimiento", "mas"].forEach((id) => { if ($(id)) $(id).hidden = S.view !== id; });
  if (S.view === "hoy") renderHoy();
  if (S.view === "cuerpo") renderBody();
  if (S.view === "rendimiento") renderPerformance();
  if (S.view === "mas") {
    $("restSecs").value = S.restSecs || 90;
    renderSwatches();
    renderAvisos();
    $("pdfName").value = S.name || "";
    $("pdfDate").value = S.startDate || "";
  }
}

function renderHoy() {
  if (!userHasRoutine()) { renderEmptyHoy(); return; }
  renderMyHoy();
}

function exerciseHtml(ex, idx, block) {
  const rows = setPlans(ex, S.week);
  const same = S.week > 1 && blockOf(S.week - 1) === block;
  const sets = rows.map((row, i) => {
    const cur = S.logs[logKey(S.week, S.day, ex.id, i)] || {};
    const prev = same ? S.logs[logKey(S.week - 1, S.day, ex.id, i)] : null;
    const phKg = prev?.kg ? String(prev.kg) : "kg";
    const phReps = prev?.reps ? String(prev.reps) : "reps";
    return `<div class="set"><span>${i + 1}</span>
      <input inputmode="decimal" placeholder="${esc(phKg)}" value="${esc(cur.kg || "")}" data-log="${ex.id}" data-set="${i}" data-field="kg">
      <input inputmode="decimal" placeholder="${esc(phReps)}" value="${esc(cur.reps || "")}" data-log="${ex.id}" data-set="${i}" data-field="reps">
      <em>${esc(row.rpe)}</em></div>`;
  }).join("");
  let prevLine = "";
  if (same) {
    const best = [];
    for (let i = 0; i < rows.length; i++) {
      const p = S.logs[logKey(S.week - 1, S.day, ex.id, i)];
      if (p?.kg) best.push(`${p.kg} kg × ${p.reps || "?"}`);
    }
    if (best.length) prevLine = `<p class="prev">Semana pasada: ${esc(best.join(" · "))}</p>`;
  }
  return `<article class="card"><div class="exhead"><span class="num">${String(idx + 1).padStart(2, "0")}</span><div>
    <button type="button" class="name" data-rename="${esc(ex.id)}">${esc(ex.name)}</button>
    <p class="muted">${esc(ex.muscle)} · ${esc(ex.reps)}</p>${prevLine}</div></div>
    <div class="cols"><span></span><span>Kg</span><span>Reps</span><span>RPE</span></div>${sets}
    <div class="tools">${same ? `<button type="button" class="ghost" data-copy="${esc(ex.id)}">Copiar kilos</button>` : ""}
    <button type="button" class="ghost" data-addset="${esc(ex.id)}">+ Serie</button>
    <button type="button" class="quiet" data-hide="${esc(ex.id)}">Quitar</button></div></article>`;
}

function renderBody() {
  const m = S.month;
  const weeks = weeksOf(m);
  const measures = S.months[m]?.measures || S.months[String(m)]?.measures || {};
  const maxMonth=Math.max(monthOf(S.week),...Object.keys(S.months||{}).map(Number).filter(Number.isFinite),1);
  $("months").innerHTML = Array.from({length:maxMonth},(_,i)=>i+1).map((n) => `<button type="button" class="${n === m ? "on" : ""}" data-month="${n}">Mes ${n}</button>`).join("");
  $("weights").innerHTML = weeks.map((w) => `<label>Semana ${w}<input inputmode="decimal" placeholder="kg" value="${esc(S.weeklyWeight[w] || "")}" data-ww="${w}"></label>`).join("");
  $("measures").innerHTML = MEASURES.map(([id, label, unit]) => `<label>${esc(label)}<input inputmode="decimal" placeholder="${unit}" value="${esc(measures[id] || "")}" data-measure="${id}"></label>`).join("");
  const prior=S.month>1?(S.months[String(S.month-1)]?.measures||{}):{};
  const changes=MEASURES.map(([id,label,unit])=>{const a=parseFloat(String(measures[id]||"").replace(",",".")),b=parseFloat(String(prior[id]||"").replace(",","."));if(!Number.isFinite(a)||!Number.isFinite(b))return null;const delta=a-b;return `<div class="mini-row"><span>${esc(label)}<small>Comparado con mes ${S.month-1}</small></span><b>${delta>0?"+":""}${delta.toFixed(1)} ${unit}</b></div>`;}).filter(Boolean);
  $("measureChanges").innerHTML=S.month>1?(changes.length?`<p class="muted">Cambio respecto al mes anterior</p>${changes.join("")}`:`<p class="muted">Añade medidas del mes anterior para ver los cambios.</p>`):`<p class="muted">Cuando registres el siguiente mes podrás comparar tus medidas.</p>`;
  $("notes").value = (S.months[m] || S.months[String(m)] || {}).notes || "";
  drawWeightChart();
  PHOTOS.forEach(async ([id, label]) => {
    const el = $("ph-" + id);
    if (!el) return;
    el.querySelector("b").textContent = label;
    const url = await loadPhoto(m + ":" + id);
    const img = el.querySelector("img");
    if (url) { img.src = url; img.hidden = false; } else img.hidden = true;
  });
  renderCompare();
  renderRecovery();
}

function renderRecovery() {
  const r=S.recovery?.[dayStr()]||{};
  ["recSleep","recEnergy","recSoreness","recMood","recNotes"].forEach((id,i)=>{const el=$(id);if(el && document.activeElement!==el)el.value=[r.sleep||"",r.energy||"",r.soreness||"",r.mood||"",r.notes||""][i];});
  const allRec=Object.entries(S.recovery||{}).sort((a,b)=>b[0].localeCompare(a[0]));
  const summary=$("recoverySummary");
  if(summary) summary.textContent=allRec.length?`Último registro: ${allRec[0][0]} · energía ${allRec[0][1].energy||"—"}/5 · agujetas ${allRec[0][1].soreness||"—"}/5.`:"Todavía no has guardado registros de recuperación.";
}

function drawWeightChart() {
  const svg = $("weightChart");
  if (!svg) return;
  const pts = [];
  for (let w = 1; w <= 12; w++) {
    const v = parseFloat(String(S.weeklyWeight[w] || "").replace(",", "."));
    if (!isNaN(v) && v > 0) pts.push({ w, v });
  }
  if (pts.length < 2) {
    svg.innerHTML = `<text x="12" y="70" fill="#a39e92" font-size="12">Añade al menos 2 pesos semanales</text>`;
    return;
  }
  const min = Math.min(...pts.map((p) => p.v)) - 1;
  const max = Math.max(...pts.map((p) => p.v)) + 1;
  const W = 320, H = 140, pad = 16;
  const x = (w) => pad + ((w - 1) / 11) * (W - pad * 2);
  const y = (v) => H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(p.w).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const dots = pts.map((p) => `<circle cx="${x(p.w)}" cy="${y(p.v)}" r="3.5" fill="#fff"/>`).join("");
  svg.innerHTML = `<path d="${line}" fill="none" stroke="#fff" stroke-width="2"/>${dots.replaceAll("#e23b2b", "#fff")}`;
}

async function renderCompare() {
  const pose = $("comparePose")?.value || "frente";
  const urlA = await loadPhoto("1:" + pose);
  const urlB = await loadPhoto(S.month + ":" + pose);
  const a = $("cmpA"), b = $("cmpB");
  if (a) { if (urlA) { a.src = urlA; a.style.opacity = 1; } else { a.removeAttribute("src"); a.style.opacity = 0.2; } }
  if (b) { if (urlB) { b.src = urlB; b.style.opacity = 1; } else { b.removeAttribute("src"); b.style.opacity = 0.2; } }
  if ($("cmpBLabel")) $("cmpBLabel").textContent = "Mes " + S.month;
}

function allExerciseRecords() {
  const out = new Map();
  const add = (ex) => { if (ex && ex.id) out.set(String(ex.id), {id:String(ex.id),name:ex.name || ex.id,muscle:ex.muscle || muscleGroup(ex.name) || "Otros",reps:ex.reps || ""}); };
  (S.routine || []).forEach(d => (d.exercises || []).forEach(add));
  return [...out.values()].sort((a,b)=>a.name.localeCompare(b.name,"es"));
}
function parseLogEntries() {
  const names = new Map(allExerciseRecords().map(x=>[x.id,x]));
  const out=[];
  Object.entries(S.logs || {}).forEach(([key,val])=>{
    const [week,day,id,set] = key.split(":");
    if (!val || (!val.kg && !val.reps)) return;
    const baseId = id.replace(/~alt\d*$/,""), ex=names.get(baseId) || {id:baseId,name:baseId,muscle:"Otros",reps:""};
    out.push({week:+week,day:+day,id:baseId,variantId:id,set:+set,kg:parseFloat(String(val.kg||"").replace(",",".")),reps:parseFloat(String(val.reps||"").replace(",",".")),rpe:parseFloat(String(val.rpe||"").replace(",",".")),name:ex.name,muscle:ex.muscle || muscleGroup(ex.name)});
  });
  return out;
}
function loadRecommendation(id, range) {
  const entries = parseLogEntries().filter(x => (x.variantId === String(id) || x.id === String(id)) && x.kg > 0 && x.reps > 0)
    .sort((a,b) => b.week-a.week || b.day-a.day || b.set-a.set);
  if (!entries.length) return "Primera sesión: registra tus cargas y repeticiones para crear una referencia.";
  const latest = entries[0];
  const session = entries.filter(x => x.week === latest.week && x.day === latest.day);
  const m = String(range || "").match(/(\d+)\s*[–-]\s*(\d+)/);
  const low = m ? +m[1] : null, high = m ? +m[2] : null;
  const bestRpe = session.reduce((v,x) => Math.max(v, Number.isFinite(x.rpe) ? x.rpe : 0), 0);
  const allAtTop = high && session.length && session.every(x => x.reps >= high);
  const belowRange = low && session.some(x => x.reps < low);
  if (belowRange || bestRpe >= 10) {
    return `Última sesión: ${latest.kg} kg. Prioriza repetir la carga con más control; si no alcanzaste el rango o llegaste al fallo antes de tiempo, reduce 2–5%.`;
  }
  if (allAtTop && bestRpe > 0 && bestRpe <= 8) {
    const next = Math.round((latest.kg * 1.025) * 2) / 2;
    return `¡Rango completado! Si todas las series fueron sólidas, prueba aproximadamente ${next} kg la próxima sesión (+2,5%).`;
  }
  if (allAtTop) return `Completaste el rango alto. Repite ${latest.kg} kg una vez más con RPE 8 o menor antes de subir la carga.`;
  if (high) return `Siguiente objetivo: conserva ${latest.kg} kg e intenta sumar 1 repetición por serie sin superar tu RPE objetivo.`;
  return `Último registro: ${latest.kg} kg × ${latest.reps}. Busca una pequeña mejora manteniendo una ejecución controlada.`;
}
function muscleGroup(raw) {
  const x=String(raw||"").toLowerCase();
  if (/pecho|pectoral/.test(x)) return "Pecho";
  if (/espalda|dorsal|remo|jal[oó]n/.test(x)) return "Espalda";
  if (/hombro|delto|trapecio/.test(x)) return "Hombros";
  if (/b[ií]ceps/.test(x)) return "Bíceps";
  if (/tr[ií]ceps/.test(x)) return "Tríceps";
  if (/cu[aá]dr|sentadilla|prensa|zancada/.test(x)) return "Cuádriceps";
  if (/isquio|femoral|rumano/.test(x)) return "Isquios";
  if (/gl[uú]te|hip thrust|abductor/.test(x)) return "Glúteos";
  if (/gemelo|pantorrilla/.test(x)) return "Gemelos";
  if (/abdomen|core|crunch/.test(x)) return "Abdomen";
  return "Otros";
}
function currentTrainingStreak() {
  if (!Array.isArray(S.routine) || !S.routine.length) return 0;
  let count = 0;
  let w = Math.max(1, +S.week || 1), d = Math.min(7, Math.max(1, +S.day || 1));
  if (S.routine[d-1] && !S.routine[d-1].rest && !S.done[w + ":" + d]) { d--; if(d<1){d=7;w--;} }
  // Count backwards through scheduled training days; programmed rest days are skipped.
  for (let guard=0; guard<5000 && w>=1; guard++) {
    const day = S.routine[d-1];
    if (day && !day.rest) {
      if (S.done[w + ":" + d]) count++;
      else break;
    }
    d--;
    if (d < 1) { d=7; w--; }
  }
  return count;
}
function openExercisePicker() {
  const rows=allExerciseRecords();
  const box=$("exercisePickerList");
  box.innerHTML=rows.length?rows.map(x=>`<button type="button" class="exercise-option" data-history-pick="${esc(x.id)}">${esc(x.name)}</button>`).join(""):`<p class="muted">Añade ejercicios a tu rutina para verlos aquí.</p>`;
  $("exercisePicker").classList.add("show");
}

function svgTrend(points, suffix, label) {
  if (!points.length) return `<p class="muted">Aún no hay datos suficientes para mostrar ${label.toLowerCase()}.</p>`;
  const W=320,H=132,pad=22, vals=points.map(p=>p.v), min=Math.min(...vals), max=Math.max(...vals), span=max-min||1;
  const x=i=>pad+(points.length===1?(W-pad*2)/2:i*(W-pad*2)/(points.length-1));
  const y=v=>H-pad-((v-min)/span)*(H-pad*2);
  const path=points.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const circles=points.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="var(--acc)"/><text x="${x(i)}" y="${H-3}" text-anchor="middle" font-size="9" fill="var(--mist)">S${p.w}</text>`).join('');
  return `<svg class="trend-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"> <path d="${path}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${circles}<text x="${W-pad}" y="13" text-anchor="end" font-size="10" fill="var(--mist)">${Math.round(max*10)/10} ${suffix}</text></svg>`;
}
function renderPerformanceInsights(logs) {
  const byExercise=new Map();
  logs.filter(x=>x.kg>0&&x.reps>0).forEach(x=>{const k=x.variantId||x.id;if(!byExercise.has(k))byExercise.set(k,[]);byExercise.get(k).push(x);});
  const insights=[];
  byExercise.forEach(rows=>{
    const sessions=new Map(); rows.forEach(x=>{const k=x.week+":"+x.day;if(!sessions.has(k))sessions.set(k,[]);sessions.get(k).push(x);});
    const ordered=[...sessions.values()].sort((a,b)=>a[0].week-b[0].week||a[0].day-b[0].day);
    if(ordered.length<2)return;
    const score=a=>Math.max(...a.map(x=>x.kg*(1+x.reps/30)));
    const prev=ordered[ordered.length-2],last=ordered[ordered.length-1],delta=score(last)-score(prev);
    const pct=score(prev)>0?delta/score(prev)*100:0;
    if(pct>1) insights.push({name:last[0].name,msg:`Mejora estimada de ${pct.toFixed(1)}% en ${last[0].name}.`});
    else if(pct< -3) insights.push({name:last[0].name,msg:`El rendimiento bajó en ${last[0].name}. Revisa descanso, recuperación y consistencia antes de forzar la carga.`});
  });
  const box=$("performanceInsights");
  if(box) box.innerHTML=insights.length?insights.slice(0,5).map(x=>`<div class="insight-row"><span class="insight-mark">↗</span><span>${esc(x.msg)}</span></div>`).join(''):`<p class="muted">Cuando tengas varias sesiones registradas, aquí aparecerán mejoras y cambios de rendimiento. Una sesión aislada no basta para sacar conclusiones.</p>`;
}
function renderProgressCharts(logs) {
  const weekly=new Map();
  logs.filter(x=>x.kg>0&&x.reps>0).forEach(x=>weekly.set(x.week,(weekly.get(x.week)||0)+x.kg*x.reps));
  const volume=[...weekly.entries()].sort((a,b)=>a[0]-b[0]).slice(-8).map(([w,v])=>({w,v}));
  const volumeEl=$("volumeChart"); if(volumeEl) volumeEl.innerHTML=svgTrend(volume,"kg·reps","Volumen semanal");
  const selected=S.historyExercise;
  const strength=logs.filter(x=>x.id===selected&&x.kg>0&&x.reps>0);
  const bestByWeek=new Map(); strength.forEach(x=>{const e=x.kg*(1+x.reps/30);bestByWeek.set(x.week,Math.max(bestByWeek.get(x.week)||0,e));});
  const pts=[...bestByWeek.entries()].sort((a,b)=>a[0]-b[0]).slice(-8).map(([w,v])=>({w,v}));
  const strengthEl=$("strengthChart"); if(strengthEl) strengthEl.innerHTML=svgTrend(pts,"kg","Fuerza estimada");
  const label=$("strengthChartLabel"); if(label){const ex=allExerciseRecords().find(x=>x.id===selected);label.textContent=ex?`Fuerza estimada · ${ex.name}`:"Fuerza estimada por ejercicio";}
}

function renderPerformance() {
  const logs=parseLogEntries(), sessions=Object.keys(S.done||{}).filter(k=>S.done[k]);
  renderPerformanceInsights(logs);
  const currentWeek=+S.week||1, thisWeek=logs.filter(x=>x.week===currentWeek);
  const totalSets=logs.length, best=logs.filter(x=>x.kg>0&&x.reps>0).reduce((a,x)=>Math.max(a,x.kg*(1+x.reps/30)),0);
  const trainedDays=sessions.length;
  const streak = currentTrainingStreak();
  const flameSize = streak > 100 ? 58 : streak >= 50 ? 44 : streak >= 10 ? 34 : 24;
  $("streakPanel").innerHTML = `<div class="streak-flame" style="font-size:${flameSize}px" aria-hidden="true">🔥</div><div><b>${streak} ${streak === 1 ? "sesión" : "sesiones"}</b><span>Racha de constancia · descansos programados no la rompen</span></div>`;
  $("statTiles").innerHTML=`<div class="stat-tile"><b>${trainedDays}</b><span>Sesiones completadas</span></div><div class="stat-tile"><b>${totalSets}</b><span>Series registradas</span></div><div class="stat-tile"><b>${thisWeek.length}</b><span>Series en semana ${currentWeek}</span></div><div class="stat-tile"><b>${best?Math.round(best):"—"}</b><span>1RM estimado más alto (kg)</span></div>`;
  const today=new Date(); today.setHours(0,0,0,0); const days=[];
  for(let i=27;i>=0;i--){const d=new Date(today);d.setDate(d.getDate()-i);days.push(d);}
  const datesDone=new Set(Object.values(S.done||{}).filter(v=>typeof v==="string"));
  $("activityCalendar").innerHTML=days.map(d=>{const key=d.toLocaleDateString("sv-SE");return `<div class="cal-day${datesDone.has(key)?" done":""}${key===dayStr()?" today":""}" title="${key}">${d.getDate()}</div>`;}).join("");
  $("calendarSummary").textContent=`${days.filter(d=>datesDone.has(d.toLocaleDateString("sv-SE"))).length} sesiones marcadas en los últimos 28 días.`;
  const records={}; logs.filter(x=>x.kg>0&&x.reps>0).forEach(x=>{const score=x.kg;if(!records[x.id]||score>records[x.id].score)records[x.id]={...x,score};});
  const prs=Object.values(records).sort((a,b)=>b.score-a.score).slice(0,8);
  $("personalRecords").innerHTML=prs.length?prs.map(x=>`<div class="mini-row"><span>${esc(x.name)}<small>${x.kg} kg × ${x.reps} · semana ${x.week}</small></span><b>${x.score} kg</b></div>`).join():`<p class="muted">Aún no hay registros suficientes para calcular récords.</p>`;
  const exercises=allExerciseRecords();
  if (!S.historyExercise || !exercises.some(x=>x.id===S.historyExercise)) S.historyExercise = exercises[0]?.id || "";
  const selected = exercises.find(x=>x.id===S.historyExercise);
  $("historyExerciseBtn").textContent = selected ? selected.name : "Selecciona un ejercicio de tu rutina";
  renderExerciseHistory(); renderLibrary(); renderProgressCharts(logs);
}
function renderExerciseHistory(){
  const id=S.historyExercise; if(!id){$("exerciseHistory").innerHTML=`<p class="muted">Añade ejercicios a tu rutina para crear tu historial personal.</p>`;return;}
  const rows=parseLogEntries().filter(x=>x.id===id).sort((a,b)=>b.week-a.week||b.day-a.day||a.set-b.set).slice(0,20);
  $("exerciseHistory").innerHTML=rows.length?rows.map(x=>`<div class="mini-row"><span>Semana ${x.week} · Día ${x.day}<small>Serie ${x.set+1}</small></span><b>${x.kg||"—"} kg × ${x.reps||"—"}</b></div>`).join():`<p class="muted">Todavía no hay historial para este ejercicio.</p>`;
}
function renderLibrary(){
  const q=($("librarySearch")?.value||"").toLowerCase();
  const rows=allExerciseRecords().filter(x=>x.name.toLowerCase().includes(q)).slice(0,40);
  $("exerciseLibrary").innerHTML=rows.length?rows.map(x=>`<div class="mini-row"><span>${esc(x.name)}</span><span class="tag">Mi rutina</span></div>`).join(""):`<p class="muted">Tu biblioteca se llenará con los ejercicios que agregues a tu rutina.</p>`;
}

function renderPdf() {
  $("pdfName").value = S.name;
  $("pdfDate").value = S.startDate;
  const m = monthOf(S.week);
  const weeks = weeksOf(m);
  const check = S.months[m] || S.months[String(m)] || { measures: {}, notes: "" };
  let html = `<h2>Mes ${m}</h2><p>${esc(S.name || "Atleta")}${S.startDate ? " · inicio " + esc(S.startDate) : ""}</p>`;
  html += `<div class="wgrid">${weeks.map((w) => `<div><small>Sem ${w}</small><b>${esc(S.weeklyWeight[w] || "—")}</b></div>`).join("")}</div>`;
  html += `<table><tbody>${MEASURES.map(([id, label, unit]) => `<tr><td>${esc(label)}</td><td>${esc(check.measures?.[id] || "—")} ${unit}</td></tr>`).join("")}</tbody></table>`;
  if (check.notes) html += `<p>${esc(check.notes)}</p>`;
  weeks.forEach((week) => {
    html += `<h3>Semana ${week}</h3>`;
    (S.routine || []).forEach((dayInfo, dayIndex) => {
      const day=dayIndex+1;
      html += `<p class="dayline">${esc(dayInfo.title || ("Día "+day))} · ${dayInfo.rest ? "Descanso" : esc(dayInfo.focus || "Entrenamiento")}</p>`;
      if (dayInfo.rest) return;
      html += `<table><thead><tr><th>Ejercicio</th><th>Serie</th><th>Kg</th><th>Reps</th><th>RPE</th></tr></thead><tbody>`;
      (dayInfo.exercises || []).forEach(ex => {
        const n=Math.max(1,Math.min(10,parseInt(ex.sets,10)||3));
        for(let i=0;i<n;i++) { const log=S.logs[logKey(week,day,ex.id,i)]||{}; html += `<tr><td>${i===0?esc(ex.name):""}</td><td>${i+1}</td><td>${esc(log.kg||"")}</td><td>${esc(log.reps||"")}</td><td>${esc(log.rpe||"")}</td></tr>`; }
      });
      html += `</tbody></table>`;
    });
  });
  $("sheet").innerHTML = html;
}

function startTimer() {
  const secs = Math.max(15, parseInt(S.restSecs, 10) || 90);
  timerLeft = secs;
  timerEnd = Date.now() + secs * 1000;
  $("timerBar").classList.add("show");
  tickTimer();
  clearInterval(timerId);
  timerId = setInterval(tickTimer, 1000);
}
function tickTimer() {
  const m = Math.floor(timerLeft / 60);
  const s = String(timerLeft % 60).padStart(2, "0");
  $("timerText").textContent = `${m}:${s}`;
  if (timerLeft <= 0) {
    clearInterval(timerId);
    timerId = null;
    $("timerBar").classList.remove("show");
    try { navigator.vibrate?.(200); } catch (e) {}
    toast("Descanso listo");
    return;
  }
  timerLeft--;
}
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  $("timerBar").classList.remove("show");
}

async function shareReport() {
  renderPdf();
  const body = $("sheet").innerHTML;
  const doc = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ProgressFitt — Informe</title>
  <style>body{font:14px/1.4 system-ui,sans-serif;color:#12130f;padding:16px;max-width:800px;margin:auto}h2,h3{text-transform:uppercase}table{width:100%;border-collapse:collapse;margin:8px 0 16px}td,th{border-bottom:1px solid #ccc;text-align:left;padding:4px}.wgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.wgrid div{border:1px solid #ddd;padding:6px}</style></head><body>${body}</body></html>`;
  const blob = new Blob([doc], { type: "text/html" });
  const file = new File([blob], `ProgressFitt-mes${monthOf(S.week)}.html`, { type: "text/html" });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "ProgressFitt", text: "Informe de entrenamiento" });
      return;
    }
  } catch (e) {}
  try {
    if (navigator.share) {
      await navigator.share({ title: "ProgressFitt", text: $("sheet").innerText.slice(0, 3500) });
      return;
    }
  } catch (e) {}
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("Informe descargado");
}

function exportBackup() {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    state: JSON.parse(localStorage.getItem(KEY) || "{}"),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const file = new File([blob], `progressfitt-backup-${new Date().toISOString().slice(0, 10)}.json`, { type: "application/json" });
  (async () => {
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Backup ProgressFitt" });
        S.lastBackupAt = dayStr(); save();
        return;
      }
    } catch (e) {}
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    S.lastBackupAt = dayStr(); save();
    toast("Backup exportado");
  })();
}

function importBackupFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const state = data.state || data;
      if (!state || typeof state !== "object" || Array.isArray(state) || (!state.logs && !state.routine && !state.week)) throw new Error("formato");
      if (!confirm("Importar esta copia reemplazará los datos actuales. ¿Continuar?")) return;
      Object.assign(S, state);
      S.view = "hoy";
      save();
      render();
      toast("Backup importado");
    } catch (e) {
      toast("Archivo no válido");
    }
  };
  reader.readAsText(file);
}

function onClick(e) {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.id === "remindNow") {
    $("remindModal").classList.remove("show");
    const done = Object.keys(S.months).filter((k) => Object.values((S.months[k] || {}).measures || {}).some(Boolean)).map(Number);
    S.month = (done.length ? Math.max(...done) : 0) + 1;
    S.lastCheckin = dayStr(); S.snoozeUntil = ""; S.view = "cuerpo"; save(); render(); return;
  }
  if (t.id === "remindLater") {
    const d = new Date(); d.setDate(d.getDate() + 3);
    S.snoozeUntil = dayStr(d); save(); $("remindModal").classList.remove("show"); return;
  }
  if (t.dataset.var) { S.altOn[S.week + ":" + S.day + ":" + t.dataset.var] = t.dataset.v; save(); render(); return; }
  if (t.dataset.historyPick) { S.historyExercise=t.dataset.historyPick; save(); $("exercisePicker").classList.remove("show"); renderPerformance(); return; }
  if (t.id === "historyExerciseBtn") { openExercisePicker(); return; }
  if (t.id === "exercisePickerClose") { $("exercisePicker").classList.remove("show"); return; }
  if (t.dataset.finish) {
    const k = S.week + ":" + S.day;
    if (S.done[k]) delete S.done[k]; else { S.done[k] = dayStr(); toast("¡Entreno marcado!"); try { navigator.vibrate?.(80); } catch (e) {} }
    save(); render(); return;
  }
  if (t.id === "tgTimer") { S.notifTimer = S.notifTimer === false; save(); renderAvisos(); return; }
  if (t.id === "tgGym") { S.gymOn = !S.gymOn; save(); renderAvisos(); askNotifPerm().then(scheduleGym); return; }
  if (t.id === "askPerm") { askNotifPerm().then((ok) => { toast(ok ? "Notificaciones activadas" : "Permiso no concedido"); scheduleGym(); }); return; }
  if (t.dataset.acc) { S.accent = t.dataset.acc; save(); applyAccent(); renderSwatches(); return; }
  if (t.dataset.view) { S.view = t.dataset.view; render(); return; }
  if (t.dataset.week) { S.week = +t.dataset.week; S.month = monthOf(S.week); save(); render(); return; }
  if (t.dataset.day) { S.day = +t.dataset.day; save(); render(); return; }
  if (t.dataset.month) { S.month = +t.dataset.month; render(); return; }
  if (t.id === "saveRecovery") { S.recovery = S.recovery || {}; S.recovery[dayStr()] = {sleep:$("recSleep").value,energy:$("recEnergy").value,soreness:$("recSoreness").value,mood:$("recMood").value,notes:$("recNotes").value}; save(); renderRecovery(); toast("Registro de recuperación guardado"); return; }
  if (t.id === "hideHint") { S.hint = false; save(); render(); return; }
  if (t.dataset.rename) {
    const block = blockOf(S.week);
    const name = prompt("Nombre como en tu guía", S.renames[block + ":" + t.dataset.rename] || t.textContent);
    if (name != null) { S.renames[block + ":" + t.dataset.rename] = name.trim(); save(); render(); }
    return;
  }
  if (t.dataset.copy) {
    const block = blockOf(S.week);
    if (S.week < 2 || blockOf(S.week - 1) !== block) return;
    const exId = t.dataset.copy;
    const n = setPlans({ id: exId, role: "main" }, S.week).length;
    for (let i = 0; i < 8; i++) {
      const prev = S.logs[logKey(S.week - 1, S.day, exId, i)];
      if (!prev) continue;
      const k = logKey(S.week, S.day, exId, i);
      S.logs[k] = { ...(S.logs[k] || {}), kg: prev.kg, reps: prev.reps };
    }
    save(); render(); toast("Kilos copiados");
    return;
  }
  if (t.dataset.customAddset) { const ex=(S.routine?.[S.day-1]?.exercises||[]).find(x=>String(x.id)===t.dataset.customAddset); if(ex){ex.sets=Math.min(10,(parseInt(ex.sets,10)||3)+1);save();render();} return; }
  if (t.dataset.customRemoveset) { const ex=(S.routine?.[S.day-1]?.exercises||[]).find(x=>String(x.id)===t.dataset.customRemoveset); if(ex){ex.sets=Math.max(1,(parseInt(ex.sets,10)||3)-1);save();render();} return; }
  if (t.dataset.addset) {
    const k = S.week + ":" + S.day + ":" + t.dataset.addset;
    S.extraSets[k] = (S.extraSets[k] || 0) + 1;
    save(); render(); return;
  }
  if (t.dataset.hide) {
    const key = blockOf(S.week) + ":" + S.day + ":" + t.dataset.hide;
    if (!S.hidden.includes(key)) S.hidden.push(key);
    save(); render(); return;
  }
  if (t.id === "addEx") {
    $("exName").value = "";

    $("exModal").classList.add("show");
    return;
  }
  if (t.id === "exCancel") { $("exModal").classList.remove("show"); return; }
  if (t.id === "exSave") {
    const name = $("exName").value.trim();
    if (!name) { toast("Pon un nombre"); return; }
    const id = "x" + Date.now().toString(36);
    const day = S.routine && S.routine[S.day-1];
    if (!day || day.rest) return;
    day.exercises = day.exercises || [];
    day.exercises.push({id, name, muscle:"", role:"second", reps:"", sets:3, alternatives:[]});
    $("exModal").classList.remove("show");
    save(); render();
    return;
  }
  if (t.id === "nextDay") {
    if (S.day < 7) S.day += 1;
    else { S.week += 1; S.day = 1; S.month = monthOf(S.week); }
    save(); render(); return;
  }
  if (t.id === "print") { shareReport(); return; }
  if (t.id === "exportBackup" || t.id === "exportBackup2") { exportBackup(); return; }
  if (t.id === "importBackup" || t.id === "importBackup2") { $("importFile").click(); return; }
  if (t.id === "timerStop") { stopTimer(); return; }
  if (t.id === "resetPlan") {
    if (confirm("¿Restaurar nombres originales del plan? (no borra tus kilos)")) {
      S.renames = {};
      S.hidden = [];
      save(); render(); toast("Plan base restaurado");
    }
  }
}

function onInput(e) {
  const el = e.target;
  if (el.dataset.log) {
    const k = logKey(S.week, S.day, el.dataset.log, +el.dataset.set);
    S.logs[k] = S.logs[k] || {};
    let value=el.value.replace(/[^\d.,]/g, "");
    if (el.dataset.field === "rpe" && value !== "") { const n=Math.max(1,Math.min(10,Number(value.replace(",",".")))); value=String(n); el.value=value; }
    S.logs[k][el.dataset.field] = value;
    save();
    if (el.dataset.field === "kg" && el.value) {
      const list = (S.routine || [])[S.day-1]?.exercises || [];
      let planned = 0, done = 0;
      list.forEach((ex) => { const n=Math.max(1,Math.min(10,parseInt(ex.sets,10)||3)); planned+=n; const choice=Number(S.altOn?.[S.week+":"+S.day+":"+ex.id]||0); const eid=choice?ex.id+"~alt"+choice:ex.id; for(let i=0;i<n;i++) if(S.logs[logKey(S.week,S.day,eid,i)]?.kg) done++; });
      const pct = $("sessionHead")?.querySelector(".pct");
      if (pct) {
        const p = planned ? Math.round((done / planned) * 100) : 0;
        pct.textContent = p + "%";
        $("sessionHead").querySelector(".bar span").style.width = p + "%";
      }
      startTimer();
    }
    return;
  }
  if (el.dataset.ww) { S.weeklyWeight[el.dataset.ww] = el.value.replace(/[^\d.,]/g, ""); save(); drawWeightChart(); return; }
  if (el.dataset.measure) {
    const m = String(S.month);
    S.months[m] = S.months[m] || { notes: "", measures: {} };
    S.months[m].measures[el.dataset.measure] = el.value.replace(/[^\d.,]/g, "");
    save(); return;
  }
  if (el.id === "notes") {
    const m = String(S.month);
    S.months[m] = S.months[m] || { notes: "", measures: {} };
    S.months[m].notes = el.value;
    save(); return;
  }
  if (el.id === "gymTime") { S.gymTime = el.value || "18:00"; save(); scheduleGym(); return; }
  if (el.id === "pdfName") { S.name = el.value; save(); $("who").textContent = S.name || "ProgressFitt"; return; }
  if (el.id === "pdfDate") { S.startDate = el.value; save(); return; }
  if (el.id === "restSecs") { S.restSecs = Math.max(15, parseInt(el.value, 10) || 90); save(); return; }
  if (el.id === "comparePose") { renderCompare(); return; }
  if (el.dataset.photo) {
    const file = el.files?.[0];
    el.value = "";
    if (!file) return;
    compress(file).then((blob) => savePhoto(S.month + ":" + el.dataset.photo, blob)).then(() => renderBody());
  }
}

function compress(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 1000;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/jpeg", 0.8);
    };
    img.onerror = () => reject(new Error("img"));
    img.src = url;
  });
}
function db() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("progressfitt-db", 1);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains("fotos")) req.result.createObjectStore("fotos"); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function savePhoto(key, blob) {
  const d = await db();
  await new Promise((resolve, reject) => {
    const tx = d.transaction("fotos", "readwrite");
    tx.objectStore("fotos").put(blob, key);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  d.close();
}
async function loadPhoto(key) {
  try {
    const d = await db();
    const blob = await new Promise((resolve, reject) => {
      const tx = d.transaction("fotos", "readonly");
      const req = tx.objectStore("fotos").get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    d.close();
    return blob ? URL.createObjectURL(blob) : "";
  } catch (e) {
    return "";
  }
}

$("importFile")?.addEventListener("change", (e) => {
  const f = e.target.files?.[0];
  e.target.value = "";
  if (f) importBackupFile(f);
});

document.addEventListener("click", onClick);
document.addEventListener("input", onInput);
document.addEventListener("change", onInput);
document.addEventListener("input", (e) => { if (e.target.id === "librarySearch") renderLibrary(); });

// Android back: close modal first
document.addEventListener("backbutton", (e) => {
  if ($("exModal") && $("exModal").classList.contains("show")) {
    e.preventDefault();
    $("exModal").classList.remove("show");
  }
}, false);

const DAY_NAMES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const SETUP_MEASURES = [
  ["cuello", "Cuello"], ["pecho", "Pecho"], ["cintura", "Cintura"],
  ["cadera", "Cadera"], ["brazo", "Brazo"], ["muslo", "Muslo"],
];

function needsSetup() {
  if (S.onboarded === true) return false;
  if (S.onboarded === false) return true;
  if (S.name || Object.keys(S.logs || {}).length) {
    S.onboarded = true;
    save();
    return false;
  }
  return true;
}

function blankRoutine() {
  return DAY_NAMES.map((title) => ({ title, focus: "", rest: false, exercises: [] }));
}

function renderSetup() {
  document.body.classList.add("setup");
  if (!Array.isArray(S.routine) || S.routine.length !== 7) S.routine = blankRoutine();
  const step = S.setupStep || 1;
  const titles = ["Tu nombre", "Tu cuerpo", "Tus fotos", "Arma tu semana"];
  $("setupTitle").textContent = titles[step - 1] || "Listo";
  $("setupLead").textContent = "Sin cuenta y sin anuncios. Se guarda solo en este teléfono.";
  const box = $("setupBody");
  if (step === 1) {
    box.innerHTML = `<section class="card">
      <label>Nombre<input id="suName" value="${esc(S.name)}" placeholder="Cómo te llamas"></label>
      <label>Fecha de inicio<input id="suDate" type="date" value="${esc(S.startDate)}"></label>
      <p></p><button type="button" class="primary" id="suNext">Siguiente</button>
    </section>`;
  } else if (step === 2) {
    const m = (S.months["1"] && S.months["1"].measures) || {};
    box.innerHTML = `<section class="card"><div class="grid2">
      <label>Altura (cm)<input id="suHeight" inputmode="decimal" value="${esc(S.height)}" placeholder="175"></label>
      <label>Peso (kg)<input id="suWeight" inputmode="decimal" value="${esc(S.bodyWeight)}" placeholder="80"></label>
      ${SETUP_MEASURES.map(([id, label]) => `<label>${label} (cm)<input data-su-m="${id}" inputmode="decimal" value="${esc(m[id] || "")}"></label>`).join("")}
    </div><p></p><button type="button" class="primary" id="suNext">Siguiente</button>
    <button type="button" class="quiet" id="suBack">Atrás</button></section>`;
  } else if (step === 3) {
    box.innerHTML = `<section class="card"><p class="muted">Frente, lado y espalda. Puedes saltarlas y ponerlas después en Cuerpo.</p>
      <div class="photos">
        <label class="photo"><b>Frente</b><input type="file" accept="image/*" data-su-photo="frente"></label>
        <label class="photo"><b>Lado</b><input type="file" accept="image/*" data-su-photo="perfil"></label>
        <label class="photo"><b>Espalda</b><input type="file" accept="image/*" data-su-photo="espalda"></label>
      </div>
      <p></p><button type="button" class="primary" id="suNext">Siguiente</button>
      <button type="button" class="quiet" id="suBack">Atrás</button></section>`;
  } else {
    box.innerHTML = `<p class="muted">La app no impone ejercicios. Organiza tus días y añade los ejercicios que quieras; puedes guardar hasta tres alternativas por ejercicio.</p>` +
      S.routine.map((d, i) => `<section class="card">
        <div class="exhead"><div style="flex:1"><b>${esc(d.title)}</b>
          <input data-su-focus="${i}" value="${esc(d.focus)}" placeholder="Ej. Empuje" ${d.rest ? "disabled" : ""}></div>
          <button type="button" class="ghost" data-su-rest="${i}">${d.rest ? "Descanso" : "Entreno"}</button></div>
        ${d.rest ? `<p class="muted">Día de descanso.</p>` : `
          ${(d.exercises || []).map((ex, j) => { const alts=Array.isArray(ex.alternatives)?ex.alternatives:(ex.alt?[ex.alt]:[]); return `<div class="routine-exercise" style="margin-top:10px"><input data-su-ex="${i}" data-j="${j}" data-f="name" value="${esc(ex.name)}" placeholder="Nombre del ejercicio"><div class="alt-grid"><input data-su-ex="${i}" data-j="${j}" data-f="alt1" value="${esc(alts[0]||"")}" placeholder="Alternativa 1"><input data-su-ex="${i}" data-j="${j}" data-f="alt2" value="${esc(alts[1]||"")}" placeholder="Alternativa 2"><input data-su-ex="${i}" data-j="${j}" data-f="alt3" value="${esc(alts[2]||"")}" placeholder="Alternativa 3"></div></div>`; }).join("")}
          <p></p><button type="button" class="dash" data-su-add="${i}">Añadir ejercicio</button>`}
      </section>`).join("") +
      `<button type="button" class="heat" id="suDone">Empezar</button><button type="button" class="quiet" id="suBack">Atrás</button>`;
  }
}

function grabSetup() {
  const name = $("suName");
  if (name) S.name = name.value.trim();
  const date = $("suDate");
  if (date) S.startDate = date.value;
  const h = $("suHeight");
  if (h) S.height = h.value.replace(/[^\d.,]/g, "");
  const w = $("suWeight");
  if (w) S.bodyWeight = w.value.replace(/[^\d.,]/g, "");
  document.querySelectorAll("[data-su-m]").forEach((el) => {
    S.months["1"] = S.months["1"] || { notes: "", measures: {} };
    S.months["1"].measures[el.dataset.suM] = el.value.replace(/[^\d.,]/g, "");
  });
  document.querySelectorAll("[data-su-focus]").forEach((el) => {
    const i = +el.dataset.suFocus;
    if (S.routine[i]) S.routine[i].focus = el.value.trim();
  });
  document.querySelectorAll("[data-su-ex]").forEach((el) => {
    const i = +el.dataset.suEx;
    const j = +el.dataset.j;
    const ex = S.routine[i] && S.routine[i].exercises[j];
    if (!ex) return;
    if (el.dataset.f === "name") ex.name = el.value;
    if (el.dataset.f === "alt1" || el.dataset.f === "alt2" || el.dataset.f === "alt3") {
      const alts=Array.isArray(ex.alternatives)?ex.alternatives:(ex.alt?[ex.alt]:[]);
      alts[Number(el.dataset.f.slice(-1))-1]=el.value;
      ex.alternatives=alts.slice(0,3).map(v=>(v||"").trim());
      ex.alt=ex.alternatives.find(Boolean)||"";
    }
  });
}

function userHasRoutine() {
  return Array.isArray(S.routine) && S.routine.some((d) => !d.rest && (d.exercises || []).some((ex) => (ex.name || "").trim()));
}

function renderEmptyHoy() {
  $("addEx").hidden = true;
  $("weeks").innerHTML = "";
  $("days").innerHTML = "";
  $("hint").hidden = true;
  $("sessionHead").innerHTML = `<div><p class="kicker">ProgressFitt</p><h2>Sin rutina</h2><p class="muted">No hay ejercicios hasta que agregues los tuyos.</p></div>`;
  $("list").innerHTML = `<button type="button" class="primary" id="editRoutine">Agregar mi rutina</button>`;
}

function restTip(week, day) {
  const tips=["Prioriza una buena noche de sueño: la recuperación también forma parte del progreso.","Mantente hidratado durante el día y acompaña tu descanso con comidas completas.","Los músculos se adaptan mientras te recuperas. Hoy dale prioridad al descanso.","Come suficiente, hidrátate y deja que tu cuerpo asimile el trabajo de las sesiones.","Un horario de sueño regular puede ayudarte a llegar con más energía al próximo entrenamiento."];
  return tips[(Math.max(1,week)*7+day)%tips.length];
}
function renderMyHoy() {
  const days = S.routine;
  if (S.day < 1 || S.day > 7) S.day = 1;
  const d = days[S.day - 1];
  $("weeks").innerHTML = Array.from({ length: Math.max(12, S.week + 4) }, (_, i) => {
    const n = i + 1;
    return `<button type="button" class="${n === S.week ? "on" : ""}" data-week="${n}">${n}</button>`;
  }).join("");
  $("days").innerHTML = "";
  const activeWeekButton=$("weeks").querySelector(".on");
  if(activeWeekButton) activeWeekButton.scrollIntoView({block:"nearest",inline:"center"});
  $("hint").hidden = true;
  if (d.rest) {
    $("addEx").hidden = true;
    $("sessionHead").innerHTML = `<div><p class="kicker">${esc(d.title)}</p><h2>Descanso</h2><p class="muted">Hoy no hay series.</p></div><b class="pct">—</b>`;
    $("list").innerHTML = weekDots() + `<section class="restbox"><svg class="moon" viewBox="0 0 120 120" aria-hidden="true"><mask id="mm"><rect width="120" height="120" fill="#fff"/><circle cx="80" cy="46" r="40" fill="#000"/></mask><circle cx="52" cy="66" r="44" mask="url(#mm)" fill="currentColor"/><text x="86" y="40" font-size="26" font-weight="800" fill="currentColor">z</text><text x="104" y="22" font-size="16" font-weight="800" fill="currentColor">z</text></svg><h3>Descansa</h3><p class="muted">${restTip(S.week, S.day)}</p></section>`;
    return;
  }
  $("addEx").hidden = false;
  const list = d.exercises || [];
  const variant = (ex) => {
    const alts=(Array.isArray(ex.alternatives)?ex.alternatives:(ex.alt?[ex.alt]:[])).filter(Boolean).slice(0,3);
    const choice=Number(S.altOn[S.week + ":" + S.day + ":" + ex.id]||0);
    const on=choice>0 && !!alts[choice-1];
    return { alts, choice:on?choice:0, vid:on?ex.id+"~alt"+choice:ex.id, vname:on?alts[choice-1]:ex.name };
  };
  let done = 0, planned = 0;
  list.forEach((ex) => { const n=Math.max(1,Math.min(10,parseInt(ex.sets,10)||3)); planned+=n; for(let i=0;i<n;i++) if(S.logs[logKey(S.week,S.day,variant(ex).vid,i)]?.kg) done++; });
  const pct = planned ? Math.round((done / planned) * 100) : 0;
  $("sessionHead").innerHTML = `<div><p class="kicker">${esc(d.title)}</p><h2>${esc(d.focus || "Entreno")}</h2><p class="muted">Semana ${S.week}</p></div><b class="pct">${pct}%</b><div class="bar"><span style="width:${pct}%"></span></div>`;
  const cards = list.map((ex, idx) => {
    const v = variant(ex);
    const cur = S.logs[logKey(S.week, S.day, v.vid, 0)] || {};
    const prev = S.week > 1 ? S.logs[logKey(S.week - 1, S.day, v.vid, 0)] : null;
    const setCount=Math.max(1,Math.min(10,parseInt(ex.sets,10)||3));
    const setRows=Array.from({length:setCount},(_,i)=>{const val=S.logs[logKey(S.week,S.day,v.vid,i)]||{};const pv=S.week>1?S.logs[logKey(S.week-1,S.day,v.vid,i)]:null;return `<div class="set"><span>${i+1}</span><input inputmode="decimal" placeholder="${esc(pv?.kg||"kg")}" value="${esc(val.kg||"")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="kg"><input inputmode="decimal" placeholder="${esc(pv?.reps||"reps")}" value="${esc(val.reps||"")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="reps"><input inputmode="decimal" placeholder="1–10" title="RPE 10 = fallo muscular" type="number" min="1" max="10" step="1" value="${esc(val.rpe||"")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="rpe"></div>`;}).join("");
    const prevLine = prev?.kg ? `<p class="prev">Semana pasada: ${esc(prev.kg)} kg × ${esc(prev.reps || "?")}</p>` : "";
    const tip = loadRecommendation(v.vid, ex.reps);
    const pills = v.alts.length ? `<div class="vars"><button type="button" class="${v.choice===0?"on":""}" data-var="${esc(ex.id)}" data-v="0">Principal</button>${v.alts.map((a,i)=>`<button type="button" class="${v.choice===i+1?"on":""}" data-var="${esc(ex.id)}" data-v="${i+1}">${esc(a)}</button>`).join("")}</div>` : "";
    return `<article class="card"><div class="exhead"><span class="num">${String(idx + 1).padStart(2, "0")}</span><div>
      <p class="name">${esc(v.vname)}</p>${prevLine}${tip ? `<p class="recommend">${esc(tip)}</p>` : ""}</div></div>${pills}
      <div class="cols"><span></span><span>Kg</span><span>Reps</span><span>RPE</span></div>${setRows}<div class="tools"><button type="button" class="ghost" data-custom-addset="${esc(ex.id)}">+ Serie</button><button type="button" class="quiet" data-custom-removeset="${esc(ex.id)}">− Serie</button></div></article>`;
  }).join("") || `<section class="card"><p class="muted">Este día no tiene ejercicios.</p></section>`;
  const isDone = !!S.done[S.week + ":" + S.day];
  const fin = list.length ? `<button type="button" class="${isDone ? "ghost" : "heat"} finish" data-finish="1">${isDone ? "Entrenado ✓ (tocar para deshacer)" : "Terminé la rutina"}</button>` : "";
  $("list").innerHTML = weekDots() + cards + fin;
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.id === "editRoutine") {
    S.onboarded = false;
    S.setupStep = 4;
    save();
    render();
    return;
  }
  if (!document.body.classList.contains("setup")) return;
  if (t.id === "suNext" || t.id === "suDone" || t.id === "suBack" || t.dataset.suRest != null || t.dataset.suAdd != null) {
    grabSetup();
  }
  if (t.dataset.suRest != null) {
    const i = +t.dataset.suRest;
    S.routine[i].rest = !S.routine[i].rest;
    save();
    renderSetup();
    return;
  }
  if (t.dataset.suAdd != null) {
    const i = +t.dataset.suAdd;
    S.routine[i].exercises.push({ id: "u" + Date.now().toString(36), name: "", reps: "", sets: 3, alternatives: [] });
    save();
    renderSetup();
    return;
  }
  if (t.id === "suBack") {
    S.setupStep = Math.max(1, (S.setupStep || 1) - 1);
    save();
    renderSetup();
    return;
  }
  if (t.id === "suNext") {
    if ((S.setupStep || 1) === 1 && !S.name) { toast("Escribe tu nombre"); return; }
    if ((S.setupStep || 1) === 2 && S.bodyWeight) S.weeklyWeight["1"] = S.bodyWeight;
    S.setupStep = Math.min(4, (S.setupStep || 1) + 1);
    save();
    renderSetup();
    return;
  }
  if (t.id === "suDone") {
    S.routine.forEach((d) => {
      d.exercises = (d.exercises || []).filter((ex) => (ex.name || "").trim());
    });
    if (S.bodyWeight) S.weeklyWeight["1"] = S.bodyWeight;
    S.onboarded = true;
    S.day = 1;
    S.view = "hoy";
    save();
    render();
  }
}, true);

document.addEventListener("change", (e) => {
  const el = e.target;
  if (!el.dataset || !el.dataset.suPhoto) return;
  const file = el.files && el.files[0];
  el.value = "";
  if (!file) return;
  const kind = el.dataset.suPhoto;
  compress(file).then((blob) => savePhoto("1:" + kind, blob)).then(() => toast("Foto guardada en el teléfono"));
}, true);

if (Array.isArray(S.routine)) S.day = ((new Date().getDay() + 6) % 7) + 1;
document.addEventListener("visibilitychange", () => {
  const ln = LN();
  if (document.hidden) {
    if (ln && S.notifTimer !== false && timerId) {
      ln.schedule({ notifications: [{ id: 1, title: "Descanso listo", body: "Es hora de tu siguiente serie.", schedule: { at: new Date(timerEnd), allowWhileIdle: true } }] }).catch(() => {});
    }
  } else {
    if (ln) ln.cancel({ notifications: [{ id: 1 }] }).catch(() => {});
    if (timerId) { timerLeft = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000)); tickTimer(); }
  }
});
applyAccent();
render();

(function () {
  const sp = document.getElementById("splash");
  if (!sp) return;
  const close = () => { sp.classList.add("out"); setTimeout(() => sp.remove(), 500); };
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(close, reduce ? 900 : 2800);
  sp.addEventListener("click", close);
})();
