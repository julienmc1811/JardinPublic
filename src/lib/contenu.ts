import { getCollection } from "astro:content";

/** Brouillons visibles en dev, exclus du build de prod. */
const publie = ({ data }: { data: { brouillon: boolean } }) => import.meta.env.DEV || !data.brouillon;

export async function getRealisations() {
  const items = await getCollection("realisations", publie);
  return items.sort((a, b) => b.data.annee - a.data.annee);
}

export async function getReflexions() {
  const items = await getCollection("reflexions", publie);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
