import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-death-penalty-debate",
  name: "Death Penalty Debate",
  date: {
    label: "1900-1969",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why people argued for and against capital punishment and how it was abolished.",
  links: {
    chronological: ["cp-modern-derek-bentley"],
    teaching: ["cp-industrial-bloody-code-decline", "cp-modern-derek-bentley", "cp-modern-prisons-overview"],
    topic: ["cp-industrial-bloody-code-decline", "cp-modern-derek-bentley", "cp-modern-prisons-overview"],
  },
});
