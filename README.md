# ProgressFitt

Aplicación fitness offline basada en HTML, CSS, JavaScript y Capacitor 6.

## Funciones
- Rutina personalizable con semanas ilimitadas.
- Registro de cargas, repeticiones, series y RPE (1–10; 10 = fallo).
- Hasta tres alternativas por ejercicio.
- Sugerencias de progresión, récords e historial dinámico basado en la rutina del usuario.
- Racha de constancia con indicador de fuego progresivo.
- Seguimiento corporal con peso, medidas y fotografías.
- Consejos de recuperación en días de descanso.
- Ajustes visuales y notificaciones configurables.
- Exportación e importación de copia de seguridad local.

## Desarrollo
```bash
npm install
npx cap add android
npx cap sync android
```

Para compilar el APK de depuración, abre **Actions → Build APK** en GitHub.

**Privacidad:** la aplicación guarda los registros localmente en el dispositivo. No incorpora cuentas ni sincronización en la nube. Exporta copias de seguridad periódicamente.
