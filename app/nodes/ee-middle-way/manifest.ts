import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-middle-way",
  name: "The Middle Way",
  date: {
    label: "1559",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Elizabeth's attempt to create a compromise religion between Catholics and Protestants.",
  links: {
    chronological: ["ee-northern-earls-revolt"],
    teaching: ["ee-religious-settlement", "ee-elizabeth-strengths", "ee-support-for-settlement"],
    topic: ["ee-religious-settlement", "ee-elizabeth-strengths", "ee-support-for-settlement"],
  },
});
