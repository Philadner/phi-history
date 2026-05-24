import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-h-division",
  name: "H Division",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "What day to day policing looked like in Whitechapel in 1888.",
  links: {
    chronological: ["cp-whitechapel-prostitution-alcohol-gangs"],
    teaching: ["cp-industrial-metropolitan-police", "cp-whitechapel-police-attitudes", "cp-whitechapel-police-techniques"],
    topic: ["cp-industrial-metropolitan-police", "cp-whitechapel-police-attitudes", "cp-whitechapel-police-techniques"],
  },
});
