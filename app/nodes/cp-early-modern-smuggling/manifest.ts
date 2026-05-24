import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-smuggling",
  name: "Smuggling",
  date: {
    label: "1600s",
    start: {
      year: 1600,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How smuggling avoided import duties and became a social crime.",
  links: {
    chronological: ["cp-early-modern-law-enforcement"],
    teaching: ["cp-early-modern-towns-crime", "cp-early-modern-rural-crimes", "cp-early-modern-thief-takers", "ee-drake-spain", "ee-exploration-motives"],
    topic: ["cp-early-modern-towns-crime", "cp-early-modern-rural-crimes", "cp-early-modern-thief-takers"],
  },
});
