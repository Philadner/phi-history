import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "enlightenment",
  name: "Enlightenment Ideas",
  date: {
  label: "c. 1685 - 1815",
  start: {
    year: 1685
  },
  end: {
    year: 1815
  }
},
  theme: "revolution",
  summary: "Thinkers argued for reason, rights, consent, and limits on absolute power.",
  links: {
    chronological: ["american-revolution"],
    teaching: ["american-revolution"],
    topic: ["french-revolution", "chartism", "women-suffrage"],
  }
});
