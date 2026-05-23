import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "industrial-revolution",
  name: "Industrial Revolution",
  date: {
  label: "c. 1760 - 1840",
  start: {
    year: 1760
  },
  end: {
    year: 1840
  }
},
  theme: "industry",
  summary: "Mechanised production changed work, cities, class relations, and global power.",
  links: {
    chronological: ["chartism"],
    teaching: ["chartism"],
    topic: ["railways", "scramble-africa", "women-suffrage"],
  }
});
