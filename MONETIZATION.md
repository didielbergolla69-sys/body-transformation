# Monetization guide (for the buyer)

## What is already coded
- `S.isPro` flag persisted in localStorage
- License codes: `PROGRESSFITT-PRO`, `PF-PRO-2026`, `BUYER-UNLOCK`
- Demo toggle in More (remove before production store release)
- Free tier: full workout logging, recovery, weight, measures, 3 accent colors, backup
- Pro tier (`www/pro.js`): temas claro/AMOLED + iconos de racha, plantillas (PPL, Upper/Lower, Full body, Glúteo y pierna), varias rutinas, récords con medallas y aviso de nuevo PR, volumen por músculo, comparativa mensual, tendencia 1RM, insights (estancamiento/descarga), consistencia semanal, objetivos con fecha estimada, comparador de fotos con slider, notas y etiquetas por entreno, temporizador con sonido/vibración/+30 s, backup automático, exportar CSV y PDF mensual
- Prueba rápida: poner el nombre `Admin7673` activa Pro (quitar `PRO_ADMIN_NAME` en `www/app.js` antes de publicar)

## Wire Google Play Billing (your job after purchase)
1. Remove `#proDemo` button from `www/index.html`
2. Replace `proUnlock` / codes with Play Billing Library via a Capacitor plugin or native bridge
3. On successful purchase: `S.isPro = true; save(); render();`
4. Optionally verify purchase server-side if you add a backend later

## Other models
- Paid app (remove free/Pro split, charge on install)
- White-label: change `appId`, name, icons, colors for gyms/coaches
