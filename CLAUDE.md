# CLAUDE.md

## Projet

Site de l'agence **Jardin Public** (création de sites, DA, réseaux sociaux — démarche éthique et éco-responsable).
Prod : `jardin-public.fr`, hébergement mutualisé **Infomaniak** (statique uniquement).
Cahier des charges et avancement : document `site-jardin-public.md` du projet Claude « Jardin Public ».

## Stack

- **Framework** : Astro (sortie 100 % statique, zéro JS par défaut, islands si besoin)
- **CMS** : Keystatic (contenu en `.mdoc` dans `src/content/`, admin sur `/keystatic` en `npm run dev` uniquement)
- **Langage** : TypeScript
- **Styles** : CSS maison, sans framework (pas de Tailwind) — base dans `src/styles/global.css`
- **Déploiement** : GitHub Actions → SSH/rsync vers Infomaniak (`.github/workflows/deploy.yml`)

## Environnement

- **OS** : Windows, VS Code
- Node ≥ 22.12

## Commandes

- `npm run dev` : site + admin Keystatic (http://127.0.0.1:4321/keystatic)
- `npm run build` : `astro check` + build statique dans `dist/`
- `npm run format` : Prettier

## Règles

- Le build de prod doit rester **100 % statique** : pas d'adapter serveur, pas de route `prerender = false`.
- Éco-conception non négociable : JS minimal (islands, GSAP chargé à la demande), images via `astro:assets`
  (dans `src/assets/`), polices auto-hébergées, respect de `prefers-reduced-motion`.
- Accessibilité : texte alternatif sur les images, HTML sémantique.
- Les schémas de `src/content.config.ts` doivent rester alignés sur `keystatic.config.ts`.
- Vercel : les déploiements automatiques sont coupés (`vercel.json`) ; l'ancien placeholder SvelteKit
  reste consultable dans l'historique Git (commit `201eb2e`).

## Déploiement

- Push sur `main` → **préprod** `preprod.jardin-public.fr` (dossier `…/jardin-public-preprod`), non indexée :
  `PUBLIC_SITE_ENV=preprod` → meta noindex sur toutes les pages, `robots.txt` bloquant, en-tête `X-Robots-Tag`.
- **Production** `jardin-public.fr` (dossier `…/jardin-public`) : lancement manuel du workflow
  (Actions → Déploiement → Run workflow → cible `production`).
- `rsync --delete` remplace tout le contenu du dossier cible : ne jamais changer le garde-fou de chemin du workflow.
- `public/.htaccess` : HTTPS, www → sans www, en-têtes de sécurité, cache, compression.
  **La CSP n'autorise que des ressources du site lui-même** : l'adapter avant d'ajouter un script inline,
  un service tiers (analytics, formulaire) ou une ressource externe.
- Secrets GitHub : `INFOMANIAK_HOST`, `INFOMANIAK_USER`, `INFOMANIAK_PATH`, `INFOMANIAK_SSH_KEY`, `INFOMANIAK_KNOWN_HOSTS`.

## Design system (maquette « home v1 »)

- **Toutes les couleurs, tailles de texte, espacements et arrondis sont des variables dans `src/styles/global.css`.**
  Ne jamais coder une couleur ou une taille en dur dans un composant.
- Palette : crème `#f0f0e4` (fond), encre `#170600` (texte, fonds sombres), sauge `#a1a17f`, sauge claire `#b8b892`,
  terracotta `#af7a50`.
- Polices : **DM Sans** (texte, variable 400–600) et **Averia Serif Libre** (titres, Regular), auto-hébergées en WOFF2
  latin dans `src/assets/fonts/`, déclarées dans `astro.config.mjs` (API Fonts d'Astro).
- Échelle : `--texte-xs` 16 · `--texte-bouton` 17 · `--texte-s` 18 · `--texte-m` 24 · `--texte-l` 32 · `--titre-s` 36 ·
  `--titre-l` 64 · `--titre-xl` 68 (px max, réduits sur mobile via `clamp()`).
- Accessibilité : `--texte-secondaire` (sauge) ne fait que 2,3:1 sur crème — variante AA proposée `#6e6e51`.
- Composants partagés : `Entete.astro`, `PiedDePage.astro` ; boutons = classes `.bouton .bouton--sombre|--clair`.
- SVG importés comme composants (inline, `fill="currentColor"`). **Garder le `viewBox`** si on les optimise avec svgo
  (sinon ils ne se redimensionnent plus).
- Interactions sans JavaScript quand c'est possible : accordéon des services = `<details name="…">`,
  bouton Menu = ancre vers `#menu` dans le pied de page.

## CSS

- Aucun framework CSS (pas de Tailwind, Bootstrap…).
- Variables globales (couleurs, typo, espacements) en custom properties dans `src/styles/global.css`.
- Styles propres à un composant dans son bloc `<style>` Astro (scopé par défaut).
- CSS moderne natif : nesting, `clamp()`, propriétés logiques, `:where()` pour garder une spécificité basse.
- Polices auto-hébergées uniquement (pas de CDN de polices).

## Conventions de code

- Composants nommés en **PascalCase**
- Toujours utiliser des guillemets doubles `"` pour les chaînes JavaScript/TypeScript (Prettier s'en charge)
- Ne jamais utiliser de guillemets simples `'` pour délimiter une chaîne contenant du texte français
- Textes et libellés de l'admin en français
