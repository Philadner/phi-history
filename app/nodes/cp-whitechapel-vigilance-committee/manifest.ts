import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-whitechapel-vigilance-committee",
  name: "Whitechapel Vigilance Committee",
  date: {
    label: "1888",
    start: {
      year: 1888,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "George Lusk and the Whitechapel Vigilance Committee tried to catch the Ripper.",
  links: {
    chronological: ["cp-whitechapel-source-skills"],
    teaching: ["cp-whitechapel-press-rumours", "cp-whitechapel-h-division", "cp-whitechapel-source-skills"],
    topic: ["cp-whitechapel-press-rumours", "cp-whitechapel-h-division", "cp-whitechapel-source-skills"],
  },
});
