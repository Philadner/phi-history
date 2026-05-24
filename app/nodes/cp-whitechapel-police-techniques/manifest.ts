import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-police-techniques",
  name: "Police Techniques in Whitechapel",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "The methods the police used during the Ripper investigation.",
  links: {
    chronological: ["cp-whitechapel-press-rumours"],
    teaching: ["cp-industrial-policing-developments", "cp-whitechapel-ripper-investigation", "cp-modern-police-technology"],
    topic: ["cp-industrial-policing-developments", "cp-whitechapel-ripper-investigation", "cp-modern-police-technology"],
  },
});
