import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-policing-developments",
  name: "Policing Developments",
  date: {
    label: "1856-1869",
    start: {
      year: 1856,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How police forces became more professional across England and Wales after 1856.",
  links: {
    chronological: ["cp-industrial-bloody-code-decline"],
    teaching: ["cp-industrial-metropolitan-police", "cp-modern-police-technology", "cp-whitechapel-police-techniques"],
    topic: ["cp-industrial-metropolitan-police", "cp-modern-police-technology", "cp-whitechapel-police-techniques"],
  },
});
