// Réalisations : données non traduisibles (images, vidéos, dates). Les textes sont dans src/i18n/*.ts → projects.
import type { ImageMetadata } from 'astro';
import type { Dict } from '../i18n/fr';
import trafic from '../assets/projects/Trafic-de-sentiments-Court-metrage.jpg';
import brownout from '../assets/projects/Brown-out-Court-metrage.jpg';
import jas from '../assets/projects/Centre-Social-du-jas-nord-Institutionnel.jpg';
import choro from '../assets/projects/Le-festival-du-choro-Interview.jpg';
import iran from '../assets/projects/Les-poemes-de-l-iran-Interview.jpg';
import impro from '../assets/projects/Teaser-theatre-institutionnel.jpg';
import ombres from '../assets/projects/Fiction-sonore-Court-metrage.jpg';
import heros from '../assets/projects/Nous-sommes-des-heros-Institutionnel.jpg';
import mcm from '../assets/projects/Festival-MCM-Institutionnel.jpg';
import voisin from '../assets/projects/Recit-photo-court-metrage.jpg';
import valses from '../assets/projects/Clip-musique-Institutionnel.jpg';
import couture from '../assets/projects/Pub-couture-Institutionnel.jpg';
import tanzanie from '../assets/projects/Construire-une-ecole-en-Tanzanie-Institutionnel.jpg';
import echos from '../assets/projects/Exposition-Art-Galerie-Artcade.jpg';

export const CATEGORY_KEYS = ['courts-metrages', 'institutionnels', 'interviews', 'projets-speciaux'] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

export type ProjectBase = {
  slug: string;
  oldPath: string; // ancienne URL WordPress (redirection 301)
  date: string; // ISO
  category: CategoryKey;
  image: ImageMetadata;
  video?: { provider: 'youtube' | 'vimeo'; id: string };
};
export type Project = ProjectBase & Dict['projects'][keyof Dict['projects']];

const yt = (id: string) => ({ provider: 'youtube' as const, id });

export const PROJECTS: ProjectBase[] = [
  { slug: 'echos-exposition-art-numerique', oldPath: '/2026/03/08/971/', date: '2026-03-08', category: 'projets-speciaux', image: echos },
  { slug: 'construire-une-ecole-en-tanzanie', oldPath: '/2026/02/19/construire-une-ecole-en-tanzanie/', date: '2026-02-19', category: 'institutionnels', image: tanzanie, video: yt('Oz7NJkMg1os') },
  { slug: 'dfea-couture', oldPath: '/2024/09/30/dfea-couture/', date: '2024-09-30', category: 'institutionnels', image: couture, video: yt('s6hqPZ3J-2Q') },
  { slug: 'les-valses-de-vienne', oldPath: '/2024/08/31/les-valses-de-vienne/', date: '2024-08-31', category: 'institutionnels', image: valses, video: yt('xAtQ4brn9iM') },
  { slug: 'le-voisin', oldPath: '/2024/06/29/le-voisin/', date: '2024-06-29', category: 'courts-metrages', image: voisin, video: yt('OUflCGMYuZo') },
  { slug: 'animation-festival-mcm', oldPath: '/2024/04/30/animation-festical-mcm/', date: '2024-04-30', category: 'institutionnels', image: mcm, video: yt('TVCQSLb7-SU') },
  { slug: 'nous-sommes-des-heros', oldPath: '/2023/12/29/interview-nous-sommes-des-heros/', date: '2023-12-29', category: 'interviews', image: heros, video: yt('HQmc7Qec3qQ') },
  { slug: 'les-ombres-de-la-verite', oldPath: '/2023/12/24/les-ombres-de-la-verite/', date: '2023-12-24', category: 'courts-metrages', image: ombres, video: yt('lM7ZA9eXrqk') },
  { slug: 'dapres-vous-teaser-theatre-improvisation', oldPath: '/2023/06/24/dapres-vous-teaser-theatre-dimprovisation/', date: '2023-06-24', category: 'institutionnels', image: impro, video: yt('adQ0H2MN83s') },
  { slug: 'poemes-de-l-iran-au-3c', oldPath: '/2023/03/07/poemes-de-liran-au-3c/', date: '2023-03-07', category: 'interviews', image: iran, video: yt('y4-o3MaBG8o') },
  { slug: 'festival-du-choro', oldPath: '/2023/02/24/festival-du-choro/', date: '2023-02-24', category: 'interviews', image: choro, video: yt('G3qgZtdYn3s') },
  { slug: 'micro-trottoir-centre-social-jas-nord', oldPath: '/2023/02/15/micro-trottoir-centre-social-jas-nord/', date: '2023-02-15', category: 'interviews', image: jas, video: { provider: 'vimeo', id: '799061636' } },
  { slug: 'brown-out', oldPath: '/2022/06/24/brown-out/', date: '2022-06-24', category: 'courts-metrages', image: brownout, video: yt('YDNfrMY6nDw') },
  { slug: 'trafic-des-sentiments', oldPath: '/2022/03/29/trafic-des-sentiments/', date: '2022-03-29', category: 'courts-metrages', image: trafic, video: yt('gPe0ifwrIZw') },
];

const sorted = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));

/** Projets triés (plus récents d'abord) avec leurs textes dans la langue demandée. */
export function projectsFor(t: Dict): Project[] {
  return sorted.map((p) => ({ ...p, ...(t.projects as Record<string, Dict['projects'][keyof Dict['projects']]>)[p.slug] }));
}
export function projectFor(t: Dict, slug: string): Project | undefined {
  return projectsFor(t).find((p) => p.slug === slug);
}
