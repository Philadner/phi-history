import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-church-sanctuary",
  name: "Church Sanctuary",
  date: {
    label: "1000-1500",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Sanctuary gave criminals protection inside a church for a limited time.",
  links: {
    chronological: ["cp-church-benefit-clergy"],
    teaching: ["cp-saxon-power", "cp-later-vagrancy", "cp-church-benefit-clergy"],
    topic: ["cp-saxon-power", "cp-later-vagrancy", "cp-church-benefit-clergy"],
  },
});
