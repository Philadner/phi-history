import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-overview",
  name: "Whitechapel Overview",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "An overview of Whitechapel as a poor East End district in the late nineteenth century.",
  links: {
    chronological: ["cp-whitechapel-housing-rookeries"],
    teaching: ["cp-industrial-overview", "cp-whitechapel-housing-rookeries", "cp-whitechapel-h-division"],
    topic: ["cp-industrial-overview", "cp-whitechapel-housing-rookeries", "cp-whitechapel-h-division"],
  },
});
