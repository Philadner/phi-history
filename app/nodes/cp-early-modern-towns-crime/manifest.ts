import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-towns-crime",
  name: "Towns and Crime",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How bigger towns created more chances for theft, fraud, and other crimes.",
  links: {
    chronological: ["cp-early-modern-vagabonds"],
    teaching: ["cp-early-modern-overview", "cp-early-modern-vagabonds", "cp-early-modern-smuggling"],
    topic: ["cp-early-modern-overview", "cp-early-modern-vagabonds", "cp-early-modern-smuggling"],
  },
});
