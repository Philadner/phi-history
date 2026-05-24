import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-peabody-estate",
  name: "Peabody Estate",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Peabody Estate tried to improve housing, but still left many poor families behind.",
  links: {
    chronological: ["cp-whitechapel-immigration-tension"],
    teaching: ["cp-whitechapel-workhouse", "cp-whitechapel-housing-rookeries", "cp-whitechapel-immigration-tension"],
    topic: ["cp-whitechapel-workhouse", "cp-whitechapel-housing-rookeries", "cp-whitechapel-immigration-tension"],
  },
});
