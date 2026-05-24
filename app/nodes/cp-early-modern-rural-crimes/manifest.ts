import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-rural-crimes",
  name: "Rural Crimes and Enclosure",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How enclosure pushed poor people towards rural crime and poaching.",
  links: {
    chronological: ["cp-early-modern-smuggling"],
    teaching: ["cp-early-modern-towns-crime", "cp-early-modern-vagabonds", "cp-early-modern-smuggling"],
    topic: ["cp-early-modern-towns-crime", "cp-early-modern-vagabonds", "cp-early-modern-smuggling"],
  },
});
