// Données : page prestation BARBIER (salon de Grenoble uniquement). Descriptif, aucun prix :
// les tarifs vivent dans le widget de réservation (catégorie Planity « Homme »).
import type { PrestationData } from '../lib/prestations-shared';

// Ensemble de services Planity « Homme » du salon de Grenoble (id Firebase, voir mémoire planity-widget-filtrage).
export const barbierServiceSet = '-MS89BWVoNZioT5KcJT_';

export const barbier: PrestationData = {
  serviceType: 'Barbier et coiffeur homme',
  reservationUrl: '#reserver',

  hero: {
    eyebrow: 'Au masculin · Grenoble',
    titre: 'Barbier & coiffeur homme à Grenoble',
    lede:
      'Coupe homme, dégradé, taille de barbe et contours nets, dans l’espace barbier de notre salon de Grenoble, place Victor Hugo. Un rendez-vous précis et tranquille, avec la même exigence que pour toute la maison.',
    meta: 'Salon de Grenoble · 6 place Victor Hugo · Sur rendez-vous',
  },

  intro: {
    eyebrow: 'L’espace barbier',
    titre: 'Votre barbier en plein centre de Grenoble',
    paragraphes: [
      'Au premier étage du 6 place Victor Hugo, au-dessus de Sephora (sonnez au n°9), notre salon de coiffure de Grenoble accueille un espace barbier discret. On y vient pour une coupe nette, une barbe bien taillée et un moment calme, loin de l’agitation du centre-ville.',
      'Comme pour chaque client de la maison, on commence par écouter : votre style, votre rythme, la façon dont vous coiffez vos cheveux au quotidien. La coupe est ensuite pensée pour votre visage, et la barbe dessinée pour l’équilibrer.',
    ],
    lien: { label: 'Le salon de Grenoble', href: '/salon-de-coiffure/grenoble/' },
  },

  variantes: {
    eyebrow: 'Au programme',
    titre: 'Coupe, barbe et finitions',
    intro: 'Les prestations homme du salon de Grenoble. Les tarifs et les durées sont affichés au moment de réserver.',
    items: [
      { nom: 'Coupe homme classique', texte: 'Une coupe nette et facile à porter, ajustée à votre visage et à votre type de cheveu.' },
      { nom: 'Coupe transformation', texte: 'Vous voulez changer de tête : on prend le temps de définir le nouveau style avant de couper.' },
      { nom: 'Barbe traditionnelle', texte: 'Taille, contours nets et serviette chaude, pour une barbe dessinée et soignée.' },
      { nom: 'Coupe + barbe', texte: 'L’ensemble en un seul rendez-vous, pour une allure cohérente de la tête à la barbe.' },
      { nom: 'Head spa homme', texte: 'Le rituel du cuir chevelu pensé au masculin : diagnostic, soins ciblés et massage relaxant, dans la cabine du salon.' },
    ],
  },

  benefices: {
    eyebrow: 'Pourquoi chez nous',
    titre: 'La précision, sans la précipitation',
    items: [
      { titre: 'Un vrai temps d’écoute', texte: 'On parle de votre style et de votre quotidien avant de prendre les ciseaux ou la tondeuse.', icon: 'eye' },
      { titre: 'Des finitions nettes', texte: 'Dégradés, contours et barbe travaillés au détail, pour une coupe qui tient dans le temps.', icon: 'sparkle' },
      { titre: 'Un lieu calme', texte: 'Un espace barbier discret au cœur d’un salon de 200 m², en plein centre de Grenoble.', icon: 'leaf' },
    ],
  },

  maillage: {
    titre: 'À voir aussi',
    items: [
      { titre: 'Head spa', href: '/head-spa-grenoble/' },
      { titre: 'Coupe & coiffage', href: '/coupe-coiffage-visagiste/' },
      { titre: 'Salon de Grenoble', href: '/salon-de-coiffure/grenoble/' },
    ],
  },

  faq: [
    { question: 'Où se trouve votre barbier à Grenoble ?', reponse: 'Dans notre salon de coiffure du 6 place Victor Hugo, au premier étage, au-dessus de Sephora : sonnez au n°9. Le salon est en plein centre-ville.' },
    { question: 'Faut-il prendre rendez-vous ?', reponse: 'Oui, le barbier fonctionne sur rendez-vous, pour que chaque client ait le temps qu’il lui faut. Vous pouvez réserver en ligne à tout moment ou appeler le salon au 04 76 46 07 04.' },
    { question: 'Combien coûte une coupe homme ou une taille de barbe ?', reponse: 'Les tarifs de chaque prestation (coupe classique, coupe transformation, barbe, coupe + barbe) sont affichés au moment de la réservation en ligne, avant toute confirmation.' },
    { question: 'Quels sont vos horaires ?', reponse: 'Le salon de Grenoble est ouvert du mardi au vendredi de 9h à 18h et le samedi de 9h à 17h. Il est fermé le dimanche et le lundi.' },
    { question: 'Le barbier existe-t-il dans vos autres salons ?', reponse: 'Non, l’espace barbier se trouve uniquement dans notre salon de Grenoble, place Victor Hugo.' },
  ],

  cta: {
    titre: 'Une coupe nette, sans attendre ?',
    texte: 'Réservez votre coupe ou votre barbe au salon de Grenoble, place Victor Hugo. Confirmation immédiate.',
  },

  seo: {
    title: 'Barbier & coiffeur homme à Grenoble | Eric Di Martino',
    description:
      'Barbier et coiffeur homme place Victor Hugo à Grenoble : coupe, dégradé, taille de barbe, serviette chaude. Espace barbier calme, sur rendez-vous.',
  },
};
