# CLAUDE.md

## Projet

Site de l'agence **Jardin Public** (création de sites, DA, réseaux sociaux — démarche éthique et éco-responsable).
Prod : `jardin-public.fr`, hébergement mutualisé **Infomaniak** (statique uniquement).
Cahier des charges et avancement : document `site-jardin-public.md` du projet Claude « Jardin Public ».

## Stack

- **Framework** : Astro (sortie 100 % statique, zéro JS par défaut, islands si besoin)
- **CMS** : Keystatic (contenu en `.mdoc` dans `src/content/`, admin sur `/keystatic` en `npm run dev` uniquement)
- **Langage** : TypeScript
- **Styles** : à confirmer (Tailwind ou CSS maison) — base minimale dans `src/styles/global.css`
- **Déploiement** : GitHub Actions → SSH/rsync vers Infomaniak (à mettre en place)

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

## Conventions de code

- Composants nommés en **PascalCase**
- Toujours utiliser des guillemets doubles `"` pour les chaînes JavaScript/TypeScript (Prettier s'en charge)
- Ne jamais utiliser de guillemets simples `'` pour délimiter une chaîne contenant du texte français
- Textes et libellés de l'admin en français
