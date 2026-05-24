import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-prostitution-alcohol-gangs",
  name: "Prostitution Alcohol and Gangs",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How prostitution, alcohol, and gangs added to violence in Whitechapel.",
  links: {
    chronological: ["cp-whitechapel-ripper-victims"],
    teaching: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-ripper-victims", "cp-whitechapel-h-division"],
    topic: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-ripper-victims", "cp-whitechapel-h-division"],
  },
});
