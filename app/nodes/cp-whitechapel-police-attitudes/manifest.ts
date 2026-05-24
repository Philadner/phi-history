import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-police-attitudes",
  name: "Attitudes to Police",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why many people in Whitechapel distrusted the police.",
  links: {
    chronological: ["cp-whitechapel-police-commissioners"],
    teaching: ["cp-industrial-metropolitan-police", "cp-whitechapel-police-commissioners", "cp-whitechapel-h-division"],
    topic: ["cp-industrial-metropolitan-police", "cp-whitechapel-police-commissioners", "cp-whitechapel-h-division"],
  },
});
