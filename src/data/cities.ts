// Pages locales (SEO) : données non traduisibles. Les textes sont dans src/i18n/*.ts → cities.
export type CityKey = 'aix-en-provence' | 'marseille';
export type City = {
  slug: CityKey;
  geo: { lat: number; lng: number };
  nearby: string[];
  projects: string[];
};

export const CITIES: City[] = [
  {
    slug: 'aix-en-provence',
    geo: { lat: 43.5297, lng: 5.4474 },
    nearby: ['Aix centre', 'Jas de Bouffan', 'Les Milles', 'Luynes', 'Puyricard', 'Venelles', 'Éguilles', 'Gardanne', 'Meyreuil', 'Le Tholonet'],
    projects: ['dfea-couture', 'festival-du-choro', 'poemes-de-l-iran-au-3c', 'micro-trottoir-centre-social-jas-nord'],
  },
  {
    slug: 'marseille',
    geo: { lat: 43.2965, lng: 5.3698 },
    nearby: ['Marseille centre', 'La Joliette', 'Le Panier', 'Belle de Mai', 'Prado', 'Aubagne', 'La Ciotat', 'Allauch', 'Plan-de-Cuques', 'Les Pennes-Mirabeau'],
    projects: ['nous-sommes-des-heros', 'echos-exposition-art-numerique', 'animation-festival-mcm', 'brown-out', 'trafic-des-sentiments'],
  },
];
