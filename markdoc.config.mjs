// Rendu côté site des blocs custom définis dans keystatic.config.ts.
// Les noms de tags doivent correspondre aux clés de `composants`.
import { defineMarkdocConfig, component, nodes } from "@astrojs/markdoc/config";

export default defineMarkdocConfig({
  nodes: {
    // pas de <article> imbriqué : la page fournit déjà le sien
    document: { ...nodes.document, render: null },
  },
  tags: {
    citation: {
      render: component("./src/components/markdoc/Citation.astro"),
      attributes: {
        auteur: { type: String },
        source: { type: String },
      },
    },
    encadre: {
      render: component("./src/components/markdoc/Encadre.astro"),
      attributes: {
        ton: { type: String, matches: ["note", "astuce", "attention"], default: "note" },
        titre: { type: String },
      },
    },
    chiffre: {
      render: component("./src/components/markdoc/Chiffre.astro"),
      selfClosing: true,
      attributes: {
        valeur: { type: String, required: true },
        legende: { type: String, required: true },
      },
    },
  },
});
