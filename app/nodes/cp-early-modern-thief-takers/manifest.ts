import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-thief-takers",
  name: "Thief Takers",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How thief takers were paid to catch criminals, but could be corrupted.",
  links: {
    chronological: ["cp-early-modern-puritans"],
    teaching: ["cp-early-modern-law-enforcement", "cp-early-modern-smuggling", "cp-gunpowder-plot"],
    topic: ["cp-early-modern-law-enforcement", "cp-early-modern-smuggling", "cp-gunpowder-plot"],
  },
});
