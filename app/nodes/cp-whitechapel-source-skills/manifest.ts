import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-source-skills",
  name: "Whitechapel Source Skills",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How to use Whitechapel sources for usefulness and follow up questions.",
  links: {
    chronological: ["cp-modern-crime-overview"],
    teaching: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-police-techniques", "cp-whitechapel-press-rumours"],
    topic: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-police-techniques", "cp-whitechapel-press-rumours"],
  },
});
