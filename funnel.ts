// Parcours « Quel est votre défi ? » : structure, icônes et vidéos.
// Les titres et argumentaires sont dans src/i18n/*.ts → funnel.challenges (même ordre).
export type FunnelVideo = {
  video?: { provider: 'youtube' | 'vimeo'; id: string };
  instagram?: string;
  project?: string; // slug de la page projet
  channel?: string;
};
export type FunnelBranch = { key: string; icon: string; videos: FunnelVideo[] };
export type FunnelChallenge = { key: string; icon: string; branches: FunnelBranch[] };

const yt = (id: string) => ({ provider: 'youtube' as const, id });
const vm = (id: string) => ({ provider: 'vimeo' as const, id });
const IG_FLEURS = 'https://www.instagram.com/reel/DXpSfrnCBYy/';
const IG_TANZANIE = 'https://www.instagram.com/p/DXFN2qNCIZs/';

export const FUNNEL: FunnelChallenge[] = [
  {
    key: 'confiance', icon: 'shield',
    branches: [
      { key: 'rigueur', icon: 'wrench', videos: [{ video: yt('eZib61H82B8'), project: 'nous-sommes-des-heros' }] },
      {
        key: 'humain', icon: 'users',
        videos: [
          { video: yt('Oz7NJkMg1os'), project: 'construire-une-ecole-en-tanzanie' },
          { video: yt('EDXcB5Y8auY'), project: 'brown-out' },
          { video: vm('799061636'), project: 'micro-trottoir-centre-social-jas-nord' },
          { video: vm('796633322') },
        ],
      },
    ],
  },
  {
    key: 'sublimer', icon: 'sparkles',
    branches: [
      {
        key: 'elegance', icon: 'music',
        videos: [
          { video: yt('uJHtExz5IzQ'), project: 'les-valses-de-vienne' },
          { instagram: IG_FLEURS },
          { video: yt('G3qgZtdYn3s'), project: 'festival-du-choro' },
          { video: yt('y4-o3MaBG8o'), project: 'poemes-de-l-iran-au-3c' },
        ],
      },
      {
        key: 'audace', icon: 'zap',
        videos: [
          { video: yt('011n8xbB7Wk'), project: 'dapres-vous-teaser-theatre-improvisation' },
          { video: yt('PYoqhXyCF30'), project: 'echos-exposition-art-numerique' },
          { video: yt('oD3CUxR95ww'), channel: 'https://www.youtube.com/@TheSailorsSims' },
          { video: yt('yl-HaYrloGU'), project: 'le-voisin' },
          { video: yt('TVCQSLb7-SU'), project: 'animation-festival-mcm' },
        ],
      },
    ],
  },
  {
    key: 'attention', icon: 'eye',
    branches: [
      {
        key: 'humour', icon: 'smile',
        videos: [
          { video: yt('RQOhVXmcBWo'), project: 'les-ombres-de-la-verite' },
          { video: yt('adQ0H2MN83s'), project: 'dapres-vous-teaser-theatre-improvisation' },
          { video: yt('53pjS3Ib9C4'), project: 'trafic-des-sentiments' },
        ],
      },
      {
        key: 'impact', icon: 'activity',
        videos: [
          { video: yt('Ndms-ckH1q0') },
          { instagram: IG_TANZANIE, project: 'construire-une-ecole-en-tanzanie' },
        ],
      },
    ],
  },
  {
    key: 'transmettre', icon: 'book',
    branches: [
      {
        key: 'pedagogie', icon: 'book',
        videos: [
          { video: vm('796633322') },
          { video: yt('eZib61H82B8'), project: 'nous-sommes-des-heros' },
          { video: vm('810578966') },
          { instagram: IG_FLEURS },
          { video: yt('EDXcB5Y8auY'), project: 'brown-out' },
        ],
      },
      {
        key: 'recit', icon: 'heart',
        videos: [
          { video: yt('s6hqPZ3J-2Q'), project: 'dfea-couture' },
          { video: yt('Oz7NJkMg1os'), project: 'construire-une-ecole-en-tanzanie' },
          { video: yt('eZib61H82B8'), project: 'nous-sommes-des-heros' },
        ],
      },
    ],
  },
];
