/* ProgressFitt Pro — módulo de funciones Pro (se carga después de app.js).
   Usa los globales de app.js: S, save, render, isPro, requirePro, toast, esc, $, parseLogEntries... */
(function () {
  "use strict";
  const L = (es, en) => (S.lang === "en" ? en : es);
  const e1 = (kg, reps) => kg * (1 + reps / 30);
  const ordOf = (x) => x.week * 10 + x.day;
  const valid = () => parseLogEntries().filter((x) => x.kg > 0 && x.reps > 0);
  const nf = (n, d) => (Number.isFinite(n) ? n.toLocaleString(S.lang === "en" ? "en-US" : "es-ES", { maximumFractionDigits: d || 0 }) : "—");
  const num = (v) => parseFloat(String(v == null ? "" : v).replace(",", "."));
  const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const rid = () => "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const focusedIn = (el) => el && el.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  const accent = () => (getComputedStyle(document.documentElement).getPropertyValue("--acc") || "#E5202E").trim();

  /* ---------- estilos ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .pro-gate{border-style:dashed!important}
  .pro-gate ul{margin:6px 0 10px;padding-left:18px}
  .pro-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
  .pro-chips button{height:36px;padding:0 14px;border-radius:18px;font-weight:700;font-size:13px;background:rgba(127,127,127,.14);border:1px solid rgba(127,127,127,.28)}
  .pro-chips button.on{background:var(--acc);border-color:var(--acc);color:#fff}
  .pro-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.18)}
  .pro-row:last-child{border-bottom:0}
  .pro-row small{display:block;opacity:.65}
  .pro-row .acts{display:flex;gap:6px;flex-shrink:0}
  .pro-row .acts button{height:32px;padding:0 10px;border-radius:16px;font-size:12px;background:rgba(127,127,127,.14);border:1px solid rgba(127,127,127,.28)}
  .pro-bar{height:8px;border-radius:99px;background:rgba(127,127,127,.22);overflow:hidden;margin-top:4px}
  .pro-bar i{display:block;height:100%;background:var(--acc);border-radius:99px}
  .pro-delta.up{color:#2fbf71}.pro-delta.down{color:#ff6b6b}
  .pro-spark{width:120px;height:30px;flex-shrink:0}
  .pro-slider{position:relative;aspect-ratio:3/4;overflow:hidden;border-radius:18px;background:rgba(127,127,127,.18);touch-action:pan-y;user-select:none}
  .pro-slider img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .pro-slider .ln{position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 8px #000a;pointer-events:none}
  .pro-slider .lb{position:absolute;top:8px;font-size:11px;font-weight:800;background:#000a;color:#fff;padding:3px 8px;border-radius:99px;pointer-events:none}
  .pro-slider input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:ew-resize}
  #proSession textarea{width:100%}
  #timerBar .proPlus{display:none;margin-left:6px;height:32px;padding:0 10px;border-radius:16px;font-weight:800}
  #timerBar.pro .proPlus{display:inline-block}
  /* ===== Tema AMOLED ===== */
  html[data-theme=amoled],html[data-theme=amoled] body{background:#000!important}
  html[data-theme=amoled] .card,html[data-theme=amoled] .flow-card,html[data-theme=amoled] .restbox{background:#0a0a0a!important;border-color:rgba(255,255,255,.1)!important;box-shadow:none!important}
  html[data-theme=amoled] header{background:#000!important}
  html[data-theme=amoled] nav{background:#000!important}
  /* ===== Tema claro ===== */
  html[data-theme=claro]{color-scheme:light;--ink:#fff;--panel:#fff;--paper:#111;--mist:#555;--faint:#777;--line:#d9d9de;--heat:#111;--heat-ink:#fff;--text:#111;--muted:rgba(0,0,0,.62);--glass:rgba(0,0,0,.05);--stroke:rgba(0,0,0,.12);--stroke-2:rgba(0,0,0,.2);--glow:#fff}
  html[data-theme=claro],html[data-theme=claro] body{background:#f2f2f6!important;color:#111!important}
  html[data-theme=claro] header{background:rgba(242,242,246,.92)!important}
  html[data-theme=claro] header h1{background:none!important;-webkit-background-clip:initial!important;background-clip:initial!important;color:#111!important}
  html[data-theme=claro] .kicker,html[data-theme=claro] .muted,html[data-theme=claro] small{color:rgba(0,0,0,.6)!important}
  html[data-theme=claro] h1,html[data-theme=claro] h2,html[data-theme=claro] h3,html[data-theme=claro] b,html[data-theme=claro] p,html[data-theme=claro] label,html[data-theme=claro] span{color:inherit}
  html[data-theme=claro] .card,html[data-theme=claro] .flow-card,html[data-theme=claro] .restbox{background:#fff!important;border:1px solid rgba(0,0,0,.1)!important;box-shadow:0 6px 18px -12px rgba(0,0,0,.25)!important;color:#111}
  html[data-theme=claro] nav{background:rgba(255,255,255,.94)!important;border-top:1px solid rgba(0,0,0,.1)!important}
  html[data-theme=claro] nav .pill{background:rgba(0,0,0,.05)!important}
  html[data-theme=claro] nav button{color:#444!important}
  html[data-theme=claro] nav button.on{color:#fff!important;background:var(--acc)!important}
  html[data-theme=claro] input,html[data-theme=claro] textarea,html[data-theme=claro] select{background:#f6f6f8!important;color:#111!important;border:1px solid rgba(0,0,0,.18)!important}
  html[data-theme=claro] input::placeholder,html[data-theme=claro] textarea::placeholder{color:rgba(0,0,0,.4)}
  html[data-theme=claro] button.ghost,html[data-theme=claro] button.quiet,html[data-theme=claro] .row button,html[data-theme=claro] .days button,html[data-theme=claro] #months button,html[data-theme=claro] .dash{background:rgba(0,0,0,.05)!important;color:#111!important;border:1px solid rgba(0,0,0,.14)!important}
  html[data-theme=claro] .row button.on,html[data-theme=claro] .days button.on,html[data-theme=claro] #months button.on{background:var(--acc)!important;color:#fff!important;border-color:var(--acc)!important}
  html[data-theme=claro] button.primary{background:#111!important;color:#fff!important}
  html[data-theme=claro] button.heat{background:var(--acc)!important;color:#fff!important}
  html[data-theme=claro] .set,html[data-theme=claro] .mini-row,html[data-theme=claro] .stat-tile,html[data-theme=claro] .cal-day,html[data-theme=claro] .insight-row{background:rgba(0,0,0,.04)!important;border-color:rgba(0,0,0,.1)!important;color:#111}
  html[data-theme=claro] .cal-day.done{background:var(--acc)!important;color:#fff!important}
  html[data-theme=claro] .modal .box{background:rgba(255,255,255,.97)!important;color:#111}
  html[data-theme=claro] .name{color:#111!important}
  html[data-theme=claro] .pro-chips button,html[data-theme=claro] .pro-row .acts button{color:#111}
  html[data-theme=claro] .pro-chips button.on{color:#fff}
  html[data-theme=claro] svg text{fill:#444}
  html[data-theme=claro] #weightChart path{stroke:#111}
  html[data-theme=claro] #weightChart circle{fill:#111}
  `;
  document.head.appendChild(css);

  /* ---------- contenedores ---------- */
  const mk = (id) => { const d = document.createElement("div"); d.id = id; return d; };
  const pSession = mk("proSession"), pBody = mk("proBody"), pPerf = mk("proPerf"), pMas = mk("proMas");
  $("list").after(pSession);
  $("notes").parentElement.before(pBody);
  $("rendimiento").appendChild(pPerf);
  $("proCard").before(pMas);
  const tb = $("timerBar");
  if (tb) { const b = document.createElement("button"); b.type = "button"; b.className = "proPlus ghost"; b.dataset.pro = "timerPlus"; b.textContent = "+30s"; tb.appendChild(b); }

  const gate = (title, items) => `<section class="card pro-gate"><h3>🔒 ${esc(title)}</h3><ul class="muted">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul><button type="button" class="heat" data-pro="upsell" style="width:100%">${L("Desbloquear Pro", "Unlock Pro")}</button></section>`;
  const deltaHtml = (a, b) => {
    if (!(b > 0)) return "";
    const p = ((a - b) / b) * 100;
    return `<span class="pro-delta ${p >= 0 ? "up" : "down"}">${p >= 0 ? "▲" : "▼"} ${nf(Math.abs(p), 0)}%</span>`;
  };

  /* ---------- rutinas múltiples ---------- */
  function ensureRoutines() {
    if (!Array.isArray(S.routine)) return;
    if (!Array.isArray(S.routines) || !S.routines.length) S.routines = [{ id: "r1", name: L("Mi rutina", "My routine"), routine: S.routine }];
    if (!S.routines.some((r) => r.id === S.activeRoutine)) S.activeRoutine = S.routines[0].id;
    const a = S.routines.find((r) => r.id === S.activeRoutine);
    if (a) a.routine = S.routine;
  }
  function activate(id) {
    ensureRoutines();
    const r = S.routines.find((x) => x.id === id);
    if (!r) return;
    S.activeRoutine = id; S.routine = r.routine; S.day = 1; S.historyExercise = "";
    save(); render(); toast(L("Rutina activa: ", "Active routine: ") + r.name);
  }

  /* ---------- plantillas ---------- */
  const X = (name, reps, sets, muscle, rest) => ({ id: slug(name), name, reps, sets: sets || 3, muscle: muscle || "", restSecs: rest || 90, alternatives: [] });
  const rest = (i) => ({ title: DAY_NAMES[i], focus: "", rest: true, exercises: [] });
  const day = (i, focus, list) => ({ title: DAY_NAMES[i], focus, rest: false, exercises: list });
  const PUSH = () => [X("Press banca", "6–8", 4, "Pecho", 120), X("Press inclinado con mancuernas", "8–10", 3, "Pecho"), X("Press militar", "8–10", 3, "Hombros"), X("Elevaciones laterales", "12–15", 3, "Hombros", 60), X("Extensión de tríceps en polea", "10–12", 3, "Tríceps", 60), X("Press francés", "10–12", 3, "Tríceps", 60)];
  const PULL = () => [X("Jalón al pecho", "8–10", 4, "Espalda", 120), X("Remo con barra", "8–10", 3, "Espalda"), X("Remo en polea", "10–12", 3, "Espalda"), X("Face pull", "12–15", 3, "Hombros", 60), X("Curl con barra", "8–12", 3, "Bíceps", 60), X("Curl martillo", "10–12", 3, "Bíceps", 60)];
  const LEGS = () => [X("Sentadilla", "6–8", 4, "Cuádriceps", 150), X("Peso muerto rumano", "8–10", 3, "Isquios", 120), X("Prensa", "10–12", 3, "Cuádriceps"), X("Curl femoral", "10–12", 3, "Isquios", 75), X("Hip thrust", "8–12", 3, "Glúteos"), X("Elevación de gemelos", "12–15", 4, "Gemelos", 60)];
  const UPPER_A = () => [X("Press banca", "6–8", 4, "Pecho", 120), X("Remo con barra", "6–8", 4, "Espalda", 120), X("Press militar", "8–10", 3, "Hombros"), X("Jalón al pecho", "8–10", 3, "Espalda"), X("Curl con barra", "10–12", 3, "Bíceps", 60), X("Extensión de tríceps en polea", "10–12", 3, "Tríceps", 60)];
  const UPPER_B = () => [X("Press inclinado con mancuernas", "8–10", 4, "Pecho"), X("Remo en polea", "8–10", 4, "Espalda"), X("Elevaciones laterales", "12–15", 3, "Hombros", 60), X("Face pull", "12–15", 3, "Hombros", 60), X("Curl martillo", "10–12", 3, "Bíceps", 60), X("Press francés", "10–12", 3, "Tríceps", 60)];
  const LOWER_A = () => [X("Sentadilla", "6–8", 4, "Cuádriceps", 150), X("Peso muerto rumano", "8–10", 3, "Isquios", 120), X("Prensa", "10–12", 3, "Cuádriceps"), X("Curl femoral", "10–12", 3, "Isquios", 75), X("Elevación de gemelos", "12–15", 4, "Gemelos", 60)];
  const LOWER_B = () => [X("Hip thrust", "8–12", 4, "Glúteos"), X("Zancadas", "10–12", 3, "Cuádriceps"), X("Peso muerto rumano", "8–10", 3, "Isquios", 120), X("Extensión de cuádriceps", "12–15", 3, "Cuádriceps", 60), X("Abducción en máquina", "12–15", 3, "Glúteos", 60)];
  const FULL_A = () => [X("Sentadilla", "6–8", 3, "Cuádriceps", 150), X("Press banca", "6–8", 3, "Pecho", 120), X("Remo con barra", "8–10", 3, "Espalda"), X("Press militar", "8–10", 2, "Hombros"), X("Curl femoral", "10–12", 2, "Isquios", 75), X("Crunch en polea", "12–15", 2, "Abdomen", 60)];
  const FULL_B = () => [X("Peso muerto rumano", "6–8", 3, "Isquios", 150), X("Press inclinado con mancuernas", "8–10", 3, "Pecho"), X("Jalón al pecho", "8–10", 3, "Espalda"), X("Prensa", "10–12", 3, "Cuádriceps"), X("Elevaciones laterales", "12–15", 2, "Hombros", 60), X("Extensión de tríceps en polea", "10–12", 2, "Tríceps", 60)];
  const TEMPLATES = [
    { id: "ppl", name: "Push / Pull / Legs", sub: L("6 días · ×2 por semana", "6 days · 2×/week"), build: () => [day(0, "Push", PUSH()), day(1, "Pull", PULL()), day(2, "Legs", LEGS()), day(3, "Push", PUSH()), day(4, "Pull", PULL()), day(5, "Legs", LEGS()), rest(6)] },
    { id: "ul", name: "Upper / Lower", sub: L("4 días", "4 days"), build: () => [day(0, "Upper A", UPPER_A()), day(1, "Lower A", LOWER_A()), rest(2), day(3, "Upper B", UPPER_B()), day(4, "Lower B", LOWER_B()), rest(5), rest(6)] },
    { id: "fb", name: "Full body", sub: L("3 días", "3 days"), build: () => [day(0, "Full body A", FULL_A()), rest(1), day(2, "Full body B", FULL_B()), rest(3), day(4, "Full body A", FULL_A()), rest(5), rest(6)] },
    { id: "gl", name: L("Glúteo y pierna", "Glutes & legs"), sub: L("5 días · énfasis glúteo", "5 days · glute focus"), build: () => [
      day(0, L("Glúteo", "Glutes"), [X("Hip thrust", "8–12", 4, "Glúteos", 120), X("Sentadilla búlgara", "8–10", 3, "Cuádriceps", 120), X("Peso muerto rumano", "8–10", 3, "Isquios", 120), X("Abducción en máquina", "12–15", 3, "Glúteos", 60), X("Patada de glúteo en polea", "12–15", 3, "Glúteos", 60)]),
      day(1, L("Torso", "Upper"), [X("Jalón al pecho", "8–10", 3, "Espalda"), X("Press inclinado con mancuernas", "8–10", 3, "Pecho"), X("Remo en polea", "10–12", 3, "Espalda"), X("Elevaciones laterales", "12–15", 3, "Hombros", 60), X("Extensión de tríceps en polea", "10–12", 2, "Tríceps", 60)]),
      rest(2),
      day(3, L("Pierna · cuádriceps", "Legs · quads"), [X("Sentadilla", "6–8", 4, "Cuádriceps", 150), X("Prensa", "10–12", 3, "Cuádriceps"), X("Extensión de cuádriceps", "12–15", 3, "Cuádriceps", 60), X("Zancadas", "10–12", 3, "Cuádriceps"), X("Elevación de gemelos", "12–15", 4, "Gemelos", 60)]),
      day(4, L("Glúteo e isquios", "Glutes & hams"), [X("Hip thrust", "6–10", 4, "Glúteos", 120), X("Peso muerto rumano", "8–10", 3, "Isquios", 120), X("Curl femoral", "10–12", 3, "Isquios", 75), X("Abducción en máquina", "12–15", 3, "Glúteos", 60), X("Puente de glúteo", "12–15", 2, "Glúteos", 60)]),
      day(5, L("Torso + core", "Upper + core"), [X("Remo con barra", "8–10", 3, "Espalda"), X("Press militar", "8–10", 3, "Hombros"), X("Curl con barra", "10–12", 3, "Bíceps", 60), X("Crunch en polea", "12–15", 3, "Abdomen", 60)]),
      rest(6)] },
  ];

  /* ---------- tema e iconos ---------- */
  const ICONS = { fuego: "🔥", rayo: "⚡", musculo: "💪", trofeo: "🏆" };
  window.proFlame = () => (isPro() ? ICONS[S.iconPack] || "🔥" : "🔥");
  function applyTheme() {
    const th = isPro() && S.theme && S.theme !== "oscuro" ? S.theme : "oscuro";
    document.documentElement.dataset.theme = th;
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = th === "claro" ? "#f2f2f6" : "#000000";
  }

  /* ---------- notas y etiquetas por entrenamiento ---------- */
  const TAGS = [["sleepok", "😴 Buen sueño", "😴 Slept well"], ["sleepbad", "🥱 Poco sueño", "🥱 Little sleep"], ["energyhi", "⚡ Energía alta", "⚡ High energy"], ["energylo", "🪫 Energía baja", "🪫 Low energy"], ["stress", "😰 Estrés", "😰 Stress"], ["pain", "🩹 Molestia / lesión", "🩹 Pain / injury"], ["pr", "🏅 Récord", "🏅 PR"], ["short", "⏱ Sin tiempo", "⏱ Short on time"]];
  const sKey = () => (S.week || 1) + ":" + (S.day || 1);
  function fillSession() {
    const show = S.view === "hoy" && isPro() && S.routine && S.routine[S.day - 1] && !S.routine[S.day - 1].rest && isSessionOpen();
    pSession.hidden = !show;
    if (!show || focusedIn(pSession)) return;
    const n = (S.sessionNotes || {})[sKey()] || { tags: [], note: "" };
    pSession.innerHTML = `<section class="card"><h3>${L("Notas del entreno", "Workout notes")}</h3><div class="pro-chips">${TAGS.map(([k, es, en]) => `<button type="button" data-pro="tag" data-k="${k}" class="${(n.tags || []).includes(k) ? "on" : ""}">${L(es, en)}</button>`).join("")}</div><textarea id="proNote" rows="2" placeholder="${L("Cómo fue la sesión, sensaciones, ajustes…", "How it went, feel, adjustments…")}">${esc(n.note || "")}</textarea></section>`;
  }

  /* ---------- gráficas e insights (Análisis) ---------- */
  function spark(vals) {
    const W = 120, H = 30, mn = Math.min(...vals), mx = Math.max(...vals), sp = mx - mn || 1;
    const pts = vals.map((v, i) => `${(vals.length === 1 ? W / 2 : (i * (W - 6)) / (vals.length - 1)) + 3},${H - 4 - ((v - mn) / sp) * (H - 8)}`).join(" ");
    return `<svg class="pro-spark" viewBox="0 0 ${W} ${H}"><polyline points="${pts}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  function sessionsByExercise(logs) {
    const by = new Map();
    logs.forEach((x) => {
      if (!by.has(x.id)) by.set(x.id, { name: x.name, sessions: new Map() });
      const e = by.get(x.id), k = x.week + ":" + x.day;
      const cur = e.sessions.get(k) || { week: x.week, day: x.day, best: 0, kg: 0 };
      cur.best = Math.max(cur.best, e1(x.kg, x.reps)); cur.kg = Math.max(cur.kg, x.kg);
      e.sessions.set(k, cur);
    });
    by.forEach((e) => (e.list = [...e.sessions.values()].sort((a, b) => ordOf(a) - ordOf(b))));
    return by;
  }
  function volByMuscle(logs, w) {
    const m = {};
    logs.filter((x) => x.week === w).forEach((x) => { const k = x.muscle || "Otros"; m[k] = (m[k] || 0) + x.kg * x.reps; });
    return m;
  }
  function insightsPro(logs, by) {
    const out = [];
    by.forEach((e) => {
      if (e.list.length < 4) return;
      const last3 = e.list.slice(-3), before = e.list.slice(0, -3);
      const bestBefore = Math.max(...before.map((s) => s.best)), bestLast = Math.max(...last3.map((s) => s.best));
      if (bestLast <= bestBefore * 1.005) out.push({ i: "⏸", m: L(`${e.name}: 3 sesiones sin mejorar. Prueba otro rango de reps, +1 serie, más descanso o una semana de descarga.`, `${e.name}: 3 sessions without progress. Try a different rep range, +1 set, more rest or a deload week.`) });
    });
    const weeks = [...new Set(logs.map((x) => x.week))].sort((a, b) => a - b);
    let run = 0;
    for (let i = weeks.length - 1; i >= 0; i--) { if (i === weeks.length - 1 || weeks[i] === weeks[i + 1] - 1) run++; else break; }
    if (run >= 5) out.push({ i: "🧘", m: L(`Llevas ${run} semanas seguidas entrenando. Considera una semana de descarga (≈ 40% menos volumen) para recuperar.`, `${run} weeks in a row. Consider a deload week (≈ 40% less volume) to recover.`) });
    const rec = Object.entries(S.recovery || {}).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 3).map(([, v]) => num(v.energy)).filter(Number.isFinite);
    if (rec.length === 3 && rec.reduce((a, b) => a + b, 0) / 3 <= 2) out.push({ i: "🪫", m: L("Tu energía lleva varios días baja. Prioriza sueño y comida; una sesión más ligera puede ayudarte.", "Your energy has been low for several days. Prioritise sleep and food; a lighter session may help.") });
    return out.slice(0, 6);
  }
  function monthStats(logs) {
    const m = {};
    logs.forEach((x) => { const k = monthOf(x.week); const o = (m[k] = m[k] || { vol: 0, sets: 0, sess: 0 }); o.vol += x.kg * x.reps; o.sets++; });
    Object.keys(S.done || {}).filter((k) => S.done[k]).forEach((k) => { const w = +k.split(":")[0]; if (w) { const o = (m[monthOf(w)] = m[monthOf(w)] || { vol: 0, sets: 0, sess: 0 }); o.sess++; } });
    return m;
  }
  function fillPerf() {
    if (S.view !== "rendimiento") { return; }
    if (!isPro()) { pPerf.innerHTML = gate(L("Análisis avanzado Pro", "Pro advanced analytics"), [L("Récords con medallas y 1RM estimado", "PRs with medals & estimated 1RM"), L("Volumen por músculo y comparativa mensual", "Volume per muscle & monthly comparison"), L("Detección de estancamiento y semanas de descarga", "Plateau detection & deload hints"), L("Consistencia semanal y bitácora de notas", "Weekly consistency & notes log")]); return; }
    const logs = valid(), by = sessionsByExercise(logs);
    let h = `<p class="kicker section-kicker">Pro</p>`;
    // récords
    const prs = [];
    by.forEach((e, id) => {
      let best = null;
      logs.filter((x) => x.id === id).forEach((x) => { const v = e1(x.kg, x.reps); if (!best || v > best.v) best = { v, x }; });
      const maxKg = Math.max(...logs.filter((x) => x.id === id).map((x) => x.kg));
      const maxVol = Math.max(...logs.filter((x) => x.id === id).map((x) => x.kg * x.reps));
      if (best) prs.push({ name: e.name, v: best.v, x: best.x, maxKg, maxVol });
    });
    prs.sort((a, b) => ordOf(b.x) - ordOf(a.x));
    h += `<section class="card"><h3>🏅 ${L("Récords Pro", "Pro records")}</h3><p class="muted">${L("1RM estimado (Epley), mejor peso y mejor serie. 🏅 = récord reciente.", "Estimated 1RM (Epley), best weight and best set. 🏅 = recent record.")}</p>${prs.slice(0, 8).map((p) => `<div class="pro-row"><span>${p.x.week >= S.week - 1 ? "🏅 " : ""}${esc(p.name)}<small>1RM ≈ ${nf(p.v, 1)} kg · ${L("máx", "max")} ${nf(p.maxKg, 1)} kg · ${L("serie", "set")} ${nf(p.maxVol)} kg·rep · S${p.x.week}</small></span></div>`).join("") || `<p class="muted">${L("Registra series para ver tus récords.", "Log sets to see your records.")}</p>`}</section>`;
    // volumen por músculo
    const cur = volByMuscle(logs, S.week), prev = volByMuscle(logs, S.week - 1);
    const muscles = Object.keys(cur).sort((a, b) => cur[b] - cur[a]), mx = Math.max(1, ...muscles.map((k) => cur[k]));
    h += `<section class="card"><h3>${L("Volumen por músculo", "Volume per muscle")}</h3><p class="muted">${L("Semana", "Week")} ${S.week} ${L("vs anterior (kg × reps)", "vs previous (kg × reps)")}</p>${muscles.map((k) => `<div style="margin:8px 0"><div class="pro-row" style="border:0;padding:0"><span>${esc(k)}</span><span>${nf(cur[k])} ${deltaHtml(cur[k], prev[k])}</span></div><div class="pro-bar"><i style="width:${(cur[k] / mx) * 100}%"></i></div></div>`).join("") || `<p class="muted">${L("Aún no hay series esta semana.", "No sets this week yet.")}</p>`}</section>`;
    // mes a mes
    const ms = monthStats(logs), mkeys = Object.keys(ms).map(Number).sort((a, b) => a - b).slice(-4);
    h += `<section class="card"><h3>${L("Comparativa mes a mes", "Month by month")}</h3>${mkeys.map((k, i) => { const o = ms[k], p = ms[mkeys[i - 1]]; return `<div class="pro-row"><span>${L("Mes", "Month")} ${k}<small>${o.sess} ${L("sesiones", "sessions")} · ${o.sets} ${L("series", "sets")}</small></span><b>${nf(o.vol)} ${p ? deltaHtml(o.vol, p.vol) : ""}</b></div>`; }).join("") || `<p class="muted">${L("Sin datos todavía.", "No data yet.")}</p>`}</section>`;
    // tendencia 1RM
    const tr = [...by.values()].filter((e) => e.list.length >= 2).sort((a, b) => b.list.length - a.list.length).slice(0, 5);
    h += `<section class="card"><h3>${L("Tendencia de 1RM", "1RM trend")}</h3>${tr.map((e) => { const v = e.list.map((s) => s.best); return `<div class="pro-row"><span>${esc(e.name)}<small>${nf(v[0], 1)} → ${nf(v[v.length - 1], 1)} kg ${deltaHtml(v[v.length - 1], v[0])}</small></span>${spark(v)}</div>`; }).join("") || `<p class="muted">${L("Necesitas 2+ sesiones del mismo ejercicio.", "Needs 2+ sessions of the same exercise.")}</p>`}</section>`;
    // insights
    const ins = insightsPro(logs, by);
    h += `<section class="card"><h3>${L("Insights extra", "Extra insights")}</h3>${ins.map((x) => `<div class="insight-row"><span class="insight-mark">${x.i}</span><span>${esc(x.m)}</span></div>`).join("") || `<p class="muted">${L("Todo en orden: sin estancamientos ni señales de fatiga.", "All good: no plateaus or fatigue signs.")}</p>`}</section>`;
    // consistencia
    const planned = (S.routine || []).filter((d) => !d.rest).length || 1;
    const wks = Array.from({ length: Math.min(6, S.week) }, (_, i) => S.week - Math.min(6, S.week) + 1 + i);
    h += `<section class="card"><h3>${L("Consistencia semanal", "Weekly consistency")}</h3>${wks.map((w) => { const d = Object.keys(S.done || {}).filter((k) => S.done[k] && +k.split(":")[0] === w).length, p = Math.min(100, Math.round((d / planned) * 100)); return `<div style="margin:8px 0"><div class="pro-row" style="border:0;padding:0"><span>${L("Semana", "Week")} ${w}</span><b>${d}/${planned} · ${p}%</b></div><div class="pro-bar"><i style="width:${p}%"></i></div></div>`; }).join("")}</section>`;
    // bitácora
    const notes = Object.entries(S.sessionNotes || {}).filter(([, v]) => v && ((v.tags || []).length || v.note)).sort((a, b) => { const [aw, ad] = a[0].split(":").map(Number), [bw, bd] = b[0].split(":").map(Number); return bw * 10 + bd - (aw * 10 + ad); }).slice(0, 6);
    h += `<section class="card"><h3>${L("Bitácora de notas", "Notes log")}</h3>${notes.map(([k, v]) => { const [w, d] = k.split(":"); return `<div class="pro-row"><span>${L("Semana", "Week")} ${w} · ${L("día", "day")} ${d}<small>${(v.tags || []).map((t) => (TAGS.find((x) => x[0] === t) || [, t, t])[L(1, 2) === 1 ? 1 : 2]).join(" · ")}${v.note ? "<br>" + esc(v.note) : ""}</small></span></div>`; }).join("") || `<p class="muted">${L("Tus notas de entreno aparecerán aquí.", "Your workout notes will show up here.")}</p>`}</section>`;
    pPerf.innerHTML = h;
  }

  /* ---------- objetivos y comparador (Cuerpo) ---------- */
  function goalSeries(kind) {
    if (kind === "peso") return Object.keys(S.weeklyWeight || {}).map(Number).sort((a, b) => a - b).map((w) => ({ t: w * 7, v: num(S.weeklyWeight[w]) })).filter((p) => p.v > 0);
    return Object.keys(S.months || {}).map(Number).sort((a, b) => a - b).map((m) => ({ t: m * 30, v: num(((S.months[m] || {}).measures || {})[kind]) })).filter((p) => p.v > 0);
  }
  function goalHtml() {
    const g = S.goal;
    const opts = [["peso", L("Peso corporal (kg)", "Body weight (kg)")], ...MEASURES.map((m) => [m[0], m[1] + " (" + m[2] + ")"])];
    let info = `<p class="muted">${L("Define una meta y verás tu progreso y una fecha estimada.", "Set a goal to see progress and an estimated date.")}</p>`;
    if (g) {
      const ser = goalSeries(g.kind), cur = ser.length ? ser[ser.length - 1].v : NaN, name = (opts.find((o) => o[0] === g.kind) || [, g.kind])[1];
      const total = Math.abs(g.target - g.start) || 1, done = Number.isFinite(cur) ? Math.max(0, Math.min(1, (Math.abs(g.start - cur) / total) * (Math.sign(g.target - g.start) === Math.sign(cur - g.start) ? 1 : 0))) : 0;
      let proj = L("Registra más datos para estimar la fecha.", "Log more data to estimate the date.");
      const pts = ser.slice(-6);
      if (pts.length >= 2 && Number.isFinite(cur)) {
        const n = pts.length, mt = pts.reduce((a, p) => a + p.t, 0) / n, mv = pts.reduce((a, p) => a + p.v, 0) / n;
        const den = pts.reduce((a, p) => a + (p.t - mt) ** 2, 0) || 1, slope = pts.reduce((a, p) => a + (p.t - mt) * (p.v - mv), 0) / den;
        const need = g.target - cur;
        if (Math.abs(need) < 0.05) proj = L("🎉 ¡Meta alcanzada!", "🎉 Goal reached!");
        else if (slope !== 0 && Math.sign(slope) === Math.sign(need)) {
          const d = new Date(Date.now() + (need / slope) * 864e5);
          proj = L("Al ritmo actual llegarías hacia ", "At this pace you'd reach it around ") + d.toLocaleDateString(S.lang === "en" ? "en-US" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
        } else proj = L("La tendencia actual no va hacia la meta todavía.", "The current trend is not heading to the goal yet.");
      }
      info = `<div class="pro-row" style="border:0"><span>${esc(name)}<small>${L("Inicio", "Start")} ${nf(g.start, 1)} → ${L("meta", "goal")} ${nf(g.target, 1)} · ${L("ahora", "now")} ${nf(cur, 1)}</small></span><b>${Math.round(done * 100)}%</b></div><div class="pro-bar"><i style="width:${done * 100}%"></i></div><p class="muted" style="margin-top:8px">${proj}</p>`;
    }
    return `<section class="card"><h3>🎯 ${L("Objetivo", "Goal")}</h3>${info}<label>${L("Tipo", "Type")}<select id="proGoalKind">${opts.map((o) => `<option value="${o[0]}" ${g && g.kind === o[0] ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label><label>${L("Meta", "Target")}<input id="proGoalTarget" inputmode="decimal" value="${g ? esc(g.target) : ""}" placeholder="75"></label><p></p><button type="button" class="heat" data-pro="goalSave" style="width:100%">${L("Guardar objetivo", "Save goal")}</button>${g ? `<p></p><button type="button" class="ghost" data-pro="goalDel" style="width:100%">${L("Quitar objetivo", "Remove goal")}</button>` : ""}</section>`;
  }
  async function fillSlider() {
    const box = $("proSlider");
    if (!box) return;
    const pose = ($("comparePose") || {}).value || "frente";
    const a = await loadPhoto("1:" + pose), b = await loadPhoto(S.month + ":" + pose);
    if (!$("proSlider")) return;
    if (!a || !b) { box.innerHTML = `<p class="muted" style="padding:16px">${L("Sube la foto del Mes 1 y la del mes actual (misma pose) para comparar.", "Add the Month 1 photo and the current month photo (same pose) to compare.")}</p>`; box.className = ""; return; }
    box.className = "pro-slider";
    box.innerHTML = `<img src="${a}" alt=""><img src="${b}" alt="" style="clip-path:inset(0 0 0 50%)"><div class="ln" style="left:calc(50% - 1px)"></div><span class="lb" style="left:8px">${L("Mes 1", "Month 1")}</span><span class="lb" style="right:8px">${L("Mes", "Month")} ${S.month}</span><input type="range" min="0" max="100" value="50" aria-label="slider">`;
    box.querySelector("input").addEventListener("input", (e) => {
      const v = e.target.value;
      box.querySelectorAll("img")[1].style.clipPath = `inset(0 0 0 ${v}%)`;
      box.querySelector(".ln").style.left = `calc(${v}% - 1px)`;
    });
  }
  function fillBody() {
    if (S.view !== "cuerpo") return;
    if (!isPro()) { pBody.innerHTML = gate(L("Cuerpo Pro", "Body Pro"), [L("Objetivos con barra de progreso y fecha estimada", "Goals with progress bar & estimated date"), L("Comparador de fotos con slider antes/después", "Before/after photo slider")]); return; }
    if (focusedIn(pBody)) return;
    pBody.innerHTML = goalHtml() + `<section class="card"><h3>${L("Antes / después", "Before / after")}</h3><p class="muted">${L("Desliza para comparar el Mes 1 con el mes seleccionado. Usa la pose elegida en “Comparar fotos”.", "Slide to compare Month 1 with the selected month. Uses the pose chosen in “Compare photos”.")}</p><div id="proSlider"></div></section>`;
    fillSlider();
  }

  /* ---------- backup automático ---------- */
  const FS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
  async function fsWrite(path, data, base64) {
    const fs = FS();
    if (!fs) return null;
    for (const directory of ["DOCUMENTS", "DATA"]) {
      try { const o = { path, data, directory, recursive: true }; if (!base64) o.encoding = "utf8"; const r = await fs.writeFile(o); return { directory, uri: r && r.uri }; } catch (e) { /* intenta siguiente */ }
    }
    return null;
  }
  async function fsPrune(dir, keep) {
    const fs = FS();
    try {
      for (const directory of ["DOCUMENTS", "DATA"]) {
        const r = await fs.readdir({ path: dir, directory }).catch(() => null);
        if (!r) continue;
        const files = (r.files || []).map((f) => f.name || f).filter((n) => /^auto-.*\.json$/.test(n)).sort();
        for (const n of files.slice(0, Math.max(0, files.length - keep))) await fs.deleteFile({ path: dir + "/" + n, directory }).catch(() => {});
      }
    } catch (e) { /* noop */ }
  }
  async function doBackup(manual) {
    try {
      const raw = localStorage.getItem(KEY) || "{}";
      const snaps = [];
      for (let i = 1; i <= 3; i++) { try { snaps.push(JSON.parse(localStorage.getItem(KEY + ".auto" + i) || "null")); } catch (e) { snaps.push(null); } }
      const snap = { at: new Date().toISOString(), state: JSON.parse(raw) };
      const next = [snap, ...snaps.filter(Boolean)].slice(0, 3);
      for (let i = 0; i < 3; i++) { if (next[i]) localStorage.setItem(KEY + ".auto" + (i + 1), JSON.stringify(next[i])); else localStorage.removeItem(KEY + ".auto" + (i + 1)); }
      S.lastAutoBackup = dayStr(); save();
      const wrote = await fsWrite("ProgressFitt/auto-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({ app: "ProgressFitt", exportedAt: snap.at, state: snap.state }), false);
      if (wrote) fsPrune("ProgressFitt", 5);
      if (manual) toast(wrote ? L("Copia guardada en el teléfono (carpeta ProgressFitt)", "Backup saved on the phone (ProgressFitt folder)") : L("Copia interna guardada", "Internal backup saved"));
    } catch (e) { if (manual) toast(L("No se pudo hacer la copia", "Backup failed")); }
  }
  let backupChecked = false;
  function autoBackup() {
    if (backupChecked || !isPro() || S.autoBackup === false) return;
    backupChecked = true;
    const days = S.autoBackupDays || 7;
    if (!S.lastAutoBackup || daysBetween(S.lastAutoBackup, dayStr()) >= days) setTimeout(() => doBackup(false), 1500);
  }
  function snapshots() {
    const out = [];
    for (let i = 1; i <= 3; i++) { try { const s = JSON.parse(localStorage.getItem(KEY + ".auto" + i) || "null"); if (s) out.push({ i, at: s.at }); } catch (e) { /* noop */ } }
    return out;
  }

  /* ---------- exportar CSV / PDF ---------- */
  function blobToB64(blob) { return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); }); }
  async function shareBlob(name, mime, blob) {
    const file = new File([blob], name, { type: mime });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    if (FS()) {
      const w = await fsWrite("ProgressFitt/" + name, await blobToB64(blob), true);
      if (w) { toast(L("Guardado en Documentos/ProgressFitt", "Saved in Documents/ProgressFitt")); return; }
    }
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(L("Archivo descargado", "File downloaded"));
  }
  function exportCsv() {
    const q = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const rows = [["semana", "dia", "ejercicio", "musculo", "serie", "kg", "reps", "rpe", "1rm_estimado"]];
    parseLogEntries().filter((x) => x.kg > 0 || x.reps > 0).sort((a, b) => ordOf(a) - ordOf(b) || a.set - b.set).forEach((x) => rows.push([x.week, x.day, x.name, x.muscle, x.set + 1, x.kg || "", x.reps || "", Number.isFinite(x.rpe) ? x.rpe : "", x.kg > 0 && x.reps > 0 ? e1(x.kg, x.reps).toFixed(1) : ""]));
    const csv = "\ufeff" + rows.map((r) => r.map(q).join(",")).join("\r\n");
    shareBlob("progressfitt-historial-" + dayStr() + ".csv", "text/csv", new Blob([csv], { type: "text/csv" }));
  }
  const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  function wrap(ctx, text, x, y, maxW, lh) {
    const words = String(text).split(/\s+/); let line = "";
    words.forEach((w) => { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = w; } else line = t; });
    if (line) { ctx.fillText(line, x, y); y += lh; }
    return y;
  }
  async function buildReportPages(m) {
    const W = 1240, H = 1754, acc = accent(), logs = valid();
    const mk2 = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); return [c, x]; };
    const [c1, x] = mk2();
    x.fillStyle = acc; x.fillRect(0, 0, W, 170);
    x.fillStyle = "#fff"; x.font = "800 64px system-ui,sans-serif"; x.fillText("ProgressFitt", 60, 90);
    x.font = "500 32px system-ui,sans-serif"; x.fillText(L("Informe mensual · Mes ", "Monthly report · Month ") + m, 60, 138);
    x.fillStyle = "#111"; x.font = "700 44px system-ui,sans-serif"; x.fillText(S.name || L("Atleta", "Athlete"), 60, 245);
    x.fillStyle = "#666"; x.font = "400 28px system-ui,sans-serif";
    x.fillText((S.startDate ? L("Inicio: ", "Start: ") + S.startDate + "  ·  " : "") + L("Generado: ", "Generated: ") + dayStr(), 60, 288);
    const ms = monthStats(logs), cur = ms[m] || { vol: 0, sets: 0, sess: 0 }, prv = ms[m - 1];
    const by = sessionsByExercise(logs);
    let prCount = 0; const prList = [];
    by.forEach((e) => {
      const inM = e.list.filter((s) => monthOf(s.week) === m), bef = e.list.filter((s) => monthOf(s.week) < m);
      if (!inM.length || !bef.length) return;
      const a = Math.max(...inM.map((s) => s.best)), b = Math.max(...bef.map((s) => s.best));
      if (a > b * 1.001) { prCount++; prList.push({ name: e.name, a, b }); }
    });
    const tiles = [[cur.sess, L("Sesiones", "Sessions")], [cur.sets, L("Series", "Sets")], [nf(cur.vol), L("Volumen kg·rep", "Volume kg·rep")], [prCount, L("Récords", "Records")]];
    tiles.forEach((t, i) => {
      const tx = 60 + i * 285; x.fillStyle = "#f2f2f5"; x.beginPath(); x.roundRect ? x.roundRect(tx, 330, 265, 130, 20) : x.rect(tx, 330, 265, 130); x.fill();
      x.fillStyle = acc; x.font = "800 46px system-ui,sans-serif"; x.fillText(String(t[0]), tx + 22, 400);
      x.fillStyle = "#555"; x.font = "400 24px system-ui,sans-serif"; x.fillText(t[1], tx + 22, 440);
    });
    if (prv && prv.vol > 0) { const p = ((cur.vol - prv.vol) / prv.vol) * 100; x.fillStyle = p >= 0 ? "#1f9d57" : "#d64545"; x.font = "600 26px system-ui,sans-serif"; x.fillText(L("Volumen vs mes anterior: ", "Volume vs previous month: ") + (p >= 0 ? "+" : "") + p.toFixed(0) + "%", 60, 500); }
    // peso
    x.fillStyle = "#111"; x.font = "800 34px system-ui,sans-serif"; x.fillText(L("Peso semanal", "Weekly weight"), 60, 570);
    const wk = weeksOf(m).map((w) => ({ w, v: num(S.weeklyWeight[w]) })).filter((p) => p.v > 0);
    const bx = 60, by0 = 600, bw = 1120, bh = 260;
    x.strokeStyle = "#ddd"; x.lineWidth = 2; x.strokeRect(bx, by0, bw, bh);
    if (wk.length >= 1) {
      const mn = Math.min(...wk.map((p) => p.v)) - 1, mx = Math.max(...wk.map((p) => p.v)) + 1, wks = weeksOf(m);
      const px = (w) => bx + 60 + ((w - wks[0]) / 3) * (bw - 120), py = (v) => by0 + bh - 40 - ((v - mn) / (mx - mn || 1)) * (bh - 80);
      x.strokeStyle = acc; x.lineWidth = 5; x.beginPath(); wk.forEach((p, i) => (i ? x.lineTo(px(p.w), py(p.v)) : x.moveTo(px(p.w), py(p.v)))); x.stroke();
      wk.forEach((p) => { x.fillStyle = acc; x.beginPath(); x.arc(px(p.w), py(p.v), 9, 0, 7); x.fill(); x.fillStyle = "#111"; x.font = "600 24px system-ui,sans-serif"; x.fillText(p.v + " kg", px(p.w) - 28, py(p.v) - 18); x.fillStyle = "#777"; x.font = "400 22px system-ui,sans-serif"; x.fillText("S" + p.w, px(p.w) - 12, by0 + bh - 10); });
    } else { x.fillStyle = "#888"; x.font = "400 26px system-ui,sans-serif"; x.fillText(L("Sin pesos registrados este mes", "No weights logged this month"), bx + 30, by0 + 140); }
    // medidas
    x.fillStyle = "#111"; x.font = "800 34px system-ui,sans-serif"; x.fillText(L("Medidas", "Measurements"), 60, 940);
    const mc = (S.months[m] || {}).measures || {}, mp = (S.months[m - 1] || {}).measures || {};
    let yy = 985; x.font = "500 26px system-ui,sans-serif";
    const mrows = MEASURES.filter(([id]) => num(mc[id]) > 0);
    mrows.slice(0, 8).forEach(([id, label, unit]) => {
      const a = num(mc[id]), b = num(mp[id]);
      x.fillStyle = "#333"; x.fillText(label, 60, yy); x.fillText(a + " " + unit, 520, yy);
      if (Number.isFinite(b)) { const d = a - b; x.fillStyle = d === 0 ? "#777" : d < 0 ? "#1f9d57" : "#d64545"; x.fillText((d > 0 ? "+" : "") + d.toFixed(1), 760, yy); }
      yy += 40;
    });
    if (!mrows.length) { x.fillStyle = "#888"; x.fillText(L("Sin medidas este mes", "No measurements this month"), 60, yy); yy += 40; }
    // récords
    yy = Math.max(yy + 40, 1330);
    x.fillStyle = "#111"; x.font = "800 34px system-ui,sans-serif"; x.fillText(L("Récords del mes (1RM estimado)", "Month records (estimated 1RM)"), 60, yy); yy += 45;
    x.font = "500 26px system-ui,sans-serif";
    prList.slice(0, 6).forEach((p) => { x.fillStyle = "#333"; x.fillText("🏅 " + p.name, 60, yy); x.fillStyle = "#1f9d57"; x.fillText(p.a.toFixed(1) + " kg  (+" + (p.a - p.b).toFixed(1) + ")", 760, yy); yy += 40; });
    if (!prList.length) { x.fillStyle = "#888"; x.fillText(L("Sin récords nuevos este mes", "No new records this month"), 60, yy); yy += 40; }
    const note = (S.months[m] || {}).notes;
    if (note && yy < 1620) { yy += 20; x.fillStyle = "#111"; x.font = "800 30px system-ui,sans-serif"; x.fillText(L("Notas", "Notes"), 60, yy); yy += 38; x.fillStyle = "#444"; x.font = "400 25px system-ui,sans-serif"; wrap(x, note.slice(0, 400), 60, yy, 1120, 34); }
    const pages = [c1];
    // fotos
    const imgs = [];
    for (const [id, label] of PHOTOS) { const a = await loadPhoto("1:" + id), b = await loadPhoto(m + ":" + id); if (a || b) imgs.push({ label, a: a && (await loadImg(a)), b: b && (await loadImg(b)) }); }
    if (imgs.length) {
      const [c2, y2] = mk2();
      y2.fillStyle = acc; y2.fillRect(0, 0, W, 110); y2.fillStyle = "#fff"; y2.font = "800 48px system-ui,sans-serif"; y2.fillText(L("Fotos de progreso", "Progress photos"), 60, 72);
      const cell = (img, cx, cy, cw, ch) => { y2.fillStyle = "#eee"; y2.fillRect(cx, cy, cw, ch); if (!img) return; const s = Math.max(cw / img.width, ch / img.height), sw = cw / s, sh = ch / s; y2.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, cx, cy, cw, ch); };
      imgs.slice(0, 4).forEach((p, i) => {
        const col = i % 2, row = Math.floor(i / 2), ox = 60 + col * 570, oy = 160 + row * 790;
        cell(p.a, ox, oy, 275, 700); cell(p.b, ox + 285, oy, 275, 700);
        y2.fillStyle = "#111"; y2.font = "700 28px system-ui,sans-serif"; y2.fillText(p.label, ox, oy + 740);
        y2.fillStyle = "#777"; y2.font = "400 22px system-ui,sans-serif"; y2.fillText(L("Mes 1", "Month 1"), ox, oy + 772); y2.fillText(L("Mes ", "Month ") + m, ox + 285, oy + 772);
      });
      pages.push(c2);
    }
    return pages;
  }
  function pdfFromJpegs(jp) {
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const push = (v) => { const b = typeof v === "string" ? enc.encode(v) : v; parts.push(b); len += b.length; };
    const obj = (id, fn) => { offs[id] = len; push(id + " 0 obj\n"); fn(); push("\nendobj\n"); };
    push("%PDF-1.4\n");
    obj(1, () => push("<< /Type /Catalog /Pages 2 0 R >>"));
    obj(2, () => push(`<< /Type /Pages /Count ${jp.length} /Kids [${jp.map((_, i) => 3 + 3 * i + " 0 R").join(" ")}] >>`));
    jp.forEach((j, i) => {
      const p = 3 + 3 * i, content = "q 595 0 0 842 0 0 cm /Im0 Do Q";
      obj(p, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`));
      obj(p + 1, () => push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
      obj(p + 2, () => { push(`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.bytes.length} >>\nstream\n`); push(j.bytes); push("\nendstream"); });
    });
    const xref = len, total = 3 + 3 * jp.length; let t = `xref\n0 ${total}\n0000000000 65535 f \n`;
    for (let i = 1; i < total; i++) t += String(offs[i]).padStart(10, "0") + " 00000 n \n";
    push(t + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  }
  async function exportPdf(month) {
    toast(L("Generando PDF…", "Building PDF…"));
    try {
      const pages = await buildReportPages(month);
      const jp = pages.map((c) => { const b64 = c.toDataURL("image/jpeg", 0.88).split(",")[1], bin = atob(b64), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return { bytes, w: c.width, h: c.height }; });
      await shareBlob("ProgressFitt-informe-mes" + month + ".pdf", "application/pdf", pdfFromJpegs(jp));
    } catch (e) { console.error(e); toast(L("No se pudo crear el PDF", "Could not build the PDF")); }
  }

  /* ---------- panel Más ---------- */
  const sw = (k, on, label) => `<button type="button" class="ghost switch-row" data-pro="tog" data-k="${k}" aria-pressed="${on}" style="width:100%;margin:4px 0"><span>${label}</span><i class="switch-track ${on ? "on" : ""}"><b></b></i></button>`;
  function fillMas() {
    if (S.view !== "mas") return;
    if (!isPro()) {
      pMas.innerHTML = gate(L("Todo lo que incluye Pro", "Everything in Pro"), [L("Temas claro y AMOLED + iconos de racha", "Light & AMOLED themes + streak icons"), L("Plantillas (PPL, Upper/Lower, Full body, Glúteo y pierna)", "Templates (PPL, Upper/Lower, Full body, Glutes & legs)"), L("Varias rutinas guardadas", "Multiple saved routines"), L("Temporizador con sonido, vibración y +30 s", "Timer with sound, vibration & +30 s"), L("Backup automático y restauración", "Automatic backup & restore"), L("Exportar historial CSV e informe mensual PDF", "Export CSV history & monthly PDF report"), L("Récords, gráficas, objetivos, comparador y notas", "Records, charts, goals, comparator & notes")]);
      return;
    }
    if (focusedIn(pMas)) return;
    ensureRoutines();
    const th = S.theme || "oscuro", ip = S.iconPack || "fuego";
    const routines = S.routines || [];
    const snaps = snapshots();
    pMas.innerHTML = `
    <p class="kicker section-kicker">ProgressFitt Pro ✨</p>
    <section class="card"><h3>${L("Tema e iconos", "Theme & icons")}</h3>
      <div class="pro-chips">${[["oscuro", L("Oscuro", "Dark")], ["amoled", "AMOLED"], ["claro", L("Claro", "Light")]].map(([k, n]) => `<button type="button" data-pro="theme" data-v="${k}" class="${th === k ? "on" : ""}">${n}</button>`).join("")}</div>
      <p class="muted">${L("Icono de racha", "Streak icon")}</p>
      <div class="pro-chips">${Object.entries(ICONS).map(([k, v]) => `<button type="button" data-pro="icons" data-v="${k}" class="${ip === k ? "on" : ""}">${v}</button>`).join("")}</div></section>
    <section class="card"><h3>${L("Mis rutinas", "My routines")}</h3>
      ${routines.map((r) => `<div class="pro-row"><span>${r.id === S.activeRoutine ? "✅ " : ""}${esc(r.name)}<small>${r.routine.filter((d) => !d.rest).length} ${L("días de entreno", "training days")}</small></span><span class="acts">${r.id === S.activeRoutine ? "" : `<button type="button" data-pro="rtUse" data-id="${r.id}">${L("Usar", "Use")}</button>`}<button type="button" data-pro="rtName" data-id="${r.id}">✎</button><button type="button" data-pro="rtDup" data-id="${r.id}">⧉</button>${routines.length > 1 ? `<button type="button" data-pro="rtDel" data-id="${r.id}">🗑</button>` : ""}</span></div>`).join("")}
      <p></p><button type="button" class="ghost" data-pro="rtNew" style="width:100%">+ ${L("Nueva rutina en blanco", "New blank routine")}</button>
      <p class="muted" style="margin-top:10px">${L("Plantillas (se crean como rutina nueva):", "Templates (created as a new routine):")}</p>
      ${TEMPLATES.map((t) => `<div class="pro-row"><span>${esc(t.name)}<small>${esc(t.sub)}</small></span><span class="acts"><button type="button" data-pro="tpl" data-id="${t.id}">${L("Añadir", "Add")}</button></span></div>`).join("")}</section>
    <section class="card"><h3>${L("Temporizador avanzado", "Advanced timer")}</h3>
      ${sw("timerSound", S.timerSound !== false, L("Sonido al terminar y cuenta 3-2-1", "Sound at end + 3-2-1 beeps"))}
      ${sw("timerVibe", S.timerVibe !== false, L("Vibración", "Vibration"))}
      <p class="muted">${L("Verás un botón +30s en la barra del descanso. El descanso de cada ejercicio se edita en “Editar mi rutina”.", "A +30s button shows on the rest bar. Per-exercise rest is set in “Edit my routine”.")}</p></section>
    <section class="card"><h3>${L("Backup automático", "Automatic backup")}</h3>
      ${sw("autoBackup", S.autoBackup !== false, L("Copia automática periódica", "Periodic automatic backup"))}
      <div class="pro-chips">${[3, 7, 14].map((d) => `<button type="button" data-pro="bkDays" data-v="${d}" class="${(S.autoBackupDays || 7) === d ? "on" : ""}">${L("cada", "every")} ${d} ${L("días", "days")}</button>`).join("")}</div>
      <p class="muted">${L("Guarda 3 copias internas y, si el sistema lo permite, un archivo en Documentos/ProgressFitt. Última: ", "Keeps 3 internal copies and, if allowed, a file in Documents/ProgressFitt. Last: ")}${esc(S.lastAutoBackup || "—")}</p>
      <button type="button" class="ghost" data-pro="bkNow" style="width:100%">${L("Hacer copia ahora", "Back up now")}</button>
      ${snaps.map((s) => `<div class="pro-row"><span>${L("Copia", "Copy")} ${new Date(s.at).toLocaleString(S.lang === "en" ? "en-US" : "es-ES")}</span><span class="acts"><button type="button" data-pro="bkRestore" data-id="${s.i}">${L("Restaurar", "Restore")}</button></span></div>`).join("")}</section>
    <section class="card"><h3>${L("Exportar", "Export")}</h3>
      <label>${L("Mes del informe", "Report month")}<select id="proRepMonth">${Array.from({ length: Math.max(monthOf(S.week), 1) }, (_, i) => i + 1).map((n) => `<option value="${n}" ${n === (S.repMonth || monthOf(S.week)) ? "selected" : ""}>${L("Mes", "Month")} ${n}</option>`).join("")}</select></label><p></p><button type="button" class="heat" data-pro="pdf" style="width:100%">${L("Informe mensual en PDF", "Monthly PDF report")}</button><p></p>
      <button type="button" class="ghost" data-pro="csv" style="width:100%">${L("Historial completo en CSV", "Full history as CSV")}</button></section>`;
  }

  /* ---------- temporizador ---------- */
  let actx = null;
  function unlockAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) { /* noop */ } }
  function beep(freq, dur, when) {
    if (!actx) return;
    try { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = freq; o.type = "sine"; g.gain.value = 0.25; o.connect(g); g.connect(actx.destination); const t = actx.currentTime + (when || 0); o.start(t); o.stop(t + dur); } catch (e) { /* noop */ }
  }
  window.proTimerTick = (left) => { if (isPro() && S.timerSound !== false && left > 0 && left <= 3) beep(660, 0.08); };
  window.proTimerDone = () => {
    if (!isPro()) return;
    if (S.timerSound !== false) { beep(880, 0.18, 0); beep(880, 0.18, 0.25); beep(1175, 0.35, 0.5); }
    if (S.timerVibe !== false) { try { navigator.vibrate && navigator.vibrate([200, 100, 200, 100, 400]); } catch (e) { /* noop */ } }
  };
  document.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });

  /* ---------- eventos ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-pro]");
    if (!b) return;
    const a = b.dataset.pro, id = b.dataset.id, v = b.dataset.v;
    const gateIf = (label) => requirePro(label);
    if (a === "upsell") { requirePro("Pro"); return; }
    if (!isPro()) { gateIf("Pro"); return; }
    if (a === "tag") {
      S.sessionNotes = S.sessionNotes || {}; const n = (S.sessionNotes[sKey()] = S.sessionNotes[sKey()] || { tags: [], note: "" }), k = b.dataset.k;
      n.tags = (n.tags || []).includes(k) ? n.tags.filter((t) => t !== k) : [...(n.tags || []), k]; save(); b.classList.toggle("on"); return;
    }
    if (a === "timerPlus") { if (typeof timerLeft === "number" && timerLeft > 0) { timerLeft += 30; timerEnd += 30000; toast("+30s"); } return; }
    if (a === "theme") { S.theme = v; save(); applyTheme(); fillMas(); return; }
    if (a === "icons") { S.iconPack = v; save(); fillMas(); return; }
    if (a === "tog") { const k = b.dataset.k; S[k] = S[k] === false ? true : false; if (k === "autoBackup" && S[k]) backupChecked = false; save(); fillMas(); return; }
    if (a === "bkDays") { S.autoBackupDays = +v; save(); fillMas(); return; }
    if (a === "bkNow") { doBackup(true).then(fillMas); return; }
    if (a === "bkRestore") {
      try {
        const s = JSON.parse(localStorage.getItem(KEY + ".auto" + id) || "null");
        if (s && confirm(L("Restaurar esta copia reemplazará los datos actuales. ¿Continuar?", "Restoring this copy will replace current data. Continue?"))) { Object.assign(S, s.state); S.view = "hoy"; save(); render(); toast(L("Copia restaurada", "Backup restored")); }
      } catch (err) { toast(L("No se pudo restaurar", "Could not restore")); }
      return;
    }
    if (a === "csv") { exportCsv(); return; }
    if (a === "pdf") { const mm = +($("proRepMonth") || {}).value || monthOf(S.week); S.repMonth = mm; exportPdf(mm); return; }
    if (a === "rtUse") { activate(id); return; }
    if (a === "rtNew") { ensureRoutines(); const name = prompt(L("Nombre de la rutina", "Routine name"), L("Rutina ", "Routine ") + ((S.routines || []).length + 1)); if (!name) return; const r = { id: rid(), name: name.trim(), routine: blankRoutine() }; S.routines.push(r); activate(r.id); return; }
    if (a === "rtName") { const r = S.routines.find((x) => x.id === id); const name = r && prompt(L("Nuevo nombre", "New name"), r.name); if (name) { r.name = name.trim(); save(); fillMas(); } return; }
    if (a === "rtDup") { const r = S.routines.find((x) => x.id === id); if (r) { const c = { id: rid(), name: r.name + " (2)", routine: JSON.parse(JSON.stringify(r.routine)) }; S.routines.push(c); save(); fillMas(); toast(L("Rutina duplicada", "Routine duplicated")); } return; }
    if (a === "rtDel") {
      const r = S.routines.find((x) => x.id === id);
      if (r && S.routines.length > 1 && confirm(L(`¿Borrar la rutina “${r.name}”? Tus registros de kilos no se borran.`, `Delete routine “${r.name}”? Your logged weights are kept.`))) {
        S.routines = S.routines.filter((x) => x.id !== id);
        if (S.activeRoutine === id) activate(S.routines[0].id); else { save(); fillMas(); }
      }
      return;
    }
    if (a === "tpl") {
      const t = TEMPLATES.find((x) => x.id === id); if (!t) return;
      ensureRoutines(); const r = { id: rid(), name: t.name, routine: t.build() }; S.routines.push(r); activate(r.id); return;
    }
    if (a === "goalSave") {
      const kind = $("proGoalKind").value, target = num($("proGoalTarget").value), ser = goalSeries(kind);
      if (!Number.isFinite(target) || target <= 0) { toast(L("Escribe una meta válida", "Enter a valid target")); return; }
      if (!ser.length) { toast(L("Registra primero un valor actual (peso o medida)", "Log a current value first (weight or measurement)")); return; }
      S.goal = { kind, target, start: ser[0].v, createdAt: dayStr() }; save(); fillBody(); toast(L("Objetivo guardado", "Goal saved")); return;
    }
    if (a === "goalDel") { S.goal = null; save(); fillBody(); return; }
  });
  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "proNote") { S.sessionNotes = S.sessionNotes || {}; const n = (S.sessionNotes[sKey()] = S.sessionNotes[sKey()] || { tags: [], note: "" }); n.note = e.target.value; save(); }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el && el.id === "comparePose") setTimeout(fillSlider, 120);
    if (!el || !el.dataset || !el.dataset.log || !isPro()) return;
    const id = String(el.dataset.log).replace(/~alt\d*$/, "");
    const rows = valid().filter((x) => x.id === id);
    if (!rows.length) return;
    const best = Math.max(...rows.map((x) => e1(x.kg, x.reps)));
    S.prBest = S.prBest || {};
    const prev = S.prBest[id];
    if (prev !== undefined && best > prev + 0.01) toast("🏅 " + L("¡Nuevo récord en ", "New PR on ") + rows[0].name + "! 1RM ≈ " + best.toFixed(1) + " kg");
    if (prev === undefined || best > prev) { S.prBest[id] = best; save(); }
  });

  /* ---------- enganche con render ---------- */
  function initPrBest() {
    if (S.prBest || !isPro()) return;
    S.prBest = {}; valid().forEach((x) => { S.prBest[x.id] = Math.max(S.prBest[x.id] || 0, e1(x.kg, x.reps)); }); save();
  }
  function proAfter() {
    if (document.body.classList.contains("setup")) return;
    applyTheme(); ensureRoutines(); initPrBest(); autoBackup();
    if (tb) tb.classList.toggle("pro", isPro());
    fillSession(); fillBody(); fillPerf(); fillMas();
    [pSession, pBody, pPerf, pMas].forEach((p) => { if (p === pSession) return; p.hidden = p === pBody ? S.view !== "cuerpo" : p === pPerf ? S.view !== "rendimiento" : S.view !== "mas"; });
  }
  const baseRender = render;
  render = function () { baseRender.apply(this, arguments); try { proAfter(); } catch (err) { console.error("pro", err); } };
  try { applyTheme(); proAfter(); } catch (err) { console.error("pro init", err); }
})();
