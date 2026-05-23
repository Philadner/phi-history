import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "railways",
  name: "Railway Expansion",
  date: {
  label: "15 September 1830 - c. 1870s",
  start: {
    year: 1830,
    month: 9,
    day: 15
  },
  end: {
    year: 1879
  }
},
  theme: "industry",
  summary: "Railways accelerated movement, communication, trade, warfare, and state control.",
  links: {
    chronological: ["scramble-africa"],
    teaching: ["scramble-africa"],
    topic: ["industrial-revolution", "napoleonic-wars"],
  }
});
