// Fiche Google Business « Aixtudio-Montage | Vidéaste & Monteur » — avis réels, recopiés à l'identique.
// À mettre à jour à chaque nouvel avis (note, nombre, texte).
export const GOOGLE = {
  name: 'Aixtudio-Montage | Vidéaste & Monteur',
  category: 'Société de production vidéo à Aix-en-Provence',
  rating: 5,
  count: 2,
  /** Lien vers la fiche Google Maps (recherche officielle par nom + adresse). */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Aixtudio-Montage | Vidéaste & Monteur, 23 Av. Henri Malacrida, 13100 Aix-en-Provence'),
  /**
   * Lien direct « Laisser un avis » : dans Google Business Profile → « Demander des avis »,
   * copier le lien (https://g.page/r/…/review) et le coller ici. Vide = lien vers la fiche.
   */
  reviewUrl: '',
};

export const REVIEWS = [
  {
    author: 'Dimitri C.',
    date: 'Juillet 2026',
    rating: 5,
    text: 'Travailler avec Stéphanie a été un plaisir. Non seulement le rendu était top, mais en plus, elle a su nous conseiller sur le scénario et le storytelling pour rendre notre message plus impactant. Disponible, patiente avec nos demandes de modifications, et toujours de bonne humeur. On refera appel sans hésiter !',
  },
  {
    author: 'Andréa C.',
    date: 'Septembre 2026',
    rating: 5,
    text: "Production de derniere minute avec Stephanie. Elle a su parfaitement s'adapter et a fourni un superbe résultat ! Communication très fluide et retours rapides ! Au plaisir de travailler à nouveau ensemble sur un futur projet !",
  },
];
