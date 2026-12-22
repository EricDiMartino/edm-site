// ============================================================
// Pont GoHighLevel (API v2) — fonctions serveur Vercel (dossier api/, hors build Astro).
// Fichier préfixé « _ » : utilitaire, pas une route.
// Jeton : variable d'env Vercel GHL_PRIVATE_TOKEN (intégration privée du sous-compte
// « Eric Di Martino - Formation »). Jamais exposé au navigateur.
// Autorisations : calendars.readonly, calendars/events.(read|write), contacts.(read|write),
// opportunities.write (fiches de la pipeline « Diagnostic site »).
// ============================================================

export const GHL = {
  base: 'https://services.leadconnectorhq.com',
  locationId: 'YAnexmjlEQWx4ii9j82p',
  calendarId: 'SnP8lLdQOua0TtyKsXKn', // entretien de validation 30 min (par défaut)
  // Calendriers dédiés, choisis par la page via ?cal= (liste fermée)
  calendars: { ouverture: 'CPGDib4D2kIOntwww7ZE' }, // simulateur page Ouvrir un salon
  timezone: 'Europe/Paris',
  // Pipeline « Diagnostic site » : une fiche par personne qui remplit le diagnostic ou le simulateur
  diagPipeline: { id: 'VErwdqQzrXRc0POfd2TE', value: 7000, source: 'Diagnostic site' },
  // Projets d'ouverture (diagnostic « Ouverture », simulateur, plaquette, réservation dédiée) : source + étiquette pour les relances.
  // L'étiquette reste même si la source est remplacée plus tard par un autre formulaire.
  projetSalon: { source: 'Projet salon', tag: 'projet-salon' },
};

async function call(path, { method = 'GET', body, version }) {
  const token = process.env.GHL_PRIVATE_TOKEN;
  if (!token) throw new Error('GHL_PRIVATE_TOKEN manquant');
  const res = await fetch(GHL.base + path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Version: version,
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const err = new Error(`GHL ${res.status} ${path}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/** Créneaux libres → { 'AAAA-MM-JJ': ['2026-10-05T09:30:00+02:00', …] } */
/** Id du calendrier pour une clé (« ouverture »…), sinon celui par défaut. */
export const calendarFor = (key) => (Object.hasOwn(GHL.calendars, key) ? GHL.calendars[key] : GHL.calendarId);

export async function freeSlots(start, end, calendarId = GHL.calendarId) {
  const q = new URLSearchParams({ startDate: String(start.getTime()), endDate: String(end.getTime()), timezone: GHL.timezone });
  const data = await call(`/calendars/${calendarId}/free-slots?${q}`, { version: '2021-04-15' });
  const out = {};
  for (const [k, v] of Object.entries(data || {})) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && v && Array.isArray(v.slots)) out[k] = v.slots;
  }
  return out;
}

/** Crée ou met à jour le contact (dédoublonné par GHL sur email / téléphone). Renvoie son id. */
export async function upsertContact({ firstName, lastName, email, phone, tags = [], source }) {
  const data = await call('/contacts/upsert', {
    method: 'POST',
    version: '2021-07-28',
    body: { locationId: GHL.locationId, firstName, ...(lastName ? { lastName } : {}), email, ...(phone ? { phone } : {}), tags, source: source || 'Site ericdimartino.com/formation' },
  });
  const id = data?.contact?.id;
  if (!id) throw new Error('GHL : id contact absent');
  return id;
}

/** Note texte sur le contact (réponses du diagnostic, UTM…). */
export function addNote(contactId, body) {
  return call(`/contacts/${contactId}/notes`, { method: 'POST', version: '2021-07-28', body: { body } });
}

/** Fiche dans la pipeline « Diagnostic site » (1re étape). Si la personne en a déjà une, elle est
 *  mise à jour sans changer d'étape : un diagnostic refait n'efface pas le suivi en cours. */
export function upsertDiagOpportunity(contactId, name, source = GHL.diagPipeline.source) {
  const { id, value } = GHL.diagPipeline;
  return call('/opportunities/upsert', {
    method: 'POST',
    version: 'v3',
    body: { locationId: GHL.locationId, pipelineId: id, contactId, name, monetaryValue: value, source },
  });
}

/** Réserve un créneau (GHL refuse si le créneau n'est plus libre). */
export function bookAppointment(contactId, startTime, title, calendarId = GHL.calendarId) {
  return call('/calendars/events/appointments', {
    method: 'POST',
    version: '2021-04-15',
    body: { calendarId, locationId: GHL.locationId, contactId, startTime, title, appointmentStatus: 'confirmed' },
  });
}

// ---------- anti-robot (Google reCAPTCHA v3) ----------
/** Vérifie le jeton reCAPTCHA. Sans RECAPTCHA_SECRET (variable Vercel), la vérification est désactivée. */
export async function verifyCaptcha(token, action) {
  const secret = process.env.RECAPTCHA_SECRET;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: String(token) }),
    });
    const d = await res.json();
    if (!d.success || (action && d.action !== action)) return false;
    return (d.score ?? 0) >= 0.5;
  } catch (e) {
    console.error('[captcha]', e?.message);
    return true; // Google injoignable : on ne bloque pas un vrai prospect
  }
}

// ---------- utilitaires HTTP ----------
export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

/** Refuse les appels venant d'un autre site (ou sans en-tête Origin). */
export function sameOrigin(request) {
  const o = request.headers.get('origin');
  if (!o) return false; // les navigateurs envoient toujours Origin sur un POST : son absence = appel scripté
  try {
    const h = new URL(o).hostname;
    return h === 'www.ericdimartino.com' || h === 'ericdimartino.com' || h.endsWith('.vercel.app') || h === 'localhost';
  } catch {
    return false;
  }
}

export const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
