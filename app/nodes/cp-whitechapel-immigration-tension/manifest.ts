import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-immigration-tension",
  name: "Immigration and Tension",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Irish and Jewish immigration created tension in Whitechapel.",
  links: {
    chronological: ["cp-whitechapel-police-attitudes"],
    teaching: ["cp-gunpowder-plot", "cp-modern-hate-crime", "cp-whitechapel-police-attitudes"],
    topic: ["cp-gunpowder-plot", "cp-modern-hate-crime", "cp-whitechapel-police-attitudes"],
  },
});
