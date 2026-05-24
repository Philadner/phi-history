import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-overview",
  name: "Saxon Overview",
  date: {
  label: "1000-1066",
  start: {
    year: 1000,
    month: 1,
    day: 1
  }
},
  theme: "crime-and-punishment",
  summary: "An overview of crime and punishment in Anglo-Saxon England.",
  links: {
    chronological: ["cp-saxon-power"],
    teaching: ["cp-saxon-power", "cp-saxon-crime-types", "cp-saxon-lawenforce"],
    topic: ["cp-saxon-power", "cp-saxon-crime-types", "cp-saxon-lawenforce"],
  }
});
