import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "scramble-africa",
  name: "Scramble for Africa",
  date: {
  label: "15 November 1884 - c. 1914",
  start: {
    year: 1884,
    month: 11,
    day: 15
  },
  end: {
    year: 1914
  }
},
  theme: "empire",
  summary: "European powers rapidly claimed African territories using industrial and military advantages.",
  links: {
    chronological: ["women-suffrage"],
    teaching: ["world-war-one"],
    topic: ["industrial-revolution", "railways", "congress-vienna", "world-war-one"],
  }
});
