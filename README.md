# ProgressFitt

Aplicación fitness offline basada en HTML, CSS, JavaScript y Capacitor 6.

## Funciones principales
- Rutinas personalizadas y programa de 12 semanas.
- Registro de kilos, repeticiones, RPE y series.
- Progresión sugerida, récords e historial por ejercicio.
- Estadísticas de volumen, calendario y recuperación.
- Seguimiento corporal con peso, medidas y fotografías.
- Exportación/importación de backup local.

## Desarrollo
```bash
npm install
npx cap add android
npx cap sync android
```

Para compilar el APK de depuración, abre el workflow **Build APK** en GitHub Actions.

**Datos:** la aplicación guarda los registros localmente en el dispositivo. Esta versión no incorpora sincronización en la nube. Haz backups periódicos.
