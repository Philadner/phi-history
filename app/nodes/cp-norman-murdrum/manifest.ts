import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-murdrum",
  name: "Murdrum Fine",
  date: {
    label: "1066-1087",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the murdrum fine made local people responsible for Norman murders.",
  links: {
    chronological: ["cp-norman-forest-laws"],
    teaching: ["cp-saxon-lawenforce", "cp-norman-authority", "cp-norman-feudal-system"],
    topic: ["cp-saxon-lawenforce", "cp-norman-authority", "cp-norman-feudal-system"],
  },
});
