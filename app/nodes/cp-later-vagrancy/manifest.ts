import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-later-vagrancy",
  name: "Later Medieval Vagrancy",
  date: {
    label: "1349-1500",
    start: {
      year: 1349,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Black Death and new laws changed the treatment of beggars and vagabonds.",
  links: {
    chronological: ["cp-church-sanctuary"],
    teaching: ["cp-norman-forest-laws", "cp-later-henry-ii-reforms", "cp-church-sanctuary", "ee-deserving-idle-poor", "ee-poor-laws"],
    topic: ["cp-norman-forest-laws", "cp-later-henry-ii-reforms", "cp-church-sanctuary"],
  },
});
