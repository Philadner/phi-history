import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-exploration-motives",
  name: "Motives for Exploration",
  date: {
    label: "1570-1603",
    start: {
      year: 1570,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Elizabethans explored overseas.",
  links: {
    chronological: ["ee-exploration-technology"],
    teaching: ["ee-exploration-technology", "ee-drake-circumnavigation", "ee-raleigh-roanoke", "cp-early-modern-smuggling", "cp-industrial-smuggling"],
    topic: ["ee-exploration-technology", "ee-drake-circumnavigation", "ee-raleigh-roanoke"],
  },
});
