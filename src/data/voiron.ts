// Données de contenu — page salon VOIRON.
// Même design que Grenoble (src/components/SalonPage.astro), version sobre :
// PAS de service « signature » (services: []), juste coiffure + consultation visagiste.
// Textes marqués « provisoire » = placeholders cohérents (étape 5 : vrais textes).
// Images : réutilisent PROVISOIREMENT les visuels Grenoble.

import type { SalonData } from './grenoble';
import hero from '../assets/salons/voiron/hero.webp';
import ig1 from '../assets/salons/voiron/instagram/1.webp';
import ig2 from '../assets/salons/voiron/instagram/2.webp';
import ig3 from '../assets/salons/voiron/instagram/3.webp';
import ig4 from '../assets/salons/voiron/instagram/4.webp';
import ig5 from '../assets/salons/voiron/instagram/5.webp';
import ig6 from '../assets/salons/voiron/instagram/6.webp';
import expertise from '../assets/salons/voiron/expertise.webp';
import equipePlaceholder from '../assets/salons/grenoble/equipe-placeholder.webp'; // PROVISOIRE
import lilyPhoto from '../assets/salons/voiron/equipe/lily.webp';
import eqmy from '../assets/salons/voiron/equipe/emy.webp';
import eqanu from '../assets/salons/voiron/equipe/manu.webp';
import eqharlotte from '../assets/salons/voiron/equipe/charlotte.webp';
import eqisa from '../assets/salons/voiron/equipe/lisa.webp';
import eqarah from '../assets/salons/voiron/equipe/sarah.webp';

