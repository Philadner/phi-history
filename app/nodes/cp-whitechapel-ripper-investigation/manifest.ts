import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-ripper-investigation",
  name: "Ripper Investigation",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the police searched Whitechapel and questioned people to catch Jack the Ripper.",
  links: {
    chronological: ["cp-whitechapel-police-techniques"],
    teaching: ["cp-whitechapel-h-division", "cp-whitechapel-ripper-victims", "cp-whitechapel-police-techniques"],
    topic: ["cp-whitechapel-h-division", "cp-whitechapel-ripper-victims", "cp-whitechapel-police-techniques"],
  },
});
