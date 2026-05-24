import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-press-rumours",
  name: "Press and Rumours",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How newspapers, rumours, and false witnesses made the Ripper case harder.",
  links: {
    chronological: ["cp-whitechapel-vigilance-committee"],
    teaching: ["cp-whitechapel-ripper-victims", "cp-whitechapel-ripper-investigation", "cp-whitechapel-vigilance-committee"],
    topic: ["cp-whitechapel-ripper-victims", "cp-whitechapel-ripper-investigation", "cp-whitechapel-vigilance-committee"],
  },
});
