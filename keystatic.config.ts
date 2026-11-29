/**
 * Keystatic — modèle de contenu du site Jardin Public
 *
 * Collections : Réalisations (portfolio) · Réflexions (blog)
 * 1 fichier .mdoc = 1 projet / 1 article, versionné dans Git.
 *
 * Stockage :
 *  - par défaut `local` : l'admin (/keystatic, en `npm run dev`) écrit directement
 *    dans src/content/ ; on committe ensuite.
 *  - si PUBLIC_KEYSTATIC_CLOUD_PROJECT est défini (ex. "jardin-public/site") :
 *    mode Keystatic Cloud (auth éditeurs, commits sur GitHub).
 */
import { config, collection, singleton, fields } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";

// ─────────────────────────────────────────────────────────────
// Stockage
// ─────────────────────────────────────────────────────────────
const cloudProject = import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT as string | undefined;

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** Dossiers d'images : dans src/assets → optimisées par Astro (AVIF/WebP, responsive). */
const assets = (collectionDir: string) => ({
  directory: `src/assets/${collectionDir}`,
  // chemin relatif depuis src/content/<collection>/<slug>.mdoc
  publicPath: `../../assets/${collectionDir}/`,
});

/** Image + texte alternatif (accessibilité = non négociable). */
const imageAvecAlt = (label: string, collectionDir: string, required = false) =>
  fields.object(
    {
      image: fields.image({
        label: "Fichier",
        ...assets(collectionDir),
        validation: { isRequired: required },
      }),
      alt: fields.text({
        label: "Texte alternatif",
        description:
          "Décrire l'image pour les personnes qui ne la voient pas. Laisser vide si purement décorative.",
      }),
    },
    { label },
  );

/** Liste de libellés libres (tags, prestations…). */
const tags = (label = "Tags", description?: string) =>
  fields.array(fields.text({ label: "Libellé" }), {
    label,
    description,
    itemLabel: (props) => props.value || "Nouveau libellé",
  });

/** Bloc SEO commun à toutes les entrées. Vide = valeurs déduites du contenu. */
const seo = (collectionDir: string) =>
  fields.object(
    {
      titre: fields.text({
        label: "Meta titre",
        description: "Idéalement ≤ 60 caractères. Vide = titre de la page.",
        validation: { length: { max: 70 } },
      }),
      description: fields.text({
        label: "Meta description",
        description: "Idéalement 120–160 caractères. Vide = extrait / chapô.",
        multiline: true,
        validation: { length: { max: 170 } },
      }),
      image: fields.image({
        label: "Image de partage (Open Graph)",
        description: "1200 × 630 px conseillé. Vide = image de couverture.",
        ...assets(collectionDir),
      }),
      noindex: fields.checkbox({
        label: "Ne pas indexer cette page",
        defaultValue: false,
      }),
    },
    { label: "SEO" },
  );

const brouillon = () =>
  fields.checkbox({
    label: "Brouillon",
    description: "Un brouillon n'est pas publié sur le site en ligne.",
    defaultValue: false,
  });

// ─────────────────────────────────────────────────────────────
// Blocs custom de l'éditeur (rendus côté site via markdoc.config.mjs)
// ─────────────────────────────────────────────────────────────
const composants = {
  citation: wrapper({
    label: "Citation",
    description: "Citation mise en avant, avec son auteur·ice.",
    schema: {
      auteur: fields.text({ label: "Auteur·ice" }),
      source: fields.text({ label: "Source (facultatif)" }),
    },
  }),
  encadre: wrapper({
    label: "Encadré",
    description: "Note, conseil ou point de vigilance.",
    schema: {
      ton: fields.select({
        label: "Type",
        options: [
          { label: "Note", value: "note" },
          { label: "Astuce", value: "astuce" },
          { label: "Attention", value: "attention" },
        ],
        defaultValue: "note",
      }),
      titre: fields.text({ label: "Titre (facultatif)" }),
    },
  }),
  chiffre: block({
    label: "Chiffre clé",
    description: "Un chiffre fort et sa légende (ex. « −80 % » / « de poids de page »).",
    schema: {
      valeur: fields.text({ label: "Valeur", validation: { length: { min: 1 } } }),
      legende: fields.text({ label: "Légende", validation: { length: { min: 1 } } }),
    },
  }),
};

