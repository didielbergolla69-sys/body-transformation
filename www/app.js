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

const APP_VERSION = "3.2.0";
const I18N = {
  es: {
    nav_hoy: "Hoy", nav_cuerpo: "Cuerpo", nav_analisis: "Análisis", nav_mas: "Más",
    about_btn: "Acerca de", privacy_btn: "Privacidad", lang_title: "Idioma", lang_help: "Elige el idioma de la interfaz.",
    about_title: "Acerca de",
    about_body: "ProgressFitt " + APP_VERSION + "\n\nCuaderno de entrenamiento offline.\n• Tu rutina, series (kg / reps / RPE)\n• Peso, medidas, fotos y recuperación\n• Backup JSON y temas de color\n\nSin cuenta, sin anuncios. Los datos viven en este teléfono.\nHecho con Capacitor 6.",
    privacy_title: "Privacidad",
    privacy_body: "ProgressFitt no crea cuentas ni sube tus datos a internet.\n\nEn el teléfono se guardan: nombre, entrenos, peso, medidas, notas de recuperación, fotos que añadas y ajustes.\n\nNo hay anuncios ni analítica.\n\nSi exportas un backup o un informe, tú eliges con qué app compartirlo.\n\nVersión 3.0.0.",
    start_workout: "Empezar entreno",
    back: "← Atrás",
    close_session: "← Cerrar sesión",
    gate_rec: "Antes del entreno: registra recuperación y fatiga.",
    gate_w: "Antes del entreno: anota el peso de esta semana.",
    gate_m: "Antes del entreno: actualiza tus medidas.",
    gate_ok: "Listo. Cuando quieras, empieza: la rutina se despliega aquí.",
    rec_title: "¿Cómo te sientes hoy?",
    rec_help: "Obligatorio una vez al día: sueño, energía, agujetas y ánimo.",
    rec_save: "Guardar y seguir",
    rec_done: "Recuperación de hoy registrada ✓",
    weight_title: "Pesaje",
    weight_save: "Guardar peso",
    measures_title: "Medidas",
    measures_save: "Guardar medidas",
    empty_title: "Sin rutina",
    empty_help: "Crea tu semana: días de entreno, descanso y ejercicios con reps.",
    empty_cta: "Agregar mi rutina",
    toast_backup_ok: "Backup exportado",
    toast_backup_bad: "No se pudo importar. Revisa que sea un JSON de ProgressFitt.",
    toast_backup_in: "Backup importado",
    pro_title: "ProgressFitt Pro",
    pro_help: "El cuaderno básico es gratis. Pro añade extras para quien quiera más.",
    pro_active: "Pro activo en este teléfono",
    pro_cta: "Activar con código",
    pro_features: "Pro incluye: más colores y temas, plantillas y rutinas múltiples, récords y gráficas avanzadas, objetivos, comparador de fotos, notas, temporizador con sonido, backup automático y exportar CSV/PDF.",
    streak_label: "Racha",
    store_ready: "Listo para personalizar y publicar",
  },
  en: {
    nav_hoy: "Today", nav_cuerpo: "Body", nav_analisis: "Insights", nav_mas: "More",
    about_btn: "About", privacy_btn: "Privacy", lang_title: "Language", lang_help: "Choose the interface language.",
    about_title: "About",
    about_body: "ProgressFitt " + APP_VERSION + "\n\nOffline workout log.\n• Your routine, sets (kg / reps / RPE)\n• Weight, measurements, photos & recovery\n• JSON backup and color themes\n\nNo account, no ads. Data stays on this phone.\nBuilt with Capacitor 6.",
    privacy_title: "Privacy",
    privacy_body: "ProgressFitt does not create accounts or upload your data.\n\nStored on device only: name, workouts, weight, measurements, recovery notes, photos you add, and settings.\n\nNo ads and no analytics.\n\nIf you export a backup or report, you choose which app to share it with.\n\nVersion 3.0.0.",
    start_workout: "Start workout",
    back: "← Back",
    close_session: "← Close session",
    gate_rec: "Before training: log recovery & fatigue.",
    gate_w: "Before training: log this week's body weight.",
    gate_m: "Before training: update your measurements.",
    gate_ok: "Ready. Start when you want — the routine opens here.",
    rec_title: "How do you feel today?",
    rec_help: "Required once a day: sleep, energy, soreness, mood.",
    rec_save: "Save & continue",
    rec_done: "Today's recovery saved ✓",
    weight_title: "Body weight",
    weight_save: "Save weight",
    measures_title: "Measurements",
    measures_save: "Save measurements",
    empty_title: "No routine yet",
    empty_help: "Build your week: train days, rest days, exercises and reps.",
    empty_cta: "Add my routine",
    toast_backup_ok: "Backup exported",
    toast_backup_bad: "Import failed. Use a ProgressFitt JSON backup.",
    toast_backup_in: "Backup imported",
    pro_title: "ProgressFitt Pro",
    pro_help: "Core logging is free. Pro adds extras when you want more.",
    pro_active: "Pro active on this device",
    pro_cta: "Unlock with code",
    pro_features: "Pro includes: extra colors & themes, templates & multiple routines, records & advanced charts, goals, photo slider, notes, sound timer, auto backup and CSV/PDF export.",
    streak_label: "Streak",
    store_ready: "Ready to brand and publish",
  }
};

/** Freemium: core logging is free. Pro unlocks extras. Buyer can wire Play Billing to set S.isPro = true. */
const PRO_LICENSE_CODES = ["PROGRESSFITT-PRO", "PF-PRO-2026"]; // change or extend after sale
const PRO_ADMIN_NAME = "admin7673"; // probar opciones Pro: poner este nombre
function isAdminName(n) { return String(n || "").trim().toLowerCase() === PRO_ADMIN_NAME; }
function isPro() { return !!(S && (S.isPro || isAdminName(S.name))); }
function requirePro(featureLabel) {
  if (isPro()) return true;
  const msg = S.lang === "en"
    ? (featureLabel || "This feature") + " is Pro. Unlock in More → ProgressFitt Pro."
    : (featureLabel || "Esta función") + " es Pro. Desbloquea en Más → ProgressFitt Pro.";
  toast(msg);
  S.view = "mas";
  save();
  render();
  return false;
}
function unlockProWithCode(code) {
  const c = String(code || "").trim().toUpperCase();
  if (PRO_LICENSE_CODES.includes(c) || c === "BUYER-UNLOCK") {
    S.isPro = true;
    save();
    return true;
  }
  return false;
}


