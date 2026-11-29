/**
 * Collections Astro — lisent les fichiers écrits par Keystatic.
 * Les schémas doivent rester alignés sur keystatic.config.ts.
 */
import { defineCollection, type SchemaContext } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const seo = (image: SchemaContext["image"]) =>
  z
    .object({
      titre: z.string().nullish(),
      description: z.string().nullish(),
      image: image().nullish(),
      noindex: z.boolean().default(false),
    })
    .default({ noindex: false });

const realisations = defineCollection({
  loader: glob({ pattern: "**/*.mdoc", base: "./src/content/realisations" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      client: z.string(),
      annee: z.number().int().nullish(),
      chapo: z.string().nullish(),
      couverture: z.object({
        image: image(),
        alt: z.string().default(""),
      }),
      galerie: z
        .array(
          z.object({
            image: image(),
            alt: z.string().default(""),
            legende: z.string().nullish(),
          }),
        )
        .default([]),
      lien: z.url().nullish(),
      tags: z.array(z.string()).default([]),
      misEnAvant: z.boolean().default(false),
      ordreAccueil: z.number().int().nullish(),
      brouillon: z.boolean().default(false),
      seo: seo(image),
    }),
});

const reflexions = defineCollection({
  loader: glob({ pattern: "**/*.mdoc", base: "./src/content/reflexions" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      date: z.coerce.date(),
      auteur: z.string().default("Jardin Public"),
      extrait: z.string(),
      image: z
        .object({
          image: image().nullish(),
          alt: z.string().default(""),
        })
        .nullish(),
      tags: z.array(z.string()).default([]),
      brouillon: z.boolean().default(false),
      seo: seo(image),
    }),
});

/** Singletons Keystatic (un fichier YAML chacun dans src/content/singletons/). */
const singleton = (nom: string) => glob({ pattern: `${nom}.yaml`, base: "./src/content/singletons" });

const accueil = defineCollection({
  loader: singleton("accueil"),
  schema: ({ image }) =>
    z.object({
      accroche: z.string().nullish(),
      manifeste: z.string(),
      services: z
        .array(
          z.object({
            titre: z.string(),
            slogan: z.string().nullish(),
            description: z.string().nullish(),
            prestations: z.array(z.string()).default([]),
          }),
        )
        .default([]),
      boutonServices: z.object({ libelle: z.string(), lien: z.string() }).nullish(),
      article: z
        .object({
          surtitre: z.string().nullish(),
          titre: z.string().nullish(),
          lien: z.string().nullish(),
          libelleBouton: z.string().nullish(),
          image: z.object({ image: image().nullish(), alt: z.string().default("") }).nullish(),
        })
        .nullish(),
      seo: seo(image),
    }),
});

const reglages = defineCollection({
  loader: singleton("reglages"),
  schema: z.object({
    descriptionParDefaut: z.string().nullish(),
    email: z.string().nullish(),
    linkedin: z.url().nullish(),
    appel: z
      .object({ titre: z.string().nullish(), bouton: z.string().nullish(), lien: z.string().nullish() })
      .nullish(),
    mentionEco: z.object({ texte: z.string().nullish(), lien: z.string().nullish() }).nullish(),
  }),
});

export const collections = { realisations, reflexions, accueil, reglages };
