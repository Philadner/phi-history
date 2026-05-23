import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "american-revolution",
  name: "American Revolution",
  date: {
  label: "19 April 1775 - 3 September 1783",
  start: {
    year: 1775,
    month: 4,
    day: 19
  },
  end: {
    year: 1783,
    month: 9,
    day: 3
  }
},
  theme: "revolution",
  summary: "Colonies broke from Britain and turned Enlightenment language into a new republic.",
  links: {
    chronological: ["french-revolution"],
    teaching: ["french-revolution"],
    topic: ["enlightenment", "haitian-revolution"],
  }
});
