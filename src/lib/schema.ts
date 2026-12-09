// Helpers de données structurées (schema.org) partagés.
// buildBreadcrumb : construit un BreadcrumbList à partir d'une liste ordonnée
// de { name, item }. La position est dérivée de l'ordre du tableau.
// Sortie strictement identique aux blocs écrits à la main auparavant.
export interface Crumb {
  name: string;
  item: string;
}

export function buildBreadcrumb(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

// ---------- Identifiants d'entités (@id) partagés ----------
// Mêmes chaînes EXACTES sur toutes les pages : domaine www + slash final.
// L'Organization est déclarée en entier sur l'accueil (#org), chaque salon
// en entier sur sa page (/salon-de-coiffure/{slug}/#salon). Partout ailleurs,
// on ne fait que les référencer (pas de redéclaration partielle de NAP).
export const SITE_URL = 'https://www.ericdimartino.com';
export const ORG_ID = `${SITE_URL}/#org`;

export type SalonSlug = 'grenoble' | 'montbonnot' | 'voiron' | 'aix-les-bains';
export const salonUrl = (slug: SalonSlug) => `${SITE_URL}/salon-de-coiffure/${slug}/`;
export const salonId = (slug: SalonSlug) => `${salonUrl(slug)}#salon`;

// Slug d'URL d'un salon à partir de son nom de ville (données src/data/*).
const SLUG_BY_VILLE: Record<string, SalonSlug> = {
  Grenoble: 'grenoble',
  Montbonnot: 'montbonnot',
  Voiron: 'voiron',
  'Aix-les-Bains': 'aix-les-bains',
};
export const salonSlug = (ville: string): SalonSlug => {
  const s = SLUG_BY_VILLE[ville];
  if (!s) throw new Error(`Salon inconnu pour le schema : ${ville}`);
  return s;
};

// Référence légère vers l'entité Organization (déclarée sur l'accueil).
export const orgRef = { '@type': 'Organization', '@id': ORG_ID, name: 'Eric Di Martino', url: `${SITE_URL}/` };

// Référence légère vers un salon (déclaré en entier sur sa page).
export const salonRef = (ville: string) => {
  const slug = salonSlug(ville);
  return { '@type': 'HairSalon', '@id': salonId(slug), name: `Eric Di Martino, ${ville}`, url: salonUrl(slug) };
};

// Salons où un service est disponible (Service.availableChannel → serviceLocation).
export const serviceChannels = (villes: string[]) =>
  villes.map((v) => ({ '@type': 'ServiceChannel', serviceLocation: salonRef(v), serviceUrl: salonUrl(salonSlug(v)) }));
