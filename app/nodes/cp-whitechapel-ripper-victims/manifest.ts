import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-ripper-victims",
  name: "Jack the Ripper Victims",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "The five victims of Jack the Ripper and the common factors that made them vulnerable.",
  links: {
    chronological: ["cp-whitechapel-ripper-investigation"],
    teaching: ["cp-whitechapel-prostitution-alcohol-gangs", "cp-whitechapel-ripper-investigation", "cp-whitechapel-press-rumours"],
    topic: ["cp-whitechapel-prostitution-alcohol-gangs", "cp-whitechapel-ripper-investigation", "cp-whitechapel-press-rumours"],
  },
});
