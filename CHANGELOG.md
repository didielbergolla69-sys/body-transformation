# ProgressFitt 2.0.0

## Novedades
- Nueva pestaña **Análisis** con resumen de sesiones y series registradas.
- Calendario de actividad de los últimos 28 días.
- Volumen semanal agrupado por grupo muscular (estimado a partir de la descripción del ejercicio).
- Récords personales por ejercicio y estimación de 1RM (Epley; orientativa).
- Historial de cargas y repeticiones por ejercicio.
- Biblioteca local que reúne ejercicios del plan y de las rutinas configuradas.
- Registro diario de sueño, energía, agujetas, motivación y notas.
- Panel de fase y semana del programa.
- Recomendaciones conservadoras de progresión según el último registro y el rango de repeticiones.
- Las rutinas personalizadas ahora permiten registrar varias series (3 por defecto), añadir/quitar series y anotar RPE.
- Comparación de medidas corporales entre meses.

## Compatibilidad
- Se conserva la clave local `progressfitt-v1` para mantener los datos existentes.
- No se añade sincronización en la nube.
- No se ha cambiado el programa base de 12 semanas.

## Compilación Android
El repositorio incluye el workflow de GitHub Actions `.github/workflows/build-apk.yml`. Ejecuta el workflow manualmente desde **Actions → Build APK → Run workflow** o haz push a `main`.
