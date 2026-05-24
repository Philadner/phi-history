import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-power",
  name: "Saxon Power Structure",
  date: {
    label: "1000-1066",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "A look at power in Anglo-Saxon England before 1066.",
  links: {
    chronological: ["cp-saxon-crime-types"],
    teaching: ["cp-saxon-overview", "cp-saxon-lawenforce", "cp-church-sanctuary"],
    topic: ["cp-saxon-overview", "cp-saxon-lawenforce", "cp-church-sanctuary"],
  },
});
