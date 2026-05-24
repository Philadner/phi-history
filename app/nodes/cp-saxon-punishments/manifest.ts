import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-punishments",
  name: "Saxon Punishments",
  date: {
  label: "1000-1066",
  start: {
    year: 1000,
    month: 1,
    day: 1
  }
},
  theme: "crime-and-punishment",
  summary: "An overview of punishment in Anglo-Saxon England.",
  links: {
    chronological: ["cp-1066-turning-point"],
    teaching: ["cp-saxon-crime-types", "cp-saxon-trials", "cp-saxon-wergild"],
    topic: ["cp-saxon-crime-types", "cp-saxon-trials", "cp-saxon-wergild"],
  }
});
