export async function onRequestPost(context) {
  let body;
  try { body = await context.request.json(); }
  catch { return json({ success: false, error: "Invalid JSON." }, 400); }
  const { name, phone, concern, notes } = body;
  if (!name || String(name).trim().length < 2) return json({ success: false, error: '"name" is required.' }, 422);
  if (!phone || !/^\+?[\d\s\-]{7,15}$/.test(String(phone).trim())) return json({ success: false, error: '"phone" must be valid.' }, 422);
  const req = { id: crypto.randomUUID(), timestamp: new Date().toISOString(), patient: { name: name.trim(), phone: String(phone).trim() }, concern: concern ? String(concern).trim() : null, notes: notes ? String(notes).trim() : null };
  const hook = context.env?.APPOINTMENT_WEBHOOK_URL;
  if (hook) {
    try { await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: `🚨 Sidh Health Care\nPatient: ${req.patient.name}\nPhone: ${req.patient.phone}${req.concern ? '\nConcern: '+req.concern : ''}`, req }) }); }
    catch(e) { console.error(e.message); }
  }
  return json({ success: true, message: "Request received! Dr. Yogesh will be in touch shortly.", id: req.id }, 201);
}
export async function onRequestOptions() { return new Response(null, { status: 204, headers: cors() }); }
function json(data, status=200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...cors() } }); }
function cors() { return { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" }; }
