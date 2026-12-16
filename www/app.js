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
      ["pushdown", "Extensión de tríceps", "Tríceps · polea", "iso", "10–12"],
      ["dip", "Fondos en banco", "Tríceps", "iso", "8–12"],
      ["revcrunch", "Crunch inverso", "Abdomen", "iso", "10–15"],
    ]},
    { day: 5, title: "Legs", focus: "Hipertrofia", weekday: "Sábado", exercises: [
      ["press-r", "Prensa", "Cuádriceps", "main", "8–10"],
      ["standcurl", "Curl femoral de pie", "Isquios", "second", "10–12"],
      ["lunge", "Zancada", "Cuádriceps", "second", "8–10"],
      ["legext-r2", "Extensión de cuádriceps", "Cuádriceps", "second", "12–15"],
      ["add-r", "Aductores", "Aductor · máquina", "iso", "12–15"],
      ["calfstand", "Gemelo de pie", "Gemelo", "iso", "8–12"],
      ["abd-r", "Abductores", "Abductor · máquina", "iso", "12–15"],
    ]},
  ],
};

const MEASURES = [
  ["peso", "Peso", "kg"], ["hombros", "Hombros", "cm"], ["pecho", "Pecho", "cm"],
  ["brazoD", "Brazo der.", "cm"], ["brazoI", "Brazo izq.", "cm"], ["cintura", "Cintura", "cm"],
  ["cadera", "Cadera", "cm"], ["musloD", "Muslo der.", "cm"], ["musloI", "Muslo izq.", "cm"],
  ["gemeloD", "Gemelo der.", "cm"], ["gemeloI", "Gemelo izq.", "cm"], ["cuello", "Cuello", "cm"],
];
const PHOTOS = [["frente", "Frente"], ["perfil", "Perfil"], ["espalda", "Espalda"], ["pose", "Pose"]];
const SETS = {
  intro: { main: 2, second: 2, iso: 2 },
  base: { main: 3, second: 2, iso: 2 },
  sube: { main: 3, second: 3, iso: 2 },
  sube2: { main: 4, second: 3, iso: 3 },
  pico: { main: 4, second: 4, iso: 3 },
};

const KEY = "cuaderno-apk-v1";
let S = { week: 1, day: 1, view: "hoy", month: 1, name: "", startDate: "", logs: {}, renames: {}, hidden: [], extras: {}, extraSets: {}, weeklyWeight: {}, months: {}, hint: true };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}

function save() {
  const { view, month, ...rest } = S;
  localStorage.setItem(KEY, JSON.stringify(rest));
}
function blockOf(w) { return w <= 5 ? "fundacion" : "rampa"; }
function phaseOf(w) {
  if (w === 1 || w === 6) return "intro";
  if (w <= 5) return "base";
  if (w <= 8) return "sube";
  if (w <= 10) return "sube2";
  return "pico";
}
function monthOf(w) { return w <= 4 ? 1 : w <= 8 ? 2 : 3; }
function weeksOf(m) { return m === 1 ? [1, 2, 3, 4] : m === 2 ? [5, 6, 7, 8] : [9, 10, 11, 12]; }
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
    let failure = false;
    if (phase === "intro") rpe = i === n - 1 ? "8–9" : "7–8";
    else if (i === n - 1) { rpe = "fallo"; failure = true; }
    else if (n >= 4 && i === 0) rpe = "7";
    else if (i === n - 2) rpe = "8–9";
    rows.push({ rpe, failure });
  }
  const extra = S.extraSets[week + ":" + S.day + ":" + ex.id] || 0;
  for (let i = 0; i < extra; i++) rows.push({ rpe: phase === "intro" ? "8–9" : "fallo", failure: phase !== "intro" });
  return rows;
}
function logKey(w, d, id, i) { return w + ":" + d + ":" + id + ":" + i; }
function esc(v) {
  const map = { "&": "amp", "<": "lt", ">": "gt", '"': "quot", "'": "#39" };
  return String(v ?? "").replace(/[&<>"']/g, (c) => "&" + map[c] + ";");
}
const $ = (id) => document.getElementById(id);

function phaseNote(w) {
  const p = phaseOf(w);
  if (p === "intro") return ["Entrada", "Deja 1 a 3 reps en reserva. No hace falta llegar al fallo."];
  if (p === "base") return ["Base", "Volumen estable. La última serie va al fallo técnico."];
  if (p === "sube") return ["Volumen +", "Primera subida de series. Última serie al fallo."];
  if (p === "sube2") return ["Volumen ++", "Segunda subida. Si cierras el rango alto, sube el peso."];
  return ["Pico", "Las semanas más duras. Última serie al fallo."];
}

function render() {
  const w = S.week;
  const block = blockOf(w);
  const [plabel, pnote] = phaseNote(w);
  $("weekNum").textContent = w;
  $("who").textContent = S.name || "ProgressFitt";
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.view === S.view));
  $("hoy").hidden = S.view !== "hoy";
  $("cuerpo").hidden = S.view !== "cuerpo";
  $("pdf").hidden = S.view !== "pdf";
  if (S.view === "hoy") renderHoy(block, plabel, pnote);
  if (S.view === "cuerpo") renderBody();
  if (S.view === "pdf") renderPdf();
}

