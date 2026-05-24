import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-hate-crime",
  name: "Hate Crime",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How changes in law and attitudes made race crime and homophobic crime take on new meaning.",
  links: {
    chronological: ["cp-modern-new-crimes"],
    teaching: ["cp-whitechapel-immigration-tension", "cp-modern-terrorism", "cp-modern-new-crimes"],
    topic: ["cp-whitechapel-immigration-tension", "cp-modern-terrorism", "cp-modern-new-crimes"],
  },
});
