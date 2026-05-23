import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "congress-vienna",
  name: "Congress of Vienna",
  date: {
  label: "18 September 1814 - 9 June 1815",
  start: {
    year: 1814,
    month: 9,
    day: 18
  },
  end: {
    year: 1815,
    month: 6,
    day: 9
  }
},
  theme: "empire",
  summary: "European powers redrew the map after Napoleon and tried to restore stability.",
  links: {
    chronological: ["industrial-revolution"],
    teaching: ["industrial-revolution"],
    topic: ["napoleonic-wars", "scramble-africa"],
  }
});