function t(key) {
  const lang = (S && S.lang) === "en" ? "en" : "es";
  return (I18N[lang] && I18N[lang][key]) || (I18N.es[key]) || key;
}
const T = t; // alias: dentro de handlers 't' es el botón pulsado
function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k && t(k)) el.textContent = t(k);
  });
  const blurb = $("aboutBlurb");
  if (blurb) blurb.textContent = S.lang === "en"
    ? "ProgressFitt works with no account and no ads. Your data stays on this phone."
    : "ProgressFitt funciona sin cuenta ni anuncios. Tus datos se guardan en este teléfono.";
  document.documentElement.lang = S.lang === "en" ? "en" : "es";
}


const OLD_KEY = "cuaderno-apk-v1";
let S = {
  week: 1, day: 1, view: "hoy", month: 1, name: "", startDate: "",
  logs: {}, renames: {}, hidden: [], extras: {}, extraSets: {},
  weeklyWeight: {}, months: {}, hint: true, restSecs: 90,
  accent: "rojo", done: {}, altOn: {}, gymOn: true, gymTime: "18:00", notifTimer: true, permAsked: false, onboarded: null, lastCheckin: "", snoozeUntil: "", height: "", bodyWeight: "", routine: null, setupStep: 1, recovery: {}, sessionOpen: {}, weighWeekday: 1, lang: "es", isPro: false,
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
  const free = ["rojo", "azul", "verde"];
  el.innerHTML = Object.entries(ACCENTS).map(([k, a]) => {
    const locked = !isPro() && !free.includes(k);
    return `<button type="button" class="sw${k === (S.accent || "rojo") ? " on" : ""}${locked ? " locked" : ""}" data-acc="${k}" style="background:${a[1]}" aria-label="${a[0]}" title="${locked ? a[0]+' (Pro)' : a[0]}"></button>`;
  }).join("");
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
  setTimeout(() => t.classList.remove("show"), 2600);
}

function phaseNote(w) {
  const p = phaseOf(w);
  if (p === "intro") return ["Arranque", "Empieza con control. Deja 1–3 reps en reserva."];
  if (p === "base") return ["Construcción", "Volumen estable. Última serie exigente, con buena técnica."];
  if (p === "sube") return ["Progresión", "Si cierras bien las reps, sube un poco el peso la próxima vez."];
  if (p === "sube2") return ["Intensidad", "Mantén la calidad. Prioriza el peso en los movimientos principales."];
  return ["Tope", "Semanas exigentes. Recupera bien entre series y sesiones."];
}

function renderPhasePanel() {
  const currentWeek=+S.week||1;
  const phase=phaseOf(currentWeek), phaseNames={intro:"Arranque",base:"Construcción",sube:"Progresión",sube2:"Intensidad",pico:"Tope"};
  const backupAge=S.lastBackupAt?daysBetween(S.lastBackupAt,dayStr()):999;
  const backupNote=(!isPro() && backupAge>=30)?`<p class="backup-note">Consejo: exporta una copia de seguridad. Tu progreso se guarda en este teléfono.</p>`:`<p class="muted">Copia local${S.lastBackupAt?` · último backup ${S.lastBackupAt}`:" · recuerda exportar periódicamente"}.</p>`;
  const panel=$("phasePanel");
  if(panel) panel.innerHTML=`<div class="phase-summary"><b>${phaseNames[phase]||phase}</b><span class="tag">Semana ${currentWeek}</span></div><p class="muted">Tu plan, sin límite de semanas. ${phaseNote(currentWeek)[1]}</p>${backupNote}`;
}

