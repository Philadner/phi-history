import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-law-enforcement",
  name: "Early Modern Law Enforcement",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How communities enforced the law without an official police force.",
  links: {
    chronological: ["cp-early-modern-thief-takers"],
    teaching: ["cp-saxon-lawenforce", "cp-later-henry-ii-reforms", "cp-early-modern-thief-takers"],
    topic: ["cp-saxon-lawenforce", "cp-later-henry-ii-reforms", "cp-early-modern-thief-takers"],
  },
});
