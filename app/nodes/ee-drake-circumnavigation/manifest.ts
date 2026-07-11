import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-drake-circumnavigation",
  name: "Drake Circumnavigation",
  date: {
    label: "1577-1580",
    start: {
      year: 1577,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Drake sailed around the world and attacked Spanish wealth.",
  links: {
    chronological: ["ee-drake-significance"],
    teaching: ["ee-drake-significance", "ee-drake-spain", "ee-exploration-motives", "cp-early-modern-smuggling"],
    topic: ["ee-drake-significance", "ee-drake-spain", "ee-exploration-motives", "ee-exploration-technology"],
  },
});