function renderHoy(block, plabel, pnote) {
  const day = dayDef(block, S.day);
  $("weeks").innerHTML = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    return `<button type="button" class="${n === S.week ? "on" : ""}" data-week="${n}">${n}</button>`;
  }).join("");
  $("days").innerHTML = PROGRAM[block].map((d) =>
    `<button type="button" class="${d.day === S.day ? "on" : ""}" data-day="${d.day}">${d.title}</button>`).join("");
  const list = exercises(block, S.day);
  let planned = 0, done = 0;
  list.forEach((ex) => {
    const n = setPlans(ex, S.week).length;
    planned += n;
    for (let i = 0; i < n; i++) if (S.logs[logKey(S.week, S.day, ex.id, i)]?.kg) done++;
  });
  const pct = planned ? Math.round((done / planned) * 100) : 0;
  $("sessionHead").innerHTML = `<div><p class="kicker">${esc(day.weekday)} · ${block === "fundacion" ? "Fundación" : "Rampa"}</p><h2>Día ${S.day} · ${esc(day.title)}</h2><p class="muted">${esc(day.focus)}</p></div><b class="pct">${pct}%</b><div class="bar"><span style="width:${pct}%"></span></div><p class="muted"><b class="paper">${esc(plabel)}.</b> ${esc(pnote)}</p>${S.week === 6 ? `<p>Bloque nuevo: anota pesos desde cero.</p>` : ""}`;
  $("hint").hidden = !S.hint;
  $("list").innerHTML = list.map((ex, idx) => exerciseHtml(ex, idx, block)).join("");
}

function exerciseHtml(ex, idx, block) {
  const rows = setPlans(ex, S.week);
  const sets = rows.map((row, i) => {
    const cur = S.logs[logKey(S.week, S.day, ex.id, i)] || {};
    const prev = S.week > 1 ? S.logs[logKey(S.week - 1, S.day, ex.id, i)] : null;
    return `<div class="set"><span>${i + 1}</span>
      <input inputmode="decimal" aria-label="Kilos serie ${i + 1}" placeholder="${esc(prev?.kg || "kg")}" value="${esc(cur.kg || "")}" data-log="${ex.id}" data-set="${i}" data-field="kg">
      <input inputmode="decimal" aria-label="Reps serie ${i + 1}" placeholder="reps" value="${esc(cur.reps || "")}" data-log="${ex.id}" data-set="${i}" data-field="reps">
      <em>${esc(row.rpe)}</em></div>`;
  }).join("");
  const same = S.week > 1 && blockOf(S.week - 1) === block;
  return `<article class="card"><div class="exhead"><span class="num">${String(idx + 1).padStart(2, "0")}</span><div><button type="button" class="name" data-rename="${esc(ex.id)}">${esc(ex.name)}</button><p class="muted">${esc(ex.muscle)} · ${esc(ex.reps)}</p></div></div>
    <div class="cols"><span></span><span>Kg</span><span>Reps</span><span>RPE</span></div>${sets}
    <div class="tools">${same ? `<button type="button" class="ghost" data-copy="${esc(ex.id)}">Copiar kilos</button>` : ""}<button type="button" class="ghost" data-addset="${esc(ex.id)}">+ Serie</button><button type="button" class="quiet" data-hide="${esc(ex.id)}">Quitar</button></div></article>`;
}

function renderBody() {
  const m = S.month;
  const weeks = weeksOf(m);
  const measures = S.months[m]?.measures || S.months[String(m)]?.measures || {};
  $("months").innerHTML = [1, 2, 3].map((n) => `<button type="button" class="${n === m ? "on" : ""}" data-month="${n}">Mes ${n}</button>`).join("");
  $("weights").innerHTML = weeks.map((w) => `<label>Semana ${w}<input inputmode="decimal" placeholder="kg" value="${esc(S.weeklyWeight[w] || "")}" data-ww="${w}"></label>`).join("");
  $("measures").innerHTML = MEASURES.map(([id, label, unit]) => `<label>${esc(label)}<input inputmode="decimal" placeholder="${unit}" value="${esc(measures[id] || "")}" data-measure="${id}"></label>`).join("");
  $("notes").value = (S.months[m] || S.months[String(m)] || {}).notes || "";
  PHOTOS.forEach(async ([id, label]) => {
    const el = $("ph-" + id);
    if (!el) return;
    el.querySelector("b").textContent = label;
    const url = await loadPhoto(m + ":" + id);
    const img = el.querySelector("img");
    if (url) { img.src = url; img.hidden = false; } else img.hidden = true;
  });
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
    const block = blockOf(week);
    const [pl] = phaseNote(week);
    html += `<h3>Semana ${week} · ${block === "fundacion" ? "Fundación" : "Rampa"} · ${esc(pl)}</h3>`;
    for (let day = 1; day <= 5; day++) {
      const info = dayDef(block, day);
      html += `<p class="dayline">Día ${day} · ${esc(info.title)}</p><table><thead><tr><th>Ejercicio</th><th>#</th><th>Kg</th><th>Reps</th><th>RPE</th></tr></thead><tbody>`;
      exercises(block, day).forEach((ex) => {
        const prevDay = S.day;
        S.day = day;
        const rows = setPlans(ex, week);
        S.day = prevDay;
        rows.forEach((row, i) => {
          const log = S.logs[logKey(week, day, ex.id, i)] || {};
          html += `<tr><td>${i === 0 ? esc(ex.name) : ""}</td><td>${i + 1}</td><td>${esc(log.kg || "")}</td><td>${esc(log.reps || "")}</td><td>${esc(log.rpe || row.rpe)}</td></tr>`;
        });
      });
      html += `</tbody></table>`;
    }
  });
  $("sheet").innerHTML = html;
}

