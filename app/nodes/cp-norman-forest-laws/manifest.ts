import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-forest-laws",
  name: "Norman Forest Laws",
  date: {
    label: "1066-1087",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Norman forest laws made hunting in royal forests a harsh social crime.",
  links: {
    chronological: ["cp-norman-trial-combat-outlaws"],
    teaching: ["cp-norman-authority", "cp-norman-murdrum", "cp-norman-trial-combat-outlaws"],
    topic: ["cp-norman-authority", "cp-norman-murdrum", "cp-norman-trial-combat-outlaws"],
  },
});
