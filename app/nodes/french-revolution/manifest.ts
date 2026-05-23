import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "french-revolution",
  name: "French Revolution",
  date: {
  label: "5 May 1789 - 9 November 1799",
  start: {
    year: 1789,
    month: 5,
    day: 5
  },
  end: {
    year: 1799,
    month: 11,
    day: 9
  }
},
  theme: "revolution",
  summary: "Financial crisis, inequality, and political ideas produced a revolution with radical turns.",
  links: {
    chronological: ["haitian-revolution", "napoleonic-wars"],
    teaching: ["napoleonic-wars"],
    topic: ["enlightenment", "american-revolution", "chartism"],
  }
});
