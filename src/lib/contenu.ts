import { getCollection, getEntry } from "astro:content";

/** Brouillons visibles en dev, exclus du build de prod. */
const publie = ({ data }: { data: { brouillon: boolean } }) => import.meta.env.DEV || !data.brouillon;

export async function getRealisations() {
  const items = await getCollection("realisations", publie);
  return items.sort((a, b) => (b.data.annee ?? 0) - (a.data.annee ?? 0));
}

export async function getReflexions() {
  const items = await getCollection("reflexions", publie);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Réalisations mises en avant sur l'accueil, triées par « ordre sur l'accueil » puis par titre. */
export async function getRealisationsAccueil() {
  const items = await getCollection("realisations", (e) => publie(e) && e.data.misEnAvant);
  return items.sort(
    (a, b) =>
      (a.data.ordreAccueil ?? Infinity) - (b.data.ordreAccueil ?? Infinity) ||
      a.data.titre.localeCompare(b.data.titre, "fr"),
  );
}

export async function getAccueil() {
  const entree = await getEntry("accueil", "accueil");
  if (!entree) throw new Error("Contenu manquant : src/content/singletons/accueil.yaml");
  return entree.data;
}

export async function getReglages() {
  return (await getEntry("reglages", "reglages"))?.data;
}
