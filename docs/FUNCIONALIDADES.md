# Inventario de funcionalidades · Plan Esencial

Estado al 2026-12-10. «Funcional» = se puede usar de punta a punta dentro de la demo (datos ficticios en el navegador). «Simulado» = reproduce la experiencia sin conectar el servicio real.

| Funcionalidad | Estado | Detalle |
|---|---|---|
| Landing médica (Propuesta A reutilizada) | Funcional | Hero con foto real, servicios (10), perfil, formación, trayectoria, FAQ, ubicación, WhatsApp, footer, responsive, SEO básico (noindex en demo). |
| Solicitud de cita en línea | Funcional (datos en el navegador) | Modalidad → servicio → día/hora preferidos → datos administrativos → acuse de recibo. Queda «pendiente». |
| Panel de la secretaria | Funcional (datos ficticios) | Inicio, solicitudes y citas con búsqueda y filtros, confirmar/reprogramar/cancelar, calendario semanal, recordatorios manuales, notificaciones. |
| Vistas por rol (básico) | Simulado | Doctor, secretaria y gerente ven tableros distintos. No hay usuarios ni contraseñas reales. |
| WhatsApp Business | Simulador | Bienvenida automática, respuestas rápidas (/ubicacion, /horario…), mensaje de ausencia y derivación a la secretaria. Sin IA. |
| Google Business Profile y redes | Maqueta interactiva | Perfil optimizado, checklist, calendario editorial de 8 piezas/mes (IG + FB), piezas de muestra y reporte simulado. |
| Métricas básicas | Datos simulados | Citas por estado y canal; alcance e interacciones de ejemplo. |
| Integración con Google Calendar | Preparada, no conectada | Contrato de agenda listo para un backend; ver docs/INTEGRACIONES.md. |

## Funcionalidades simuladas (decirlo en la reunión)
- Envío de WhatsApp, correo y recordatorios: se registran en «comunicaciones» y se muestran como aviso; **no sale ningún mensaje**.
- Roles: el selector «Ver como» cambia la vista; **no hay autenticación**. En producción, cada persona tiene su usuario y los permisos se aplican en el servidor.
- Google Calendar, Google Business Profile, analítica: no conectados.
- Métricas de redes y visitas web: números de ejemplo, rotulados en pantalla.

## Fuera del alcance comercial (conceptual)
Los paneles de exposición, el recorrido guiado y el botón de reinicio son herramientas de presentación, no compromisos de producción. Las funciones del siguiente plan no aparecen en esta demo.

## Limitaciones técnicas
- Estado en `localStorage`: cada navegador tiene su propia copia; no es multiusuario real. La prevención de duplicados funciona dentro de ese estado; en producción la garantiza el servidor con bloqueo transaccional.
- Abierto como archivo (`file://`), el QR apunta a una ruta local; para escanearlo desde otro dispositivo hace falta servirlo (ver README).
- Probado con jsdom (estructura, flujos y consola). Las capturas visuales en Chromium se generan con `tools/capturas.sh` en el espacio de trabajo (requiere ejecutarse fuera del sandbox de Claude).
