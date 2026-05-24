import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-metropolitan-police",
  name: "Metropolitan Police",
  date: {
    label: "1829",
    start: {
      year: 1829,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Robert Peel created the first uniformed police force in London in 1829.",
  links: {
    chronological: ["cp-industrial-policing-developments"],
    teaching: ["cp-industrial-bow-street-runners", "cp-industrial-robert-peel", "cp-whitechapel-h-division"],
    topic: ["cp-industrial-bow-street-runners", "cp-industrial-robert-peel", "cp-whitechapel-h-division"],
  },
});
