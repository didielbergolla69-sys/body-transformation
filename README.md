# ProgressFitt 2.2.0

Aplicación fitness offline basada en HTML, CSS, JavaScript y Capacitor 6.

## Funciones
- Rutina personalizable con semanas ilimitadas.
- Registro de cargas, repeticiones, series y RPE (1–10; 10 = fallo).
- Hasta tres alternativas por ejercicio.
- Sugerencias de progresión por ejercicio basadas en repeticiones, carga y RPE.
- Análisis de mejoras entre sesiones, volumen semanal y tendencia de fuerza estimada.
- Récords personales e historial dinámico basado en la rutina del usuario.
- Racha de constancia con indicador de fuego progresivo.
- Seguimiento corporal con peso, medidas, fotografías y comparación visual.
- Registro de recuperación y fatiga integrado en la sección Cuerpo.
- Fase actual del programa visible directamente en Hoy.
- Ajustes visuales y notificaciones configurables.
- Exportación e importación de copia de seguridad local, con validación y recuperación desde la última copia local válida.
- Aviso periódico para exportar un backup y guardado local verificado.

## Versión 2.1.0
- Añadidos análisis de rendimiento, gráficos de volumen y fuerza estimada.
- Mejoradas las recomendaciones de progresión con el RPE registrado.
- Mejorada la protección frente a errores de almacenamiento e importaciones inválidas.
- Refinados estados de foco, transiciones y accesibilidad, respetando movimiento reducido.

## Organización de la aplicación
- **Hoy:** rutina del día, semanas, estado de la sesión y fase actual del programa.
- **Cuerpo:** peso, medidas, recuperación, fotografías y comparación.
- **Análisis:** racha, calendario, tendencias, volumen, récords e historial de ejercicios.
- **Más:** edición de rutina, apariencia, notificaciones, informes y copias de seguridad.

## Desarrollo
```bash
npm install
npx cap add android
npx cap sync android
```

Para compilar el APK de depuración, abre **Actions → Build APK** en GitHub.

**Privacidad:** la aplicación guarda los registros localmente en el dispositivo. No incorpora cuentas ni sincronización en la nube. Exporta copias de seguridad periódicamente.
