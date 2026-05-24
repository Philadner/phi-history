import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-church-benefit-clergy",
  name: "Benefit of Clergy",
  date: {
    label: "1000-1500",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Benefit of clergy showed the Church had its own courts and lighter punishments.",
  links: {
    chronological: ["cp-early-modern-overview"],
    teaching: ["cp-church-sanctuary", "cp-saxon-trials", "cp-later-henry-ii-reforms"],
    topic: ["cp-church-sanctuary", "cp-saxon-trials", "cp-later-henry-ii-reforms"],
  },
});
