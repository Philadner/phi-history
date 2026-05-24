import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-overview",
  name: "Early Modern Overview",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "An overview of how crime and punishment changed and stayed the same from 1500 to 1700.",
  links: {
    chronological: ["cp-early-modern-towns-crime"],
    teaching: ["cp-early-modern-towns-crime", "cp-early-modern-vagabonds", "cp-early-modern-law-enforcement"],
    topic: ["cp-early-modern-towns-crime", "cp-early-modern-vagabonds", "cp-early-modern-law-enforcement"],
  },
});
