// POST /api/formation/book — réserve le créneau choisi dans le calendrier GHL.
// Sans contactId (visiteur hors diagnostic), le contact est d'abord créé.
// Réponse : { ok: true, startTime } ou { error: 'slot_taken' | 'invalid' | … }
import { GHL, upsertContact, bookAppointment, calendarFor, verifyCaptcha, json, sameOrigin, clean, isEmail } from './_ghl.js';

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  if (!b || typeof b !== 'object') return json({ error: 'bad_request' }, 400);
  if (clean(b.website)) return json({ ok: true }); // pot de miel
  if (!(await verifyCaptcha(b.captcha, 'book'))) return json({ error: 'captcha' }, 403);

  const startTime = clean(b.startTime, 40);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(startTime) || Number.isNaN(Date.parse(startTime))) return json({ error: 'invalid_slot' }, 400);

  try {
    let contactId = clean(b.contactId, 60);
    const firstName = clean(b.fn, 80);
    const lastName = clean(b.ln, 80);
    if (!contactId) {
      const email = clean(b.em, 160).toLowerCase();
      if (!firstName || !isEmail(email)) return json({ error: 'invalid' }, 400);
      const projet = clean(b.cal, 30) === 'ouverture' ? GHL.projetSalon : null; // réservation « Ouvrir un salon »
      try {
        contactId = await upsertContact({
          firstName,
          lastName,
          email,
          phone: clean(b.tel, 30),
          tags: ['academy-leader', 'rdv-site', ...(projet ? [projet.tag] : [])],
          source: projet ? projet.source : 'Réservation ericdimartino.com/formation',
        });
      } catch (e) {
        // erreur sur le contact (téléphone invalide…) : ce n'est pas un créneau pris
        console.error('[book] contact', e?.message, e?.data);
        return json({ error: 'contact_invalid' }, 400);
      }
    }
    await bookAppointment(contactId, startTime, `Ton appel offert ${firstName} ${lastName}`.replace(/\s+/g, ' ').trim(), calendarFor(clean(b.cal, 30)));
    return json({ ok: true, startTime });
  } catch (e) {
    console.error('[book]', e?.message, e?.data);
    if ([400, 409, 422].includes(e?.status)) return json({ error: 'slot_taken' }, 409);
    return json({ error: 'crm_unavailable' }, 502);
  }
}
