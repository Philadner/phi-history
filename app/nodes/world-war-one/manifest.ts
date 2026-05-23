import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "world-war-one",
  name: "First World War",
  date: {
  label: "28 July 1914 - 11 November 1918",
  start: {
    year: 1914,
    month: 7,
    day: 28
  },
  end: {
    year: 1918,
    month: 11,
    day: 11
  }
},
  theme: "war",
  summary: "Alliances, empire, nationalism, and militarism erupted into global industrial war.",
  links: {
    chronological: [],
    teaching: [],
    topic: ["scramble-africa", "women-suffrage", "railways", "napoleonic-wars"],
  }
});