// ─────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────
export default config({
  storage: cloudProject ? { kind: "cloud" } : { kind: "local" },
  ...(cloudProject ? { cloud: { project: cloudProject } } : {}),

  locale: "fr-FR",

  ui: {
    brand: {
      name: "Jardin Public",
      // TODO : ajouter le logo via `mark: () => <img … />` (passer le fichier en .tsx)
    },
    navigation: {
      Pages: ["accueil"],
      Contenus: ["realisations", "reflexions"],
      Site: ["reglages"],
    },
  },

  collections: {
    // ── Réalisations (portfolio) ───────────────────────────────
    realisations: collection({
      label: "Réalisations",
      slugField: "titre",
      path: "src/content/realisations/*",
      format: { contentField: "description" },
      columns: ["titre", "client", "annee"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre du projet", validation: { length: { min: 1 } } },
          slug: { label: "Adresse (slug)", description: "Utilisée dans l’URL : /realisations/<slug>" },
        }),
        client: fields.text({ label: "Client", validation: { length: { min: 1 } } }),
        annee: fields.integer({
          label: "Année (facultatif)",
          validation: { min: 2000, max: 2100 },
        }),
        chapo: fields.text({
          label: "Chapô",
          description: "Une à deux phrases, affichées sur la liste des réalisations.",
          multiline: true,
          validation: { length: { max: 280 } },
        }),
        couverture: imageAvecAlt("Image de couverture", "realisations", true),
        galerie: fields.array(
          fields.object({
            image: fields.image({
              label: "Image",
              ...assets("realisations"),
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: "Texte alternatif" }),
            legende: fields.text({ label: "Légende (facultatif)" }),
          }),
          {
            label: "Galerie",
            itemLabel: (props) => props.fields.legende.value || props.fields.alt.value || "Image",
          },
        ),
        lien: fields.url({ label: "Lien vers le projet en ligne (facultatif)" }),
        tags: tags("Prestations", "Affichées sous l’image (ex. « Direction Artistique », « Site vitrine »)."),
        misEnAvant: fields.checkbox({
          label: "Mettre en avant sur l’accueil",
          defaultValue: false,
        }),
        ordreAccueil: fields.integer({
          label: "Ordre sur l’accueil (facultatif)",
          description: "1 = en premier. Sans valeur, le projet passe après ceux qui en ont une.",
          validation: { min: 1 },
        }),
        brouillon: brouillon(),
        seo: seo("realisations"),
        description: fields.markdoc({
          label: "Description du projet",
          options: { image: assets("realisations") },
          components: composants,
        }),
      },
    }),

    // ── Réflexions (blog) ──────────────────────────────────────
    reflexions: collection({
      label: "Réflexions",
      slugField: "titre",
      path: "src/content/reflexions/*",
      format: { contentField: "contenu" },
      entryLayout: "content",
      columns: ["titre", "date"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre", validation: { length: { min: 1 } } },
          slug: { label: "Adresse (slug)", description: "Utilisée dans l’URL : /reflexions/<slug>" },
        }),
        date: fields.date({
          label: "Date de publication",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        auteur: fields.text({ label: "Auteur·ice", defaultValue: "Jardin Public" }),
        extrait: fields.text({
          label: "Extrait",
          description: "Résumé affiché sur la liste des réflexions (≈ 2 phrases).",
          multiline: true,
          validation: { length: { min: 1, max: 300 } },
        }),
        image: imageAvecAlt("Image principale", "reflexions"),
        tags: tags(),
        brouillon: brouillon(),
        seo: seo("reflexions"),
        contenu: fields.markdoc({
          label: "Contenu",
          options: { image: assets("reflexions") },
          components: composants,
        }),
      },
    }),
  },
  singletons: {
    // ── Page d'accueil ─────────────────────────────────────────
    accueil: singleton({
      label: "Accueil",
      path: "src/content/singletons/accueil",
      format: { data: "yaml" },
      schema: {
        accroche: fields.text({
          label: "Accroche sous le logo",
          description: "Un retour à la ligne = un retour à la ligne à l’écran.",
          multiline: true,
        }),
        manifeste: fields.text({
          label: "Manifeste",
          description: "Grande phrase d’introduction.",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        services: fields.array(
          fields.object({
            titre: fields.text({ label: "Titre", validation: { length: { min: 1 } } }),
            slogan: fields.text({ label: "Phrase courte" }),
            description: fields.text({
              label: "Description (facultatif)",
              description: "Vide = la ligne n’est pas dépliable et renvoie vers la page Services.",
              multiline: true,
            }),
            prestations: tags("Prestations (facultatif)"),
          }),
          {
            label: "Services",
            itemLabel: (props) => props.fields.titre.value || "Service",
          },
        ),
        boutonServices: fields.object(
          {
            libelle: fields.text({ label: "Texte du bouton", defaultValue: "Explorez nos services" }),
            lien: fields.text({ label: "Lien", defaultValue: "/services/" }),
          },
          { label: "Bouton sous les services" },
        ),
        article: fields.object(
          {
            surtitre: fields.text({ label: "Surtitre", defaultValue: "Article" }),
            titre: fields.text({ label: "Titre", multiline: true }),
            lien: fields.text({ label: "Lien", description: "Ex. /reflexions/mon-article/" }),
            libelleBouton: fields.text({ label: "Texte du bouton", defaultValue: "Lire" }),
            image: imageAvecAlt("Image", "accueil"),
          },
          { label: "Article mis en avant" },
        ),
        seo: seo("accueil"),
      },
    }),

    // ── Réglages du site (pied de page, contact) ───────────────
    reglages: singleton({
      label: "Réglages du site",
      path: "src/content/singletons/reglages",
      format: { data: "yaml" },
      schema: {
        descriptionParDefaut: fields.text({
          label: "Meta description par défaut",
          description: "Utilisée quand une page n’en a pas.",
          multiline: true,
          validation: { length: { max: 170 } },
        }),
        email: fields.text({ label: "E-mail de contact" }),
        linkedin: fields.url({ label: "Page LinkedIn (facultatif)" }),
        appel: fields.object(
          {
            titre: fields.text({ label: "Titre", multiline: true }),
            bouton: fields.text({ label: "Texte du bouton", defaultValue: "Contactez-nous" }),
            lien: fields.text({ label: "Lien du bouton", defaultValue: "/cultivons-ensemble/" }),
          },
          { label: "Encart « Cultivons ensemble » (pied de page)" },
        ),
        mentionEco: fields.object(
          {
            texte: fields.text({ label: "Phrase", multiline: true }),
            lien: fields.text({ label: "Lien « Découvrir pourquoi »", defaultValue: "/eco-conception/" }),
          },
          { label: "Mention éco-conception (pied de page)" },
        ),
      },
    }),
  },
});
