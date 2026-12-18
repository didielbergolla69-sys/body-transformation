# ProgressFitt 2.0.1

## Cambios de esta versión
- La planificación continúa sin límite de semanas; al terminar el domingo avanza a la siguiente semana.
- Racha de constancia en Análisis con llama de tamaño progresivo; los días de descanso programados no rompen la racha.
- Se eliminó el campo de repeticiones al crear ejercicios. Las repeticiones se siguen registrando durante el entrenamiento.
- Cada ejercicio admite hasta tres alternativas, mostradas en una fila y seleccionables durante la sesión.
- Campo RPE numérico de 1 a 10, con límite validado; RPE 10 representa el fallo.
- Un solo selector de días: los indicadores inferiores son interactivos y muestran entrenamiento completado, descanso o pendiente.
- Historial y biblioteca se alimentan únicamente de los ejercicios de la rutina personal del usuario.
- Se retiraron las descripciones/clasificaciones biomecánicas de la biblioteca.
- Selector de ejercicios con ventana propia y estilo integrado en ProgressFitt, sin menú nativo de Android.
- Ajustes de notificaciones convertidos en interruptores; pestaña Más agrupada y simplificada.
- En días de descanso se oculta Añadir ejercicio y se muestran consejos variados de recuperación.
- El color elegido por cada usuario se conserva en todos los estados e indicadores.
- Se mantiene la clave local `progressfitt-v1` para conservar los datos existentes.

## Compatibilidad y privacidad
- Aplicación offline con datos locales en el dispositivo.
- No se añade cuenta ni sincronización en la nube.
- Se conserva la compatibilidad con las copias de seguridad JSON existentes.

## Compilación Android
Ejecuta **Actions → Build APK → Run workflow** en GitHub. El APK se publica como Artifact al terminar correctamente.
