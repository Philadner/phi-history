import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-castles",
  name: "Norman Castles",
  date: {
    label: "1066-1087",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Norman castles helped William control England after 1066.",
  links: {
    chronological: ["cp-norman-feudal-system"],
    teaching: ["cp-norman-authority", "cp-norman-feudal-system", "cp-norman-murdrum"],
    topic: ["cp-norman-authority", "cp-norman-feudal-system", "cp-norman-murdrum"],
  },
});
