import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-trials",
  name: "Saxon Trials",
  date: {
    label: "1000-1066",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Saxon communities decided guilt and innocence.",
  links: {
    chronological: ["cp-saxon-wergild"],
    teaching: ["cp-saxon-lawenforce", "cp-saxon-wergild", "cp-church-benefit-clergy"],
    topic: ["cp-saxon-lawenforce", "cp-saxon-wergild", "cp-church-benefit-clergy"],
  },
});
