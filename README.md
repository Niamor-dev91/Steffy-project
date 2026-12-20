# Aixtudio-Montage — site vitrine

Site de **Stéphanie Vannel, vidéaste & monteuse à Aix-en-Provence**, en ligne sur [aixtudio-montage.fr](https://aixtudio-montage.fr).

- **4 langues** : français, anglais, espagnol, swahili
- **125 pages** générées automatiquement (31 pages × 4 langues + page 404)
- Site **statique** construit avec [Astro](https://astro.build) : pas de base de données, pas de WordPress à mettre à jour, rien à pirater
- Scores Google Lighthouse : **100/100** en accessibilité, bonnes pratiques et SEO ; 97 à 100 en performance

> Ce guide est écrit pour quelqu’un qui n’est pas développeur. Suivez les étapes dans l’ordre ; chaque commande se tape dans un **terminal** (voir § 1).

---

## Sommaire

1. [Installer les outils (une seule fois)](#1-installer-les-outils-une-seule-fois)
2. [Installer le projet](#2-installer-le-projet)
3. [Voir le site sur son ordinateur](#3-voir-le-site-sur-son-ordinateur)
4. [Modifier le contenu](#4-modifier-le-contenu)
5. [Configurer les formulaires](#5-configurer-les-formulaires)
6. [Google et réseaux sociaux](#6-google-et-réseaux-sociaux)
7. [Mettre en ligne sur o2switch](#7-mettre-en-ligne-sur-o2switch)
8. [Mettre à jour le site après la mise en ligne](#8-mettre-à-jour-le-site-après-la-mise-en-ligne)
9. [En cas de problème](#9-en-cas-de-problème)
10. [Pour les développeurs](#10-pour-les-développeurs)

---

## 1. Installer les outils (une seule fois)

### Node.js (obligatoire)

Node.js est le moteur qui fabrique le site.

1. Aller sur **<https://nodejs.org>** et télécharger la version **LTS** (20 ou plus récente).
2. Lancer l’installateur et cliquer sur « Suivant » jusqu’au bout (options par défaut).
3. Vérifier l’installation : ouvrir un terminal et taper

   ```bash
   node --version
   ```

   Le résultat doit commencer par `v20`, `v22` ou plus. Sinon, redémarrer l’ordinateur et réessayer.

### Un terminal

| Système | Comment l’ouvrir |
| --- | --- |
| **Windows** | Menu Démarrer → taper « Terminal » (ou « PowerShell ») → Entrée |
| **Mac** | Cmd + Espace → taper « Terminal » → Entrée |

### Un éditeur de texte (recommandé)

Pour modifier les textes confortablement : **[Visual Studio Code](https://code.visualstudio.com)** (gratuit).
Dans VS Code, le menu *Terminal → Nouveau terminal* ouvre un terminal directement dans le dossier du projet.

---

## 2. Installer le projet

1. Copier le dossier du projet sur l’ordinateur (par exemple `D:\aixmontage` ou `~/aixmontage`).
2. Ouvrir un terminal **dans ce dossier** :

   ```bash
   cd D:\aixmontage          # Windows (adapter le chemin)
   cd ~/aixmontage           # Mac
   ```

3. Installer les dépendances (2 à 3 minutes la première fois, connexion internet nécessaire) :

   ```bash
   npm install
   ```

   Un dossier `node_modules` apparaît : c’est normal, il ne faut pas y toucher.

---

## 3. Voir le site sur son ordinateur

### Mode édition (le plus pratique pour travailler)

```bash
npm run dev
```

Ouvrir **<http://localhost:4321>** dans le navigateur.
Chaque fois qu’un fichier est enregistré, la page se met à jour toute seule.
Pour arrêter : revenir dans le terminal et appuyer sur **Ctrl + C**.

### Version finale (identique à ce qui sera en ligne)

```bash
npm run build      # fabrique le site dans le dossier dist/
npm run preview    # l’affiche sur http://localhost:4321
```

Les autres langues se trouvent sur `/en/`, `/es/` et `/sw/` (ex. <http://localhost:4321/en/>).

---

## 4. Modifier le contenu

### Où se trouve quoi

| Je veux changer… | Fichier |
| --- | --- |
| **Un texte du site** (titres, paragraphes, boutons, FAQ, projets, tarifs…) | `src/i18n/fr.ts` — puis la même ligne dans `en.ts`, `es.ts`, `sw.ts` |
| Téléphone, e-mail, adresse, liens des réseaux sociaux | `src/data/site.ts` |
| **Un prix** | `src/data/pricing.ts` (formules) · `src/data/wedding.ts` (mariage) |
| La note et les avis Google | `src/data/reviews.ts` |
| Une vidéo du parcours « Quel est votre défi ? » | `src/data/funnel.ts` |
| Les images, vidéos et dates des projets | `src/data/projects.ts` |
| Les villes de la zone d’intervention (pages locales) | `src/data/cities.ts` |
| Les couleurs | `src/styles/global.css` (en haut du fichier) |

### Modifier un texte — pas à pas

1. Ouvrir `src/i18n/fr.ts` et chercher le texte (Ctrl + F).
2. Le modifier **entre les guillemets**, sans toucher au nom avant les deux-points :

   ```ts
   title: "Des prix affichés, pas de mauvaise surprise",
   //  ↑ ne pas toucher      ↑ on modifie seulement ceci
   ```

3. Faire la même modification dans `en.ts`, `es.ts` et `sw.ts` (même emplacement, traduit).
4. Vérifier que rien n’a été oublié :

   ```bash
   npm run check
   ```

   Résultat attendu :

   ```
   ✓ en: structure identique à fr
   ✓ es: structure identique à fr
   ✓ sw: structure identique à fr
   ```

**Règles à respecter dans les textes :**

- Les mots entre accolades comme `{name}`, `{price}`, `{city}` sont remplacés automatiquement : **ne pas les traduire ni les supprimer**.
- Ne pas utiliser de guillemets droits `"` à l’intérieur d’un texte : utiliser « » ou ’.
- Pas d’écriture inclusive (« pressé·e ») : préférer une tournure neutre.
- Garder les titres de page (`title`, `seoTitle`) sous **60 caractères** et les descriptions (`description`) entre **120 et 155 caractères** (meilleur affichage dans Google).

### Modifier un prix

Dans `src/data/pricing.ts`, changer le nombre (prix **HT**, sans symbole €) :

```ts
{ key: 'focus', offers: [{ price: 450 }, { price: 1400, popular: true }, { price: 2400 }] },
```

Le prix est mis à jour partout (tarifs, formulaire pré-rempli, données Google) et formaté selon la langue (450 € HT, €450 excl. VAT…).
Si le prix « dès 200 € » / « dès 450 € » change, mettre aussi à jour les phrases de la FAQ et de l’accueil qui le citent (`npm run check` ne vérifie pas les montants écrits en toutes lettres).

### Ajouter un projet au portfolio

1. Déposer la vignette (format 4:3, ex. 1024 × 768 px, JPG) dans `src/assets/projects/`.
2. Dans `src/data/projects.ts` :
   - ajouter l’import en haut : `import monProjet from '../assets/projects/Mon-projet.jpg';`
   - ajouter une ligne au tableau `PROJECTS` :

     ```ts
     { slug: 'mon-projet', oldPath: '', date: '2026-12-01', category: 'institutionnels', image: monProjet, video: yt('ID_YOUTUBE') },
     ```

     `category` : `courts-metrages`, `institutionnels`, `interviews` ou `projets-speciaux`.
     L’identifiant YouTube est la fin de l’adresse de la vidéo : `youtube.com/watch?v=`**`Oz7NJkMg1os`**.
3. Dans **chacun** des 4 dictionnaires (`src/i18n/*.ts`), sous `projects`, ajouter le bloc de textes en copiant un projet existant :

   ```ts
   "mon-projet": {
     title: "…", seoTitle: "…", description: "…", imageAlt: "…", client: "…",
     synopsis: ["…", "…"], roles: ["Réalisation", "Montage"], context: "",
   },
   ```

4. `npm run check`, puis `npm run build`.

Les 4 pages du projet, sa carte dans le portfolio, le sitemap et les données Google sont créés automatiquement.

### Ajouter un avis Google

Dans `src/data/reviews.ts` :

- ajouter l’avis dans `REVIEWS` **tel qu’il est écrit sur Google** (prénom + initiale du nom) ;
- mettre à jour `rating` (note moyenne) et `count` (nombre d’avis) ;
- dans les 4 dictionnaires, ajouter la date à la liste `reviews.dates` (ex. `"décembre 2026"`).

---

## 5. Configurer les formulaires

Le site contient 3 formulaires : **contact / devis**, **prise de rendez-vous** et **simulateur mariage**.

**Sans configuration**, l’envoi ouvre la messagerie du visiteur avec un e-mail déjà rédigé vers `contact@aixtudio-montage.fr`. Cela fonctionne, mais le visiteur doit cliquer sur « Envoyer » dans sa messagerie.

**Recommandé** — recevoir les demandes directement par e-mail, gratuitement :

1. Créer un compte sur **[Web3Forms](https://web3forms.com)** (le plus simple : on indique l’adresse e-mail, on reçoit une clé) ou **[Formspree](https://formspree.io)**.
2. Ouvrir `src/data/site.ts` et remplir :

   ```ts
   // Web3Forms
   formEndpoint: 'https://api.web3forms.com/submit',
   formAccessKey: 'VOTRE-CLÉ-WEB3FORMS',

   // ou Formspree
   formEndpoint: 'https://formspree.io/f/XXXXXXX',
   formAccessKey: '',
   ```

3. Reconstruire et remettre en ligne (§ 8). Faire un essai depuis le site en ligne.

Après l’envoi, le visiteur arrive sur la page « Merci », dans sa langue.
**Sécurité :** si le service d’envoi ne répond pas (panne, coupure réseau), le site ouvre automatiquement la messagerie du visiteur avec le message déjà rédigé : aucune demande n’est perdue.
Bonus : quand on clique « Choisir cette offre » sur la page Tarifs, le formulaire de contact arrive **pré-rempli** (formule, budget, type de projet, message).

> Pour utiliser un autre service que ces deux-là, ajouter son adresse dans les lignes `connect-src` et `form-action` de `public/.htaccess` (sécurité du navigateur).

---

## 6. Google et réseaux sociaux

### Fiche Google Business

- **Bouton « Laisser un avis »** : dans [Google Business Profile](https://business.google.com) → *Demander des avis* → copier le lien (`https://g.page/r/…/review`) et le coller dans `reviewUrl` de `src/data/reviews.ts`. Sans ce lien, le bouton ouvre la fiche Google Maps.
- Indiquer le site **`https://aixtudio-montage.fr/`** dans la fiche.
- **Horaires** : la fiche indique « Ouvert 24h/24 ». Si vous les changez, mettre à jour `openingHoursSpecification` dans `src/layouts/BaseLayout.astro` pour rester cohérent.

### Google Search Console (après la mise en ligne)

1. Ouvrir [Google Search Console](https://search.google.com/search-console) et ajouter le site.
2. Menu *Sitemaps* → soumettre `https://aixtudio-montage.fr/sitemap-index.xml`.
3. Surveiller le menu *Pages* pendant 2 à 4 semaines (indexation des 4 langues).

### Réseaux sociaux

Les liens Instagram, YouTube, LinkedIn et Facebook sont dans `src/data/site.ts` → `social`.
Aucun widget externe n’est intégré : le site reste rapide et sans traceur publicitaire.

---

## 7. Mettre en ligne sur o2switch

Le site est hébergé chez **o2switch** (offre unique, cPanel). Le site étant 100 % statique, il ne nécessite ni PHP, ni base de données, ni Node.js sur le serveur : on dépose simplement des fichiers.

> ⚠️ **Avant toute chose : sauvegarder le site WordPress actuel** (cPanel → *Sauvegarde* → *Télécharger une sauvegarde complète*, ou au minimum le dossier `public_html` + la base de données via *phpMyAdmin → Exporter*). Cela permet de revenir en arrière si besoin.

### Étape 1 — Fabriquer le paquet à envoyer

```bash
npm run package
```

Cette commande vérifie les traductions, fabrique le site et crée **`aixtudio-montage-site.zip`** à la racine du projet (≈ 40 Mo, dont 15 Mo de vidéos), avec le fichier caché `.htaccess` déjà inclus.

### Étape 2 — Envoyer les fichiers

**Option A — Gestionnaire de fichiers o2switch (recommandé, sans logiciel)**

1. Se connecter à l’espace client o2switch → **cPanel** → **Gestionnaire de fichiers**.
2. Menu *Paramètres* (en haut à droite) → cocher **Afficher les fichiers cachés (dotfiles)**.
3. Ouvrir le dossier **`public_html`**.
4. Créer un dossier `ancien-site` et y **déplacer** tous les fichiers WordPress (on pourra le supprimer une fois le nouveau site validé).
5. Bouton **Charger** → envoyer `aixtudio-montage-site.zip`.
6. Clic droit sur le zip → **Extraire** → dans `/public_html`, puis supprimer le zip.
7. Vérifier que `.htaccess`, `index.html`, `_astro/`, `en/`, `es/`, `sw/` sont bien directement dans `public_html` (et non dans un sous-dossier).

**Option B — FTP avec FileZilla**

1. Télécharger [FileZilla](https://filezilla-project.org) (client, gratuit).
2. Se connecter avec les identifiants FTP fournis par o2switch (cPanel → *Comptes FTP*).
3. Glisser **le contenu** de `dist/` dans `public_html/` (FileZilla envoie aussi les fichiers cachés).

### Étape 3 — Vérifier

- [ ] <https://aixtudio-montage.fr> s’affiche en **https** (cadenas)
- [ ] <https://aixtudio-montage.fr/en/>, `/es/` et `/sw/` s’affichent
- [ ] Une ancienne adresse redirige vers la nouvelle : <https://aixtudio-montage.fr/2024/06/29/le-voisin/> → `/portfolio/le-voisin/`
- [ ] Une adresse inexistante affiche la page 404 du site
- [ ] Un formulaire envoyé arrive bien dans la boîte mail (§ 5)
- [ ] Sur téléphone : menu, mode nuit, bouton « Appeler »

### Réglages o2switch utiles

- **HTTPS** : le certificat est gratuit et automatique (cPanel → *Let’s Encrypt™ SSL* ou *SSL/TLS Status* → vérifier que `aixtudio-montage.fr` et `www.aixtudio-montage.fr` sont couverts). Le fichier `.htaccess` force ensuite le https et la version sans `www`.
- **E-mails** : si l’adresse `contact@aixtudio-montage.fr` est hébergée chez o2switch, vérifier dans cPanel → *Délivrabilité des e-mails* que SPF et DKIM sont au vert (meilleure réception des messages).
- **Cache** : o2switch peut garder une ancienne version en cache quelques minutes ; vider le cache du navigateur (Ctrl + F5) en cas de doute.
- **Retour en arrière** : il suffit de remettre les fichiers du dossier `ancien-site` dans `public_html`.

---

## 8. Mettre à jour le site après la mise en ligne

À chaque modification :

```bash
npm run package   # vérifie, fabrique le site et crée le zip
```

Puis, dans le Gestionnaire de fichiers o2switch : supprimer le contenu de `public_html` **sauf** le dossier `ancien-site` (s’il existe encore), charger le nouveau zip et l’extraire (§ 7, étape 2).

---

## 9. En cas de problème

| Problème | Solution |
| --- | --- |
| `node` ou `npm` : « commande introuvable » | Installer Node.js (§ 1), puis **fermer et rouvrir** le terminal |
| Erreur pendant `npm install` | Vérifier la connexion internet ; supprimer le dossier `node_modules` et relancer `npm install` |
| `npm run check` affiche des ✗ | Il manque une traduction : le message indique le fichier et la clé exacte à compléter |
| `npm run build` : *Unterminated string literal* | Un guillemet `"` a été oublié ou ajouté dans un texte de `src/i18n/` ; le message indique le fichier et la ligne |
| `npm run build` : *EPERM: operation not permitted* (Windows) | Le dossier `dist/` est utilisé par `npm run preview` : arrêter l’aperçu (Ctrl + C), supprimer `dist/`, relancer `npm run build` |
| Le port 4321 est déjà utilisé | Astro prend automatiquement le suivant (4322…) : lire l’adresse affichée dans le terminal |
| En ligne, les pages affichent « 404 » ou des URL sans style | Le fichier `.htaccess` n’a pas été envoyé (§ 7) |
| Une vidéo ne se lance pas | Vérifier qu’elle est publique (ou « non répertoriée ») sur YouTube / Vimeo |

---

## 10. Pour les développeurs

### Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Génère le site statique dans `dist/` |
| `npm run preview` | Sert `dist/` en local |
| `npm run package` | Vérifie les traductions, build, puis crée `aixtudio-montage-site.zip` prêt pour o2switch |
| `npm run check` | Vérifie que `en`, `es`, `sw` ont exactement la structure de `fr` (clés, listes, `{variables}`) |
| `npm run brand` | Régénère favicons, logo transparent et image de partage depuis `src/assets/brand/logo.png` |

### Architecture

```
src/
├─ pages/[...slug].astro   Route unique : génère toutes les pages de toutes les langues
├─ pages/404.astro         Page d’erreur
├─ views/                  Une vue par type de page (Home, Pricing, Project, City…)
├─ components/             En-tête, pied de page, cartes, formulaire, parcours vidéo…
├─ layouts/                BaseLayout (SEO, hreflang, JSON-LD), LegalLayout
├─ i18n/                   config.ts (langues + URLs), routes.ts, fr/en/es/sw.ts (textes)
├─ data/                   Données non traduisibles : prix, images, vidéos, dates
├─ scripts/                JS navigateur : formulaires, vidéos, animations
├─ styles/                 global.css (design system, thèmes), effects.css (animations)
└─ assets/                 Images optimisées automatiquement (WebP, srcset)
public/                    Fichiers copiés tels quels (.htaccess, robots.txt, favicons, vidéos)
```

- **Langues** : `fr` sans préfixe (URLs d’origine conservées), `/en/`, `/es/`, `/sw/` avec slugs traduits (`src/i18n/config.ts`). Chaque page déclare ses `hreflang` + `x-default`.
- **Langue courante** : définie dans `Astro.locals.lang` par la route ; les composants l’obtiennent via `useI18n(Astro)`.
- **Scripts navigateur** : les messages traduits sont injectés dans `<script id="ax-ui" type="application/json">`.
- **Thèmes** : clair par défaut, nuit via `data-theme="dark"` sur `<html>` (choix mémorisé, sinon réglage du système).
- **Vidéos** : façade cliquable, iframe YouTube (`youtube-nocookie`) / Vimeo (`dnt=1`) chargée au clic seulement.
- **Accessibilité** : navigation clavier, focus visibles, contrastes WCAG AA/AAA, `prefers-reduced-motion` respecté par toutes les animations.

### SEO en place

- Titres / descriptions uniques par page et par langue, canonical, `hreflang`, Open Graph, sitemap XML multilingue, `robots.txt`.
- Données structurées JSON-LD : `ProfessionalService`/`LocalBusiness`, `Person`, `WebSite`, `BreadcrumbList`, `CreativeWork` + `VideoObject` (projets), `OfferCatalog` (tarifs), `Service`, `FAQPage`.
- Redirections 301 de toutes les anciennes URLs WordPress (`public/.htaccess`).
- Les avis Google sont affichés mais volontairement **non balisés** (Google n’accepte pas les avis « auto-publiés » d’une entreprise sur son propre site).

### Points laissés de côté volontairement

- La vidéo `Exposition-art-M1.mp4` (162 Mo) n’est pas reprise : la compresser ou la publier sur YouTube avant de l’ajouter à la page « Echos ».
- Le parcours vidéo ne contient que des entrées avec vidéo (« Short Hip-Hop » et « Artifice Sentimentale » sont à ajouter dans `src/data/funnel.ts` quand elles seront en ligne).
- La prise de rendez-vous est un formulaire de demande (date + créneau), pas un agenda synchronisé : brancher Calendly ou Cal.com si besoin.
- Mentions légales et politique de confidentialité sont traduites à titre indicatif : seule la version française fait foi (mention affichée sur ces pages).
