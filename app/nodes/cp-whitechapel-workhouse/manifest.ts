import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-workhouse",
  name: "Whitechapel Workhouse",
  date: {
    label: "1870-1900",
    start: {
      year: 1870,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "The Whitechapel Workhouse and Casual Ward showed how harsh poor relief could be.",
  links: {
    chronological: ["cp-whitechapel-peabody-estate"],
    teaching: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-peabody-estate", "cp-whitechapel-source-skills", "ee-poverty-causes", "ee-poor-laws"],
    topic: ["cp-whitechapel-housing-rookeries", "cp-whitechapel-peabody-estate", "cp-whitechapel-source-skills"],
  },
});
