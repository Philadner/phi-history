import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-crime-types",
  name: "Saxon Crime Types",
  date: {
    label: "1000-1066",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "The main crime types in Anglo-Saxon England.",
  links: {
    chronological: ["cp-saxon-lawenforce"],
    teaching: ["cp-saxon-overview", "cp-saxon-trials", "cp-saxon-punishments"],
    topic: ["cp-saxon-overview", "cp-saxon-trials", "cp-saxon-punishments"],
  },
});
