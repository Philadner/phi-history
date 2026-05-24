import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-police-commissioners",
  name: "Police Commissioners",
  date: {
    label: "1870-1888",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Henderson, Monro, and Warren struggled to improve policing in Whitechapel.",
  links: {
    chronological: ["cp-whitechapel-h-division"],
    teaching: ["cp-whitechapel-police-attitudes", "cp-whitechapel-h-division", "cp-whitechapel-ripper-investigation"],
    topic: ["cp-whitechapel-police-attitudes", "cp-whitechapel-h-division", "cp-whitechapel-ripper-investigation"],
  },
});
