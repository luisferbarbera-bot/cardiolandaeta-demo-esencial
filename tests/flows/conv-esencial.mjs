// Smoke conversacional · Plan Esencial: bienvenida automática + respuestas rápidas humanas, sin menú ni IA.
export default async ({ window: w, $$, wait, log }) => {
  const fail = (m) => { throw new Error(m); };
  if (w.CL.assistant) fail("no debe haber IA en Esencial");
  w.CL.wa.say("¿Dónde quedan?"); await wait(900);
  const t = () => $$(".wa-msg--in .wa-bubble").map((b) => b.textContent).join(" | ");
  if (!/Gracias por escribir/.test(t())) fail("sin bienvenida");
  if (!w.document.querySelector('.wa-qr.is-suggested[data-key="/ubicacion"]')) fail("sin sugerencia de atajo");
  w.CL.wa.say("Quiero una cita"); await wait(900);
  if ($$(".wa-msg--in").length !== 1) fail("respondió automáticamente después de la bienvenida");
  w.CL.wa.quick("/cita"); await wait(20);
  if (!$$(".wa-msg--in .wa-link").some((a) => /citas\/index\.html/.test(a.href))) fail("sin enlace a citas");
  log("  ✓ bienvenida, sugerencia de atajo, respuesta rápida con enlace, sin respuestas automáticas extra");
};
