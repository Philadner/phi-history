import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-housing-rookeries",
  name: "Housing and Rookeries",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How rookeries, lodging houses, and overcrowding shaped housing in Whitechapel.",
  links: {
    chronological: ["cp-whitechapel-workhouse"],
    teaching: ["cp-whitechapel-overview", "cp-whitechapel-workhouse", "cp-whitechapel-prostitution-alcohol-gangs"],
    topic: ["cp-whitechapel-overview", "cp-whitechapel-workhouse", "cp-whitechapel-prostitution-alcohol-gangs"],
  },
});
