import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-derek-bentley",
  name: "Derek Bentley Case",
  date: {
    label: "1952-1998",
    start: {
      year: 1952,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Derek Bentley case helped change attitudes to the death penalty.",
  links: {
    chronological: [],
    teaching: ["cp-modern-death-penalty-debate", "cp-modern-conscientious-objectors", "cp-modern-prisons-overview"],
    topic: ["cp-modern-death-penalty-debate", "cp-modern-conscientious-objectors", "cp-modern-prisons-overview"],
  },
});