function onClick(e) {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.view) { S.view = t.dataset.view; render(); return; }
  if (t.dataset.week) { S.week = +t.dataset.week; save(); render(); return; }
  if (t.dataset.day) { S.day = +t.dataset.day; save(); render(); return; }
  if (t.dataset.month) { S.month = +t.dataset.month; render(); return; }
  if (t.id === "hideHint") { S.hint = false; save(); render(); return; }
  if (t.dataset.rename) {
    const block = blockOf(S.week);
    const name = prompt("Nombre como en tu guía", S.renames[block + ":" + t.dataset.rename] || t.textContent);
    if (name != null) { S.renames[block + ":" + t.dataset.rename] = name.trim(); save(); render(); }
    return;
  }
  if (t.dataset.copy) {
    const id = t.dataset.copy;
    for (let i = 0; i < 8; i++) {
      const prev = S.logs[logKey(S.week - 1, S.day, id, i)];
      if (!prev?.kg) continue;
      const k = logKey(S.week, S.day, id, i);
      const cur = S.logs[k] || {};
      if (!cur.kg) S.logs[k] = { ...cur, kg: prev.kg, reps: cur.reps || prev.reps || "" };
    }
    save(); render(); return;
  }
  if (t.dataset.addset) {
    const k = S.week + ":" + S.day + ":" + t.dataset.addset;
    S.extraSets[k] = (S.extraSets[k] || 0) + 1;
    save(); render(); return;
  }
  if (t.dataset.hide) {
    S.hidden.push(blockOf(S.week) + ":" + S.day + ":" + t.dataset.hide);
    save(); render(); return;
  }
  if (t.id === "addEx") {
    const name = prompt("Ejercicio de tu guía");
    if (!name?.trim()) return;
    const block = blockOf(S.week);
    const key = block + ":" + S.day;
    S.extras[key] = S.extras[key] || [];
    S.extras[key].push({ id: "x" + Date.now(), name: name.trim(), muscle: "Extra", role: "second", reps: "8–10" });
    save(); render(); return;
  }
  if (t.id === "print") { window.print(); return; }
  if (t.id === "nextDay") {
    if (S.day < 5) S.day += 1;
    else if (S.week < 12) { S.week += 1; S.day = 1; }
    save(); render();
  }
}

function onInput(e) {
  const el = e.target;
  if (el.dataset.log) {
    const k = logKey(S.week, S.day, el.dataset.log, el.dataset.set);
    const cur = S.logs[k] || { kg: "", reps: "" };
    cur[el.dataset.field] = el.value.replace(/[^\d.,]/g, "");
    if (!cur.kg && !cur.reps) delete S.logs[k];
    else S.logs[k] = cur;
    save();
    const pct = $("sessionHead")?.querySelector(".pct");
    if (pct) {
      const block = blockOf(S.week);
      const list = exercises(block, S.day);
      let planned = 0, done = 0;
      list.forEach((ex) => {
        const n = setPlans(ex, S.week).length;
        planned += n;
        for (let i = 0; i < n; i++) if (S.logs[logKey(S.week, S.day, ex.id, i)]?.kg) done++;
      });
      const p = planned ? Math.round((done / planned) * 100) : 0;
      pct.textContent = p + "%";
      $("sessionHead").querySelector(".bar span").style.width = p + "%";
    }
    return;
  }
  if (el.dataset.ww) { S.weeklyWeight[el.dataset.ww] = el.value.replace(/[^\d.,]/g, ""); save(); return; }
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
  if (el.id === "pdfName") { S.name = el.value; save(); $("who").textContent = S.name || "ProgressFitt"; return; }
  if (el.id === "pdfDate") { S.startDate = el.value; save(); return; }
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
    const req = indexedDB.open("cuaderno-apk", 1);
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
  const d = await db();
  const blob = await new Promise((resolve, reject) => {
    const tx = d.transaction("fotos", "readonly");
    const req = tx.objectStore("fotos").get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  d.close();
  return blob ? URL.createObjectURL(blob) : "";
}

document.addEventListener("click", onClick);
document.addEventListener("input", onInput);
render();