function render() {
  if (needsSetup()) { renderSetup(); return; }
  document.body.classList.remove("setup");
  applyStaticI18n();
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
function parseRepRange(range) {
  const m = String(range || "").match(/(\d+)\s*[–\-a]\s*(\d+)/i);
  if (m) return { low: +m[1], high: +m[2] };
  const single = String(range || "").match(/(\d+)/);
  if (single) return { low: +single[1], high: +single[1] };
  return { low: null, high: null };
}
function plateRound(kg) {
  if (!(kg > 0)) return kg;
  // saltos realistas de gimnasio: 0.5 kg bajo 40, 1.25 kg de 40–100, 2.5 kg por encima
  let step = 0.5;
  if (kg >= 100) step = 2.5;
  else if (kg >= 40) step = 1.25;
  return Math.round(kg / step) * step;
}
function fmtKg(kg) {
  if (!(kg > 0)) return "—";
  const n = Math.round(kg * 100) / 100;
  return (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, "")) + " kg";
}
function sessionStats(vid, week, day) {
  const rows = [];
  for (let i = 0; i < 12; i++) {
    const r = S.logs[logKey(week, day, vid, i)];
    if (!r) continue;
    const kg = parseFloat(String(r.kg || "").replace(",", "."));
    const reps = parseFloat(String(r.reps || "").replace(",", "."));
    const rpe = parseFloat(String(r.rpe || "").replace(",", "."));
    if (kg > 0 || reps > 0) rows.push({ kg: kg || 0, reps: reps || 0, rpe: Number.isFinite(rpe) ? rpe : null });
  }
  if (!rows.length) return null;
  const kgs = rows.map((x) => x.kg).filter((x) => x > 0);
  const reps = rows.map((x) => x.reps).filter((x) => x > 0);
  const rpes = rows.map((x) => x.rpe).filter((x) => x != null);
  return {
    rows,
    topKg: kgs.length ? Math.max(...kgs) : 0,
    avgKg: kgs.length ? kgs.reduce((a, b) => a + b, 0) / kgs.length : 0,
    minReps: reps.length ? Math.min(...reps) : 0,
    maxReps: reps.length ? Math.max(...reps) : 0,
    avgReps: reps.length ? reps.reduce((a, b) => a + b, 0) / reps.length : 0,
    maxRpe: rpes.length ? Math.max(...rpes) : null,
    avgRpe: rpes.length ? rpes.reduce((a, b) => a + b, 0) / rpes.length : null,
    sets: rows.length,
  };
}
function coachPlan(vid, range) {
  const { low, high } = parseRepRange(range);
  const prev = S.week > 1 ? sessionStats(vid, S.week - 1, S.day) : null;
  const cur = sessionStats(vid, S.week, S.day);
  // fallback historical
  const hist = parseLogEntries().filter((x) => (x.variantId === String(vid) || x.id === String(vid)) && x.kg > 0)
    .sort((a, b) => b.week - a.week || b.day - a.day || b.set - a.set);
  const base = prev || (hist.length ? {
    topKg: hist[0].kg,
    minReps: hist[0].reps,
    maxReps: hist[0].reps,
    maxRpe: hist[0].rpe,
    avgRpe: hist[0].rpe,
    sets: 1,
    rows: [hist[0]],
  } : null);

  if (!base || !(base.topKg > 0)) {
    return {
      tips: ["Sin historial aún. Cuando anotes kg, reps y RPE, aquí verás un resumen de tu última vez para comparar."],
      nextKg: null,
      stepKg: null,
    };
  }

  const kg = base.topKg;
  // paso recomendado según carga (progresión pequeña y sostenible)
  let step = 0.5;
  if (kg >= 100) step = 2.5;
  else if (kg >= 60) step = 1.25;
  else if (kg >= 30) step = 1;
  else step = 0.5;
  // en lb mentales: ~1–2.5 lb ≈ 0.5–1.25 kg
  const tips = [];
  const maxRpe = base.maxRpe;
  const minReps = base.minReps;
  const maxReps = base.maxReps;
  let nextKg = kg;
  let action = "hold";

  // Esfuerzo + progresión (prioridad alta en la “escalera”)
  if (maxRpe != null && maxRpe >= 10) {
    nextKg = plateRound(Math.max(step, kg - step));
    action = "down";
    tips.push(`La última vez el RPE llegó a ${maxRpe}. Referencia suave: alrededor de ${fmtKg(nextKg)}. Tú decides si repetir o ajustar.`);
  } else if (low && minReps > 0 && minReps < low) {
    nextKg = plateRound(Math.max(step, kg - step));
    action = "down";
    tips.push(`La última vez quedaste por debajo de ${low} reps. Dato útil: ${fmtKg(nextKg)} estuvo cerca de ese rango. Tú eliges la carga.`);
  } else if (high && minReps >= high && (maxRpe == null || maxRpe <= 8)) {
    nextKg = plateRound(kg + step);
    action = "up";
    tips.push(`Cerraste ${high}+ reps con RPE cómodo. Si quieres progresar, un paso pequeño sería ~${fmtKg(nextKg)} (+${step} kg).`);
  } else if (high && minReps >= high && maxRpe != null && maxRpe >= 9) {
    nextKg = kg;
    action = "hold";
    tips.push(`Reps altas con RPE ${maxRpe}. Puedes repetir ${fmtKg(kg)} o subir un poco: es tu plan.`);
  } else if (high && maxReps < high) {
    nextKg = kg;
    action = "reps";
    tips.push(`Referencia: ${fmtKg(kg)}. Si te interesa, puedes buscar una rep más hacia ${high}.`);
  } else {
    nextKg = kg;
    action = "hold";
    tips.push(`Última referencia: ${fmtKg(kg)}. El RPE solo ayuda a recordar cómo se sintió la serie.`);
  }

  // Si esta semana ya cargó de más vs el salto recomendado
  if (cur && cur.topKg > 0 && prev && prev.topKg > 0) {
    const jumped = cur.topKg - prev.topKg;
    const fair = step * 1.15;
    if (jumped > fair + 0.05) {
      tips.unshift(`Anotado: +${fmtKg(jumped).replace(" kg","")} kg vs la semana pasada (${fmtKg(prev.topKg)} → ${fmtKg(cur.topKg)}). Solo para que lo veas.`);
    } else if (jumped > 0 && jumped <= fair) {
      tips.push(`Subiste +${fmtKg(jumped).replace(" kg","")} kg. Si más adelante quieres otro paso pequeño, ~${fmtKg(plateRound(cur.topKg + step))} sería una opción.`);
    }
  }

  // Volumen / recuperación suave
  if (base.sets >= 5 && maxRpe != null && maxRpe >= 9) {
    tips.push("Varias series con RPE alto. El descanso entre series y el sueño suelen ayudar; no es una orden, solo un recordatorio.");
  }

  return { tips: tips.slice(0, 3), nextKg: action === "up" || action === "down" ? nextKg : (action === "hold" || action === "reps" ? kg : nextKg), stepKg: step, action };
}
function loadRecommendation(id, range) {
  const plan = coachPlan(id, range);
  return plan.tips[0] || "";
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
  $("streakPanel").innerHTML = `<div class="streak-flame" style="font-size:${flameSize}px" aria-hidden="true">${window.proFlame ? proFlame() : "🔥"}</div><div><b>${streak} ${streak === 1 ? "sesión" : "sesiones"}</b><span>Racha de constancia · descansos programados no la rompen</span></div>`;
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

function startTimer(overrideSecs) {
  const secs = Math.max(15, parseInt(overrideSecs != null ? overrideSecs : S.restSecs, 10) || 90);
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
  if (window.proTimerTick) { try { proTimerTick(timerLeft); } catch (_) {} }
  if (timerLeft <= 0) {
    clearInterval(timerId);
    timerId = null;
    $("timerBar").classList.remove("show");
    try { navigator.vibrate?.(200); } catch (e) {}
    if (window.proTimerDone) { try { proTimerDone(); } catch (_) {} }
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
  <style>body{font:15px/1.45 system-ui,sans-serif;color:#f2f2f2;background:#0a0a0a;padding:20px;max-width:800px;margin:auto}h2,h3{letter-spacing:.02em;margin:1.2em 0 .4em}h2{color:#fff}h3{color:#E5202E}table{width:100%;border-collapse:collapse;margin:8px 0 16px}td,th{border-bottom:1px solid #2a2a2a;text-align:left;padding:8px 4px}th{color:#9a9a9a;font-size:12px;text-transform:uppercase}.wgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}.wgrid div{border:1px solid #2a2a2a;border-radius:12px;padding:10px;background:#141414}.wgrid small{color:#9a9a9a}.dayline{color:#9a9a9a;margin-top:14px}</style></head><body>${body}</body></html>`;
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
    app: "ProgressFitt",
    appVersion: APP_VERSION,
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
    toast(t("toast_backup_ok"));
  })();
}

function importBackupFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const state = data.state || data;
      if (!state || typeof state !== "object" || Array.isArray(state) || (!state.logs && !state.routine && state.week == null && !state.name)) throw new Error("formato");
      const msg = S.lang === "en"
        ? "Importing will replace current data on this phone. Continue?"
        : "Importar esta copia reemplazará los datos actuales en este teléfono. ¿Continuar?";
      if (!confirm(msg)) return;
      const keepLang = S.lang;
      Object.assign(S, state);
      if (!S.lang) S.lang = keepLang;
      S.view = "hoy";
      save();
      render();
      toast(t("toast_backup_in"));
    } catch (e) {
      toast(t("toast_backup_bad"));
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
    if (S.done[k]) {
      delete S.done[k];
      toast("Marca quitada");
    } else {
      S.done[k] = dayStr();
      toast("Día marcado. Puedes cerrar la sesión con Atrás");
      try { navigator.vibrate?.(40); } catch (e) {}
    }
    save(); render(); return;
  }
  if (t.id === "tgTimer") { S.notifTimer = S.notifTimer === false; save(); renderAvisos(); return; }
  if (t.id === "tgGym") { S.gymOn = !S.gymOn; save(); renderAvisos(); askNotifPerm().then(scheduleGym); return; }
  if (t.id === "askPerm") { askNotifPerm().then((ok) => { toast(ok ? "Notificaciones activadas" : "Permiso no concedido"); scheduleGym(); }); return; }
  if (t.dataset.acc) {
    const free = ["rojo", "azul", "verde"];
    if (!isPro() && !free.includes(t.dataset.acc)) { requirePro(S.lang==="en"?"Extra colors":"Colores extra"); return; }
    S.accent = t.dataset.acc; save(); applyAccent(); renderSwatches(); return;
  }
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
  if (t.dataset.copyDay) { copyDayFromLastWeek(); return; }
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
  if (t.id === "print") { if (!requirePro(S.lang==="en"?"Report export":"Informe")) return; shareReport(); return; }
  if (t.id === "exportBackup" || t.id === "exportBackup2") { exportBackup(); return; }
  if (t.id === "importBackup" || t.id === "importBackup2") { $("importFile").click(); return; }
  if (t.id === "timerStop") { stopTimer(); return; }
  if (t.id === "resetPlan") {
    if (confirm("¿Quitar renombres y ejercicios ocultos? No se borran tus kilos ni tu rutina.")) {
      S.renames = {};
      S.hidden = [];
      save(); render(); toast("Nombres restablecidos");
    }
  }
}

