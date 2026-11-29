# Jardin Public — site

Astro (statique) + Keystatic (contenu dans Git). Hébergement cible : Infomaniak, `jardin-public.fr`.

## Commandes

```bash
npm install
npm run dev       # site + admin sur http://127.0.0.1:4321/keystatic
npm run build     # astro check + build statique dans dist/
npm run preview   # sert dist/ en local
```

Node ≥ 22.12.

## Structure

```
keystatic.config.ts        modèle de contenu (collections, champs, blocs custom)
markdoc.config.mjs         rendu côté site des blocs custom (citation, encadre, chiffre)
astro.config.mjs           admin chargé en dev uniquement → build 100 % statique
src/
  content.config.ts        collections Astro (schémas alignés sur Keystatic)
  content/
    realisations/*.mdoc    1 fichier = 1 réalisation
    reflexions/*.mdoc      1 fichier = 1 article
  assets/
    realisations/<slug>/   images (optimisées par Astro : AVIF/WebP, responsive)
    reflexions/<slug>/
  components/markdoc/      composants Astro des blocs custom
  layouts/BaseLayout.astro gabarit : metas, canonical, Open Graph, nav
  lib/contenu.ts           lecture des collections (brouillons exclus en prod)
  pages/                   accueil, nous, cultivons-ensemble, réalisations, réflexions
  styles/global.css        base minimale (en attente de la DA)
public/                    favicon, robots.txt
```

## Contenu

- **Brouillons** : case « Brouillon » dans Keystatic → visibles en `dev`, absents du build de prod.
- **SEO** : chaque entrée a un bloc SEO (meta titre, description, image de partage, noindex).
  Vide = valeurs déduites (titre, chapô/extrait, image de couverture).
- Les deux entrées `exemple-*` sont des brouillons de test : à supprimer.

## Admin Keystatic & hébergement statique

L'admin `/keystatic` exécute du code serveur (Node). L'hébergement mutualisé Infomaniak ne sert
que du statique : l'admin n'est donc **pas** inclus dans le build de prod.

- **Aujourd'hui** : édition en local (`npm run dev` → `/keystatic`), puis commit/push.
- **Keystatic Cloud** : renseigner `PUBLIC_KEYSTATIC_CLOUD_PROJECT` (voir `.env.example`).
  Pour une édition en ligne sans installer le projet, il faudra héberger l'admin quelque part
  avec un runtime serveur — choix à faire (voir points ouverts du cahier des charges).
