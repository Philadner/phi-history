import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-lawenforce",
  name: "Saxon Law Enforcement",
  date: {
    label: "1000-1066",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "An overview of law enforcement in Anglo-Saxon England.",
  links: {
    chronological: ["cp-saxon-trials"],
    teaching: ["cp-saxon-overview", "cp-saxon-crime-types", "cp-saxon-trials"],
    topic: ["cp-saxon-overview", "cp-saxon-crime-types", "cp-saxon-trials"],
  },
});
