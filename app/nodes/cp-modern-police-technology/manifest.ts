import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-police-technology",
  name: "Modern Police Technology",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How science and technology changed policing from bicycles to DNA and ANPR.",
  links: {
    chronological: ["cp-modern-specialist-policing"],
    teaching: ["cp-industrial-policing-developments", "cp-whitechapel-police-techniques", "cp-modern-specialist-policing"],
    topic: ["cp-industrial-policing-developments", "cp-whitechapel-police-techniques", "cp-modern-specialist-policing"],
  },
});
