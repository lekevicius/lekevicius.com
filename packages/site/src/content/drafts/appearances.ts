import type { AppearanceData, StrapiBaseFields } from "../../lib/strapiTypes";

export const appearances: Omit<AppearanceData, keyof StrapiBaseFields>[] = [
  {
    date: "2026-04-18",
    publisher: "LRT",
    type: "Television",
    language: "Lithuanian",
    title:
      "Nuo reklamų iki kino aikštelės. Ar dirbtinis intelektas galės vadintis menininku?",
    description:
      "Kaip keičiasi operatoriaus, montažo režisieriaus ir reklamos kūrėjų darbas.",
    link: "https://www.lrt.lt/mediateka/irasas/2000670119/nuo-reklamu-iki-kino-aiksteles-ar-dirbtinis-intelektas-gales-vadintis-menininku",
  },
  {
    date: "2026-03-19",
    publisher: "LRT · Laba diena, Lietuva",
    type: "Television",
    language: "Lithuanian",
    title: "Senųjų technologijų sugrįžimas",
    description:
      "Kodėl vėl renkamės laidines ausines ir juostinius fotoaparatus?",
    link: "https://www.lrt.lt/mediateka/irasas/2000683107/specialistas-apie-senuju-technologiju-sugrizima-dabar-statuso-simbolis-laidines-ausines",
  },
  {
    date: "2026-02-10",
    publisher: "LRT · Labas rytas, Lietuva",
    type: "Television",
    language: "Lithuanian",
    title: "Skaitmeninis raštingumas ir dirbtinis intelektas",
    description:
      "Pokalbis su Ryšių reguliavimo tarnybos tarybos pirmininke Jūrate Šoviene.",
    link: "https://www.lrt.lt/mediateka/irasas/2000646012/labas-rytas-lietuva",
  },
  {
    date: "2025-09-22",
    publisher: "Tapk Geresniu",
    type: "Podcast",
    language: "Lithuanian",
    title: "TG101 · Ką patikime dirbtiniam intelektui?",
    description:
      "Apie balso klastotes, lietuvių kalbą ir įprotį prašyti pokalbių roboto galvoti už mus.",
    link: "https://tapkgeresniu.lt/laida/8lWquIRu-FA",
  },
];
