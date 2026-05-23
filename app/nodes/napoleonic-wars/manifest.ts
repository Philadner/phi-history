import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "napoleonic-wars",
  name: "Napoleonic Wars",
  date: {
  label: "18 May 1803 - 20 November 1815",
  start: {
    year: 1803,
    month: 5,
    day: 18
  },
  end: {
    year: 1815,
    month: 11,
    day: 20
  }
},
  theme: "war",
  summary: "Napoleon's empire spread reform and conflict across Europe before defeat at Waterloo.",
  links: {
    chronological: ["congress-vienna"],
    teaching: ["congress-vienna"],
    topic: ["french-revolution", "congress-vienna", "scramble-africa"],
  }
});