export const voiron: SalonData = {
  // — Réel (saisi / vérifié sur Google) —
  nom: 'Eric Di Martino',
  ville: 'Voiron',
  accroche: "L'élégance, prise au mot.",
  titreSeo: 'Coiffeur et coloriste visagiste à Voiron',
  adresse: '29 avenue du 8 Mai 1945',
  codePostal: '38500',
  telephone: '04 76 07 82 30',
  heroImage: hero,
  reservationUrl: '#reserver', // déclenche la modale Planity (salon résolu via planityKey, voir BookingModal.astro)
  planityKey: '-L7OgePoi82iJeECJYDN', // widget White-Label Planity (clé publique)
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=29+avenue+du+8+Mai+1945+38500+Voiron',

  horaires: [
    { jour: 'Lundi', valeur: 'Fermé', ferme: true, jourEn: 'Monday' },
    { jour: 'Mardi', valeur: '9h – 19h', jourEn: 'Tuesday', opens: '09:00', closes: '19:00' },
    { jour: 'Mercredi', valeur: '9h – 19h', jourEn: 'Wednesday', opens: '09:00', closes: '19:00' },
    { jour: 'Jeudi', valeur: '9h – 19h', jourEn: 'Thursday', opens: '09:00', closes: '19:00' },
    { jour: 'Vendredi', valeur: '9h – 19h', jourEn: 'Friday', opens: '09:00', closes: '19:00' },
    { jour: 'Samedi', valeur: '9h – 18h', jourEn: 'Saturday', opens: '09:00', closes: '18:00' },
    { jour: 'Dimanche', valeur: 'Fermé', ferme: true, jourEn: 'Sunday' },
  ],

  geo: { lat: 45.3765781, lng: 5.5804424 }, // fiche Google Voiron
  priceRange: '€€€',
  areaServed: ['Voiron', 'Coublevie', 'Saint-Jean-de-Moirans', 'Moirans', 'La Buisse', 'Rives'],
  googlePlaceId: 'ChIJIT79Vj7kikcR5wHgFGsalkI', // Eric Di Martino - Voiron (4,7★ · 394 avis)

  acces: [
    { label: 'Parking gratuit', detail: 'À proximité immédiate' },
    { label: 'Bus', detail: 'Arrêt Pôle de Vouise, à 1 min' },
    { label: 'Accessible PMR', detail: 'Accès de plain-pied' },
  ],

  chiffres: [
    { valeur: '9', label: 'artistes' },
    { valeur: '4,9/5', label: 'sur Planity' },
    { valeur: 'Mar–Sam', label: 'sur rendez-vous' },
  ],

  citation: {
    texte: 'On ne coiffe pas une tête, on dessine un visage.',
    auteur: 'Eric Di Martino',
  },

  heroTexte:
    'Salon de coiffure haut de gamme à Voiron, avenue du 8 Mai 1945 : coupe femme et homme, balayage, coloration et consultation visagiste. Une coiffure pensée selon la forme de votre visage, à partir d’une vraie consultation.',

  expertise: {
    titre: 'La consultation visagiste, avant chaque coupe',
    texte:
      'Quelle coupe selon mon visage ? C’est la première question à laquelle nous répondons. Avant chaque coupe ou couleur, notre coiffeur visagiste à Voiron prend le temps du diagnostic capillaire : morphologie du visage, nature du cheveu, mode de vie. Un examen précis pour un résultat qui vous ressemble et se vit simplement, au quotidien.',
    image: expertise,
    lien: '/consultation-visagiste-coloriste/',
  },

  maison: {
    numero: '01',
    eyebrow: 'Notre maison',
    titre: 'Le salon de Voiron.',
    paragraphes: [
      'Avenue du 8 Mai 1945, à deux pas de Mobalpa et de la zone des Blanchisseries, notre salon de coiffure de Voiron est l’ancien salon Why Not, une institution voironnaise depuis plus de quinze ans. Il a rejoint Eric Di Martino en 2024, avec son équipe.',
      'Une clientèle moderne, soucieuse de la santé de ses cheveux, y vient pour l’exigence technique : extensions, balayages et couleurs, et rattrapages de colorations ratées ailleurs. Chaque rendez-vous commence par une vraie consultation visagiste.',
      'Parking gratuit, et arrêt de bus Pôle de Vouise à une minute à pied. Nos clientes et clients viennent aussi de Coublevie, Saint-Jean-de-Moirans, Moirans, La Buisse et Rives.',
    ],
    lien: { label: 'Découvrir nos prestations', href: '/prestations-coiffure/' },
  },

  // Pas de service « signature » sur Voiron.
  services: [],

  // Prestations complémentaires (grille) — textes PROVISOIRES, éditables.
  prestations: {
    eyebrow: 'Aussi au salon',
    titre: 'Bien plus qu’une coupe,',
    titreEm: 'tout un savoir-faire',
    texte: 'Au-delà de la coupe et de la couleur, nos artistes vous accompagnent à Voiron sur les grands rendez-vous comme au quotidien.',
    items: [
      { titre: 'Extensions', texte: 'Extensions de cheveux à Voiron : longueur, volume ou densité, pose sur-mesure, entretien et dépose, dans le respect du cheveu.', caption: 'Sur consultation', icon: 'extensions' },
      { titre: 'Coiffure de mariage', texte: 'Essai coiffure mariage, chignon de mariée et coiffure du jour J : un accompagnement dédié à Voiron pour votre cérémonie.', caption: 'Sur devis', icon: 'mariage' },
      { titre: 'Coaching & relooking', texte: 'Apprenez à coiffer votre coupe au quotidien : gestes, produits et conseils sur-mesure.', caption: 'Sur demande', icon: 'coaching' },
    ],
  },

  equipeTitre: 'Notre équipe',
  equipePlaceholder, // image provisoire pour tous tant qu'il n'y a pas de vrai portrait
  // Prénoms réels (site). Spécialités non communiquées → omises pour l'instant.
  equipe: [
    { prenom: 'Lily', photo: lilyPhoto },
    { prenom: 'Emy', photo: eqmy },
    { prenom: 'Diego' },
    { prenom: 'Emmanuel', photo: eqanu },
    { prenom: 'Charlotte', photo: eqharlotte },
    { prenom: 'Lisa', photo: eqisa },
    { prenom: 'Sarah', photo: eqarah },
  ],

  faq: [
    {
      question: 'Faut-il prendre rendez-vous dans votre salon de coiffure à Voiron ?',
      reponse:
        'Oui, notre salon de coiffure à Voiron travaille exclusivement sur rendez-vous afin de vous consacrer le temps nécessaire, consultation comprise.',
    },
    {
      question: 'En quoi consiste la consultation visagiste ?',
      reponse:
        'Un temps d’échange avant chaque prestation : morphologie du visage, nature du cheveu, mode de vie. Ce diagnostic capillaire répond à la question « quelle coupe selon mon visage ? » et oriente la coupe et la couleur pour un résultat facile à vivre.',
    },
    {
      question: 'Faites-vous le balayage et la coloration à Voiron ?',
      reponse:
        'Oui. Nos coloristes réalisent balayage, ombré hair, gloss et coloration sur-mesure à Voiron, sur cheveux blonds comme foncés, après une consultation pour choisir la technique adaptée à votre cheveu.',
    },
    {
      question: 'Proposez-vous le head spa à Voiron ?',
      reponse:
        'Le head spa japonais est pratiqué uniquement dans la cabine dédiée de notre salon de Grenoble, place Victor Hugo. Au salon de Voiron, nos coiffeurs visagistes et coloristes vous accueillent pour la coupe et la couleur, après consultation.',
    },
  ],

  instagram: { handle: '@salon_eric_di_martino_voiron', url: 'https://www.instagram.com/salon_eric_di_martino_voiron/' },
  instagramPhotos: [ig1, ig2, ig3, ig4, ig5, ig6],

  seo: {
    title: 'Coiffeur visagiste à Voiron | Eric Di Martino',
    description:
      'Salon de coiffure premium à Voiron, avenue du 8 Mai 1945 : coupe, couleur et consultation visagiste sur rendez-vous, dans le Pays Voironnais.',
  },
};
