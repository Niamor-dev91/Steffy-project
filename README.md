# Aixtudio-Montage — version vitrine GitHub Pages

Cette branche contient une version **statique et éditoriale** du site de Stéphanie Vannel, vidéaste et monteuse à Aix-en-Provence. Elle est prévue pour être publiée sur GitHub Pages, sans reprendre les fonctionnalités commerciales de la version principale.

## Contenu de cette version

- accueil de présentation et sélection de projets ;
- services décrits sans tarifs ni formules ;
- portfolio, catégories et pages de projets ;
- page À propos, avis Google et liens vers les réseaux sociaux ;
- contact direct par e-mail ou téléphone, avec carte de contact téléchargeable ;
- mentions légales et politique de confidentialité ;
- quatre langues : français, anglais, espagnol et swahili.

Il n’y a **ni formulaire, ni devis, ni prise de rendez-vous, ni simulateur de mariage, ni page de tarifs**. Les anciennes pages locales par ville ne sont pas non plus générées. Les textes spécifiques à cette version se trouvent dans `src/i18n/showcase.ts`.

## Branch et publication

La branche de travail est `vibe/pages-test-88071a`. Elle reprend la version vitrine et utilise la branche déjà autorisée dans l’environnement `github-pages`.

L’adresse prévue est :

<https://niamor-dev91.github.io/Steffy-project/>

Le workflow `.github/workflows/pages.yml` se déclenche sur cette branche ou manuellement avec **Run workflow**. À chaque push, il installe les dépendances, vérifie les traductions et les types, construit le site puis déploie le dossier `dist/` avec l’environnement `github-pages`.

Dans GitHub, ouvrir **Settings → Pages** et choisir **GitHub Actions** comme source. Si le site a été précédemment dépublié, il faut le réactiver manuellement dans cette page ; le workflow ne modifie pas ce réglage. Après cette activation, un push sur `vibe/pages-test-88071a` publie automatiquement cette version.

## Travaillez en local

Node.js 20.3 ou plus récent est nécessaire.

```bash
npm ci
npm run verify
npm run preview
```

`npm run verify` enchaîne `npm run check` pour la structure des traductions, `npm run typecheck` pour TypeScript et `npm run build` pour le site statique. Ces trois vérifications sont également exécutées par la CI.

Avec la configuration Pages, l’adresse locale de prévisualisation est <http://localhost:4321/Steffy-project/>. Le build produit actuellement 101 fichiers HTML : 100 pages localisées et la page 404.

## Modifier le contenu

| Élément | Fichier |
| --- | --- |
| Textes de la version vitrine, contact, FAQ et pages légales | `src/i18n/showcase.ts` |
| Textes communs, portfolio, services et À propos | `src/i18n/fr.ts`, `en.ts`, `es.ts`, `sw.ts` |
| Projets, images, vidéos et catégories | `src/data/projects.ts` |
| Avis et note Google | `src/data/reviews.ts` |
| E-mail, téléphone, adresse et réseaux sociaux | `src/data/site.ts` |
| URLs et préfixe GitHub Pages | `src/i18n/config.ts`, `src/lib/url.ts`, `astro.config.mjs` |

Après une modification, lancer `npm run verify`. Les quatre dictionnaires sont importés explicitement : une traduction manquante fait échouer les vérifications au lieu de retomber silencieusement sur le français. Les liens et ressources sont automatiquement préfixés par `/Steffy-project/`.

## Points d’attention pour GitHub Pages

Cette version est une vitrine : elle ne doit pas réintroduire de paiement, de formulaire commercial, de devis ou de réservation. Les vidéos YouTube/Vimeo et les liens vers Google ou les réseaux sociaux sont des services externes, chargés ou ouverts seulement après action du visiteur. Les informations sur ces services et sur le contact direct sont dans la politique de confidentialité.
