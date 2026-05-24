import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-bow-street-runners",
  name: "Bow Street Runners",
  date: {
    label: "1748-1785",
    start: {
      year: 1748,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Fielding brothers built a more organised way to catch criminals in London.",
  links: {
    chronological: ["cp-industrial-metropolitan-police"],
    teaching: ["cp-early-modern-thief-takers", "cp-industrial-metropolitan-police", "cp-industrial-policing-developments"],
    topic: ["cp-early-modern-thief-takers", "cp-industrial-metropolitan-police", "cp-industrial-policing-developments"],
  },
});
