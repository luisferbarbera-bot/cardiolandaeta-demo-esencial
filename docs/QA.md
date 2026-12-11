# Control de calidad · Plan Esencial

Fecha: 2026-12-10. Herramienta: jsdom (el entorno de desarrollo no permite abrir Chrome); capturas en Chromium con `tools/capturas.sh` del espacio de trabajo.

## Resultado automático
- Fecha: 2026-12-10. Batería tools/test.sh: 0 fallos (páginas × 3 planes, 15 secciones × 3 roles, recorridos e2e de cita, WhatsApp, preconsulta, teleconsulta, informes, asistente y alcance por plan).


## Checklist (sección 19 del brief)
| Punto | Estado |
|---|---|
| Página original (Propuesta A) reutilizada | ✅ secciones copiadas del original; sólo cambian CTAs y bloques del plan |
| Coherencia visual | ✅ mismos tokens de marca, fuente e iconos en web y panel |
| Fotografías cargan | ✅ en jsdom (rutas); ⏳ confirmar en capturas |
| Escritorio / tablet / móvil | ⏳ revisar capturas (`capturas/esencial/`) |
| Todos los botones tienen función | ✅ recorridos probados; sin enlaces vacíos |
| Formularios completables y validados | ✅ |
| Datos aparecen en los módulos correspondientes | ✅ cita → panel → calendario |
| Sin citas duplicadas | ✅ horario tomado no seleccionable; mismo teléfono/día bloqueado |
| Vistas administrativas navegables | ✅ todas las secciones × 3 roles sin errores |
| CRM con datos ficticios | — no aplica |
| Notificaciones simuladas | ✅ |
| Asistente respeta límites | — no aplica |
| Informe editable y exportable | — no aplica |
| Reinicio de la demo | ✅ |
| Sin credenciales en el código | ✅ búsqueda automática |
| Repositorio privado | ⏳ ver estado de publicación |
| Despliegue protegido | ⏳ no desplegado |
| Web oficial del cliente sin cambios | ✅ no se tocó |
| Sin errores de consola | ✅ en jsdom |
| Sólo el alcance del plan | ✅ archivos de otros planes excluidos en el build |
