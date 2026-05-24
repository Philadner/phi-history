import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-overview",
  name: "Industrial Era Overview",
  date: {
    label: "1700-1900",
    start: {
      year: 1700,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "An overview of how industrial change created new crime problems and changed punishment.",
  links: {
    chronological: ["cp-industrial-poaching-black-act"],
    teaching: ["cp-early-modern-overview", "cp-industrial-poaching-black-act", "cp-industrial-bow-street-runners"],
    topic: ["cp-early-modern-overview", "cp-industrial-poaching-black-act", "cp-industrial-bow-street-runners"],
  },
});