function onInput(e) {
  const el = e.target;
  if (el.dataset.log) {
    const k = logKey(S.week, S.day, el.dataset.log, +el.dataset.set);
    S.logs[k] = S.logs[k] || {};
    let value = el.value.replace(/[^\d.,]/g, "");
    if (el.dataset.field === "rpe" && value !== "") {
      const n = Math.max(1, Math.min(10, Number(value.replace(",", "."))));
      value = String(n);
      el.value = value;
    }
    S.logs[k][el.dataset.field] = value;
    save();
    const row = el.closest(".set");
    if (row) {
      const kgEl = row.querySelector('[data-field="kg"]');
      const repsEl = row.querySelector('[data-field="reps"]');
      const complete = !!(kgEl && kgEl.value && repsEl && repsEl.value);
      row.classList.toggle("filled", complete);
      if (complete && (el.dataset.field === "kg" || el.dataset.field === "reps" || el.dataset.field === "rpe")) {
        const rs = el.dataset.rest || row.dataset.rest;
        startTimer(rs);
      }
      if (el.dataset.field === "kg" && el.value && S.week > 1) {
        const vid = el.dataset.log;
        const curKg = parseFloat(String(el.value).replace(",", "."));
        const prev = sessionStats(vid, S.week - 1, S.day);
        if (prev && prev.topKg > 0 && curKg > 0) {
          const step = prev.topKg >= 100 ? 2.5 : prev.topKg >= 60 ? 1.25 : prev.topKg >= 30 ? 1 : 0.5;
          const jumped = curKg - prev.topKg;
          if (jumped > step * 1.5 + 0.05) {
            /* sin aviso mandón: el tip bajo el ejercicio basta */
          }
        }
      }
    }
    const list = (S.routine || [])[S.day - 1]?.exercises || [];
    let planned = 0, done = 0;
    list.forEach((ex) => {
      const n = Math.max(1, Math.min(10, parseInt(ex.sets, 10) || 3));
      planned += n;
      const choice = Number(S.altOn?.[S.week + ":" + S.day + ":" + ex.id] || 0);
      const eid = choice ? ex.id + "~alt" + choice : ex.id;
      for (let i = 0; i < n; i++) if (S.logs[logKey(S.week, S.day, eid, i)]?.kg) done++;
    });
    const pct = $("sessionHead")?.querySelector(".pct");
    if (pct) {
      const p = planned ? Math.round((done / planned) * 100) : 0;
      pct.textContent = p + "%";
      const bar = $("sessionHead").querySelector(".bar span");
      if (bar) bar.style.width = p + "%";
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
  if (el.id === "pdfName") {
    const was = isPro();
    S.name = el.value; save(); $("who").textContent = S.name || "ProgressFitt";
    if (was !== isPro()) { toast(isPro() ? t("pro_active") : "Free"); render(); }
    return;
  }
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


document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const el = e.target;
  if (!el || !el.dataset || !el.dataset.log) return;
  e.preventDefault();
  const inputs = [...document.querySelectorAll("#list input[data-log]")];
  const i = inputs.indexOf(el);
  if (i >= 0 && i < inputs.length - 1) inputs[i + 1].focus();
  else el.blur();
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
          ${(d.exercises || []).map((ex, j) => { const alts=Array.isArray(ex.alternatives)?ex.alternatives:(ex.alt?[ex.alt]:[]); return `<div class="routine-exercise" style="margin-top:10px"><input data-su-ex="${i}" data-j="${j}" data-f="name" value="${esc(ex.name)}" placeholder="Nombre del ejercicio"><div class="grid2"><input data-su-ex="${i}" data-j="${j}" data-f="reps" value="${esc(ex.reps||"")}" placeholder="Reps ej. 8–10"><input data-su-ex="${i}" data-j="${j}" data-f="restSecs" inputmode="numeric" value="${esc(ex.restSecs||S.restSecs||90)}" placeholder="Descanso s"></div><div class="alt-grid"><input data-su-ex="${i}" data-j="${j}" data-f="alt1" value="${esc(alts[0]||"")}" placeholder="Alternativa 1"><input data-su-ex="${i}" data-j="${j}" data-f="alt2" value="${esc(alts[1]||"")}" placeholder="Alternativa 2"><input data-su-ex="${i}" data-j="${j}" data-f="alt3" value="${esc(alts[2]||"")}" placeholder="Alternativa 3"></div></div>`; }).join("")}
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


function logsForVariant(vid, week, day) {
  const out = [];
  for (let i = 0; i < 12; i++) {
    const row = S.logs[logKey(week, day, vid, i)];
    if (row && (row.kg || row.reps)) out.push({ i, ...row });
  }
  return out;
}
function personalBestKg(vid) {
  let best = 0;
  Object.keys(S.logs || {}).forEach((k) => {
    const parts = k.split(":");
    if (parts.length < 4) return;
    const id = parts[2];
    if (id !== String(vid) && !String(vid).startsWith(id) && id.split("~")[0] !== String(vid).split("~")[0]) return;
    if (String(vid).includes("~") && id !== String(vid)) return;
    if (!String(vid).includes("~") && id !== String(vid) && !id.startsWith(String(vid) + "~")) return;
    const kg = parseFloat(String(S.logs[k].kg || "").replace(",", "."));
    if (kg > best) best = kg;
  });
  return best;
}
function suggestLoad(vid, range) {
  const plan = coachPlan(vid, range);
  if (!(plan.nextKg > 0)) return null;
  const label = plan.action === "up"
    ? `Opción: ~${fmtKg(plan.nextKg)} (+${plan.stepKg} kg)`
    : plan.action === "down"
      ? `Opción: ~${fmtKg(plan.nextKg)}`
      : plan.action === "reps"
        ? `Opción: ${fmtKg(plan.nextKg)} y, si quieres, +1 rep`
        : `Referencia: ${fmtKg(plan.nextKg)}`;
  return { kg: plan.nextKg, label, tips: plan.tips, action: plan.action };
}
function formatPrevSets(vid) {
  if (S.week < 2) return "";
  const prev = logsForVariant(vid, S.week - 1, S.day);
  if (!prev.length) return "";
  const bits = prev.map((r) => `${r.kg || "?"}×${r.reps || "?"}${r.rpe ? "@" + r.rpe : ""}`);
  return bits.join(" · ");
}
function copyDayFromLastWeek() {
  if (S.week < 2) { toast("Aún no hay semana anterior"); return; }
  const list = ((S.routine || [])[S.day - 1] || {}).exercises || [];
  let n = 0;
  list.forEach((ex) => {
    const choice = Number(S.altOn[S.week + ":" + S.day + ":" + ex.id] || 0);
    const vid = choice ? ex.id + "~alt" + choice : ex.id;
    const prevChoice = Number(S.altOn[(S.week - 1) + ":" + S.day + ":" + ex.id] || 0);
    const pvid = prevChoice ? ex.id + "~alt" + prevChoice : ex.id;
    for (let i = 0; i < 12; i++) {
      const prev = S.logs[logKey(S.week - 1, S.day, pvid, i)];
      if (!prev || (!prev.kg && !prev.reps)) continue;
      const k = logKey(S.week, S.day, vid, i);
      S.logs[k] = { ...(S.logs[k] || {}), kg: prev.kg || "", reps: prev.reps || "", rpe: prev.rpe || "" };
      n++;
    }
  });
  save();
  render();
  toast(n ? "Copiada la semana pasada" : "No había datos la semana pasada");
}



function todayKey() { return dayStr(); }
function recoveryDoneToday() {
  const r = (S.recovery || {})[todayKey()];
  return !!(r && (r.sleep || r.energy || r.soreness || r.mood || r.notes));
}
function needsWeeklyWeight() {
  const w = String(S.week || 1);
  return !String(S.weeklyWeight?.[w] || "").trim();
}
function needsMonthlyMeasures() {
  const m = String(monthOf(S.week));
  const measures = (S.months?.[m] || S.months?.[Number(m)] || {}).measures || {};
  const filled = Object.values(measures).some((v) => String(v || "").trim());
  if (filled) return false;
  if (!S.lastCheckin) return true;
  return daysBetween(S.lastCheckin, todayKey()) >= 28;
}
function sessionKey() { return (S.week || 1) + ":" + (S.day || 1); }
function isSessionOpen() { return !!(S.sessionOpen || {})[sessionKey()]; }
function setSessionOpen(on) {
  S.sessionOpen = S.sessionOpen || {};
  if (on) S.sessionOpen[sessionKey()] = true;
  else delete S.sessionOpen[sessionKey()];
  save();
}
function exerciseRestSecs(ex) {
  const n = parseInt(ex && ex.restSecs, 10);
  if (Number.isFinite(n) && n >= 15) return n;
  return Math.max(15, parseInt(S.restSecs, 10) || 90);
}
function renderStreakChip() {
  const n = currentTrainingStreak();
  if (!(n > 0)) return "";
  return `<section class="card streak-card"><div class="phase-summary"><b>${t("streak_label")}</b><span class="tag">${n} ${S.lang==="en"?"days":"días"}</span></div><p class="muted">${S.lang==="en"?"Keep logging sessions. Rest days do not break your plan.":"Sigue registrando sesiones. Los descansos del plan no rompen la constancia."}</p></section>`;
}
function renderHoyChecklist() {
  const parts = [];
  // Recovery every day
  if (!recoveryDoneToday()) {
    parts.push(`<section class="card flow-card" id="hoyRecovery">
      <p class="kicker">Paso diario</p>
      <h3>${t("rec_title")}</h3>
      <p class="muted">${t("rec_help")}</p>
      <div class="grid2">
        <label>Sueño (h)<input id="hoyRecSleep" inputmode="decimal" placeholder="7.5"></label>
        <label>Energía (1–10)<input id="hoyRecEnergy" inputmode="numeric" placeholder="7"></label>
        <label>Agujetas (1–10)<input id="hoyRecSoreness" inputmode="numeric" placeholder="4"></label>
        <label>Ánimo (1–10)<input id="hoyRecMood" inputmode="numeric" placeholder="8"></label>
      </div>
      <label>Nota<input id="hoyRecNotes" placeholder="Opcional"></label>
      <p></p>
      <button type="button" class="primary" id="hoySaveRecovery">${t("rec_save")}</button>
    </section>`);
  } else {
    parts.push(`<section class="card flow-done"><p class="muted">${t("rec_done")}</p></section>`);
  }
  // Weekly weight
  if (needsWeeklyWeight()) {
    parts.push(`<section class="card flow-card" id="hoyWeight">
      <p class="kicker">Esta semana</p>
      <h3>${t("weight_title")}</h3>
      <p class="muted">Obligatorio esta semana: anota tu peso (semana ${S.week}).</p>
      <label>Peso (kg)<input id="hoyWeightKg" inputmode="decimal" placeholder="80.0"></label>
      <p></p>
      <button type="button" class="primary" id="hoySaveWeight">${t("weight_save")}</button>
    </section>`);
  }
  // Monthly measures
  if (needsMonthlyMeasures()) {
    const m = monthOf(S.week);
    parts.push(`<section class="card flow-card" id="hoyMeasures">
      <p class="kicker">Mes ${m}</p>
      <h3>${t("measures_title")}</h3>
      <p class="muted">Obligatorio este mes: actualiza cintura y el resto de medidas.</p>
      <div class="grid2">
        ${[["cuello","Cuello"],["pecho","Pecho"],["cintura","Cintura"],["cadera","Cadera"],["brazo","Brazo"],["muslo","Muslo"]].map(([id,lab]) =>
          `<label>${lab} (cm)<input data-hoy-m="${id}" inputmode="decimal" placeholder="cm"></label>`).join("")}
      </div>
      <p></p>
      <button type="button" class="primary" id="hoySaveMeasures">${t("measures_save")}</button>
    </section>`);
  }
  return parts.join("");
}



function restDayMessage() {
  const msgs = [
    { t: "Día libre", m: "La recuperación también es progreso." },
    { t: "Descanso activo", m: "Camina un poco, estira y bebe agua. Mañana vuelves más fuerte." },
    { t: "Cuerpo en obra", m: "Hoy el músculo se repara. Duerme y come proteína." },
    { t: "Sin prisa", m: "No entrenar también es parte del plan. Disfruta el día." },
    { t: "Recarga", m: "Baja el estrés, sube el sueño. El progreso se cocina en reposo." },
    { t: "Modo recovery", m: "Movilidad suave, ducha caliente y buena comida." },
    { t: "El plan manda", m: "Si hoy toca descanso, tómatelo en serio. Es entrenamiento invisible." },
    { t: "Mañana se levanta", m: "Hoy guardas gasolina. Cuando vuelvas, aprovecha cada serie." },
    { t: "Escucha al cuerpo", m: "Si hay agujetas fuertes, hoy es oro. Relájate sin culpa." },
    { t: "Hidrata y repón", m: "Agua, minerales y comida de verdad. Tu sistema nervioso también descansa." },
    { t: "Mente fuera del gym", m: "Un día sin barras no borra tu constancia. Vuelve cuando toque." },
    { t: "Sueño = series extra", m: "Prioriza dormir. Es la mejora más barata y efectiva." },
    { t: "Paseo corto", m: "Si te apetece, 20 minutos andando. Nada de machacarte." },
    { t: "Foto del progreso", m: "A veces el avance se ve en el espejo… y a veces en cómo te sientes." },
    { t: "Constancia > intensidad", m: "Los que llegan no son los que nunca paran: son los que vuelven." },
    { t: "Día de cocina", m: "Prepara comidas. El entreno de mañana empieza en la nevera." },
    { t: "Sin FOMO de gym", m: "Tu rutina ya está diseñada. Hoy toca off y punto." },
    { t: "Reset del sistema", m: "Baja el volumen mental. El cuerpo agradece el silencio." },
    { t: "Pequeños cuidados", m: "Espalda, caderas, hombros: estiramientos suaves y a otra cosa." },
    { t: "Respira", m: "Cinco minutos de respiración lenta. Suena simple y funciona." },
    { t: "Sol y aire", m: "Si puedes, un rato de luz natural. Ayuda al ánimo y al reloj interno." },
    { t: "Sin culpa", m: "Descansar no es fallar. Fallar sería ignorar lo que el plan pide hoy." },
    { t: "Tejido en reparación", m: "Las microlesiones de ayer se cierran hoy. Déjalas trabajar." },
    { t: "Agenda ligera", m: "Evita otro estrés fuerte. El gym puede esperar; el plan no se rompe." },
    { t: "Bebe más agua", m: "La fatiga a veces es deshidratación disfrazada." },
    { t: "Música y calma", m: "Hoy no hay marcas que batir. Solo recuperar." },
    { t: "Mira atrás", m: "Revisa la semana pasada en Análisis. Ver el progreso motiva sin levantar hierro." },
    { t: "Rodillas y codos", m: "Articulaciones felices mañana = no forzar hoy." },
    { t: "Un café, sin prisa", m: "Disfruta el día. El barbell sigue ahí cuando vuelvas." },
    { t: "Noche temprana", m: "Si puedes, acuéstate antes. Mañana se nota en cada serie." },
    { t: "Estirar es opcional", m: "Si te duele algo, prioriza reposo. Si te sientes bien, movilidad suave." },
    { t: "No es pérdida", m: "En 48–72 h de buen descanso sueles volver igual o mejor." },
    { t: "Mensaje del plan", m: "Hoy: cero series. Mañana: intención. Así se sostiene un año." },
    { t: "Cuerpo listo", m: "Usa el día para notar energía y agujetas. Te sirve para el próximo entreno." },
    { t: "Desconexión", m: "Silencia notificaciones del gym. Hoy toca vivir fuera del rack." },
  ];
  const seed = (S.week || 1) * 7 + (S.day || 1) + (todayKey?.() || "").length;
  return msgs[Math.abs(seed) % msgs.length];
}

function userHasRoutine() {
  return Array.isArray(S.routine) && S.routine.some((d) => !d.rest && (d.exercises || []).some((ex) => (ex.name || "").trim()));
}

function renderEmptyHoy() {
  $("addEx").hidden = true;
  $("weeks").innerHTML = "";
  $("days").innerHTML = "";
  $("hint").hidden = true;
  $("sessionHead").innerHTML = `<div><p class="kicker">ProgressFitt</p><h2>${t("empty_title")}</h2><p class="muted">${t("empty_help")}</p></div>`;
  $("list").innerHTML = `<button type="button" class="primary" id="editRoutine">${t("empty_cta")}</button>`;
}

function restTip(week, day) {
  const tips=["Prioriza una buena noche de sueño: la recuperación también forma parte del progreso.","Mantente hidratado durante el día y acompaña tu descanso con comidas completas.","Los músculos se adaptan mientras te recuperas. Hoy dale prioridad al descanso.","Come suficiente, hidrátate y deja que tu cuerpo asimile el trabajo de las sesiones.","Un horario de sueño regular puede ayudarte a llegar con más energía al próximo entrenamiento."];
  return tips[(Math.max(1,week)*7+day)%tips.length];
}
function renderMyHoy() {
  const days = S.routine;
  if (S.day < 1 || S.day > 7) S.day = 1;
  const d = days[S.day - 1];
  $("weeks").innerHTML = Array.from({ length: Math.max(12, Math.min(52, (+S.week || 1) + 4)) }, (_, i) => {
    const n = i + 1;
    return `<button type="button" class="${n === S.week ? "on" : ""}" data-week="${n}">${n}</button>`;
  }).join("");
  $("days").innerHTML = days.map((day, i) =>
    `<button type="button" class="${i + 1 === S.day ? "on" : ""}" data-day="${i + 1}">${day.rest ? "Off" : esc((day.title || "").slice(0, 3))}</button>`).join("");
  $("hint").hidden = true;

  const checklist = renderHoyChecklist();
  const pendingGate = !recoveryDoneToday() || needsWeeklyWeight() || needsMonthlyMeasures();

  if (d.rest) {
    $("sessionHead").innerHTML = `<div><p class="kicker">${esc(d.title || "Hoy")}</p><h2>Descanso</h2><p class="muted">Sin entrenamiento programado.</p></div>`;
    const rm = restDayMessage();
    $("list").innerHTML = renderStreakChip() + checklist + `<section class="card restbox"><p class="kicker">Hoy no entrenas</p><h3>${esc(rm.t)}</h3><p class="muted">${esc(rm.m)}</p><p class="muted" style="margin-top:12px">Vuelve a Hoy el próximo día de entreno. Cuerpo y Análisis siguen disponibles.</p></section>`;
    return;
  }

  const list = d.exercises || [];
  const variant = (ex) => {
    const choice = Number(S.altOn[S.week + ":" + S.day + ":" + ex.id] || 0);
    const alts = [ex.alt1, ex.alt2, ex.alt3].filter(Boolean);
    const vname = choice && alts[choice - 1] ? alts[choice - 1] : ex.name;
    const vid = choice ? ex.id + "~alt" + choice : ex.id;
    return { choice, alts, vname, vid };
  };
  let planned = 0, done = 0;
  list.forEach((ex) => {
    const n = Math.max(1, Math.min(10, parseInt(ex.sets, 10) || 3));
    planned += n;
    for (let i = 0; i < n; i++) if (S.logs[logKey(S.week, S.day, variant(ex).vid, i)]?.kg) done++;
  });
  const pct = planned ? Math.round((done / planned) * 100) : 0;
  const open = isSessionOpen();

  $("sessionHead").innerHTML = `<div><p class="kicker">${esc(d.title)}</p><h2>${esc(d.focus || "Entreno")}</h2><p class="muted">Semana ${S.week}${open ? ` · ${done}/${planned || 0} series` : ""}</p></div>${open ? `<b class="pct">${pct}%</b><div class="bar"><span style="width:${pct}%"></span></div>` : ""}`;

  if (!open) {
    const canStart = recoveryDoneToday() && !needsWeeklyWeight() && !needsMonthlyMeasures();
  const streakHtml = renderStreakChip();
  let gateMsg = "Completa lo pendiente arriba y luego empieza.";
  if (!recoveryDoneToday()) gateMsg = t("gate_rec");
  else if (needsWeeklyWeight()) gateMsg = t("gate_w");
  else if (needsMonthlyMeasures()) gateMsg = t("gate_m");
  else gateMsg = t("gate_ok");
  $("list").innerHTML = streakHtml + checklist + `<section class="card flow-card">
      <p class="kicker">Entrenamiento</p>
      <h3>${esc(d.focus || d.title || "Sesión")}</h3>
      <p class="muted">${list.length} ejercicios · ~${list.reduce((s,ex)=>s+(parseInt(ex.sets,10)||3),0)} series</p>
      <p class="muted">${gateMsg}</p>
      <p></p>
      <button type="button" class="heat" id="startWorkout" ${canStart ? "" : "disabled"} style="${canStart ? "" : "opacity:.45"}">Empezar entreno</button>
      ${S.week > 1 ? `<p></p><button type="button" class="ghost" data-copy-day="1">Copiar semana pasada</button>` : ""}
    </section>`;
    return;
  }

  const copyBtn = S.week > 1 ? `<button type="button" class="ghost" data-copy-day="1" style="width:100%;margin-top:10px">Copiar semana pasada</button>` : "";
  const backBtn = `<button type="button" class="ghost back-session" id="endWorkout">${t("back")}</button>`;
  const endBtn = `<button type="button" class="ghost back-session" id="endWorkout" style="margin-top:12px">${t("close_session")}</button>`;
  const cards = list.map((ex, idx) => {
    const v = variant(ex);
    const setCount = Math.max(1, Math.min(10, parseInt(ex.sets, 10) || 3));
    const rest = exerciseRestSecs(ex);
    const sug = suggestLoad(v.vid, ex.reps);
    const plan = coachPlan(v.vid, ex.reps);
    const prevTxt = formatPrevSets(v.vid);
    const pb = personalBestKg(v.vid);
    const prevLine = prevTxt ? `<p class="prev">Sem. pasada: ${esc(prevTxt)}</p>` : "";
    const prLine = pb > 0 ? `<p class="pr-badge">PR ${esc(pb)} kg</p>` : "";
    const sugLine = [
      sug ? `<p class="recommend">${esc(sug.label)}</p>` : "",
      ...(plan.tips || []).slice(0, 2).map((t) => `<p class="coach-tip">${esc(t)}</p>`)
    ].join("");
    const pills = v.alts.length ? `<div class="vars"><button type="button" class="${v.choice === 0 ? "on" : ""}" data-var="${esc(ex.id)}" data-v="0">Principal</button>${v.alts.map((a, i) => `<button type="button" class="${v.choice === i + 1 ? "on" : ""}" data-var="${esc(ex.id)}" data-v="${i + 1}">${esc(a)}</button>`).join("")}</div>` : "";
    const setRows = Array.from({ length: setCount }, (_, i) => {
      const val = S.logs[logKey(S.week, S.day, v.vid, i)] || {};
      const pv = S.week > 1 ? S.logs[logKey(S.week - 1, S.day, v.vid, i)] : null;
      const filled = !!(val.kg && val.reps);
      const isPr = val.kg && parseFloat(String(val.kg).replace(",", ".")) >= pb && pb > 0;
      const phKg = (sug && i === 0 && !val.kg) ? String(sug.kg) : (pv?.kg || "kg");
      return `<div class="set${filled ? " filled" : ""}${isPr ? " is-pr" : ""}" data-rest="${rest}"><span>${i + 1}</span>
        <input inputmode="decimal" enterkeyhint="next" placeholder="${esc(phKg)}" value="${esc(val.kg || "")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="kg" data-rest="${rest}" aria-label="Kilos serie ${i + 1}">
        <input inputmode="decimal" enterkeyhint="next" placeholder="${esc(pv?.reps || "reps")}" value="${esc(val.reps || "")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="reps" data-rest="${rest}" aria-label="Reps serie ${i + 1}">
        <input inputmode="decimal" enterkeyhint="done" placeholder="RPE" title="RPE 10 = fallo" type="number" min="1" max="10" step="1" value="${esc(val.rpe || "")}" data-log="${esc(v.vid)}" data-set="${i}" data-field="rpe" data-rest="${rest}" aria-label="RPE serie ${i + 1}"></div>`;
    }).join("");
    return `<article class="card" data-ex-card="${esc(ex.id)}" data-rest="${rest}"><div class="exhead"><span class="num">${String(idx + 1).padStart(2, "0")}</span><div>
      <p class="name">${esc(v.vname)}</p>
      <p class="muted">${ex.reps ? "Objetivo " + esc(ex.reps) + " reps" : "Reps"}${ex.muscle ? " · " + esc(ex.muscle) : ""} · descanso ${rest}s</p>
      ${prevLine}${prLine}${sugLine}</div></div>${pills}
      <div class="cols"><span></span><span>Kg</span><span>Reps</span><span>RPE</span></div>${setRows}
      <div class="tools"><button type="button" class="ghost" data-custom-addset="${esc(ex.id)}">+ Serie</button><button type="button" class="quiet" data-custom-removeset="${esc(ex.id)}">− Serie</button>
      ${S.week > 1 ? `<button type="button" class="quiet" data-copy="${esc(v.vid)}">Copiar ejercicio</button>` : ""}</div></article>`;
  }).join("") || `<section class="card"><p class="muted">Este día no tiene ejercicios.</p></section>`;
  const isDone = !!S.done[S.week + ":" + S.day];
  const fin = list.length ? `<button type="button" class="ghost finish" data-finish="1">${isDone ? "Quitar marca de entrenado" : "Marcar día como entrenado"}</button>` : "";
  $("list").innerHTML = backBtn + (weekDots ? weekDots() : "") + cards + copyBtn + fin + endBtn;
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  
  if (t.id === "proUnlock") {
    const code = prompt(S.lang === "en" ? "Enter Pro license code" : "Código de licencia Pro");
    if (code == null) return;
    if (unlockProWithCode(code)) { toast(T("pro_active")); render(); }
    else toast(S.lang === "en" ? "Invalid code" : "Código no válido");
    return;
  }
  if (t.id === "proDemo") {
    /* Buyer: replace with Play Billing. Demo toggle for testing. */
    S.isPro = !S.isPro; save(); toast(isPro() ? T("pro_active") : "Free"); render(); return;
  }
  if (t.id === "langEs") { S.lang = "es"; save(); render(); toast("Español"); return; }
  if (t.id === "langEn") { S.lang = "en"; save(); render(); toast("English"); return; }
  if (t.id === "openAbout") {
    $("aboutTitle").textContent = t("about_title");
    $("aboutBody").textContent = t("about_body");
    $("aboutModal").classList.add("show");
    return;
  }
  if (t.id === "openPrivacy") {
    $("privacyTitle").textContent = t("privacy_title");
    $("privacyBody").textContent = t("privacy_body");
    $("privacyModal").classList.add("show");
    return;
  }
  if (t.id === "aboutClose") { $("aboutModal").classList.remove("show"); return; }
  if (t.id === "privacyClose") { $("privacyModal").classList.remove("show"); return; }
  if (t.id === "startWorkout") {
    if (!recoveryDoneToday()) { toast(t("gate_rec")); return; }
    if (needsWeeklyWeight()) { toast(t("gate_w")); return; }
    if (needsMonthlyMeasures()) { toast(t("gate_m")); return; }
    setSessionOpen(true);
    render();
    return;
  }
  if (t.id === "endWorkout") {
    setSessionOpen(false);
    toast("Sesión cerrada");
    render();
    return;
  }
  if (t.id === "hoySaveRecovery") {
    S.recovery = S.recovery || {};
    S.recovery[todayKey()] = {
      sleep: $("hoyRecSleep")?.value || "",
      energy: $("hoyRecEnergy")?.value || "",
      soreness: $("hoyRecSoreness")?.value || "",
      mood: $("hoyRecMood")?.value || "",
      notes: $("hoyRecNotes")?.value || ""
    };
    save();
    toast("Recuperación guardada");
    render();
    return;
  }
  if (t.id === "hoySaveWeight") {
    const v = ($("hoyWeightKg")?.value || "").replace(/[^\d.,]/g, "");
    if (!v) { toast("Escribe tu peso"); return; }
    S.weeklyWeight[String(S.week)] = v;
    save();
    toast("Peso de la semana guardado");
    render();
    return;
  }
  if (t.id === "hoySaveMeasures") {
    const m = String(monthOf(S.week));
    S.months[m] = S.months[m] || { notes: "", measures: {} };
    document.querySelectorAll("[data-hoy-m]").forEach((el) => {
      S.months[m].measures[el.dataset.hoyM] = el.value.replace(/[^\d.,]/g, "");
    });
    S.lastCheckin = todayKey();
    save();
    toast("Medidas guardadas");
    render();
    return;
  }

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
