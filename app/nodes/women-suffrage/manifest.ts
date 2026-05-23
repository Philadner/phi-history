import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "women-suffrage",
  name: "Women's Suffrage",
  date: {
  label: "7 June 1866 - 2 July 1928",
  start: {
    year: 1866,
    month: 6,
    day: 7
  },
  end: {
    year: 1928,
    month: 7,
    day: 2
  }
},
  theme: "rights",
  summary: "Campaigners fought for women's right to vote through constitutional and militant tactics.",
  links: {
    chronological: ["world-war-one"],
    teaching: ["world-war-one"],
    topic: ["chartism", "abolition-act", "industrial-revolution", "world-war-one"],
  }
});
