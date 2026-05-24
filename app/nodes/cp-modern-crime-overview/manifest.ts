import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-crime-overview",
  name: "Modern Crime Overview",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why reported crime rose in the modern period and why recorded crime is not the same as real crime.",
  links: {
    chronological: ["cp-modern-terrorism"],
    teaching: ["cp-early-modern-overview", "cp-industrial-overview", "cp-modern-new-crimes"],
    topic: ["cp-early-modern-overview", "cp-industrial-overview", "cp-modern-new-crimes"],
  },
});
