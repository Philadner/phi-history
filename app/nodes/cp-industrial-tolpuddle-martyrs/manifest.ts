import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-tolpuddle-martyrs",
  name: "Tolpuddle Martyrs",
  date: {
    label: "1834",
    start: {
      year: 1834,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Tolpuddle Martyrs were punished for supporting a union and why people campaigned for them.",
  links: {
    chronological: ["cp-industrial-bow-street-runners"],
    teaching: ["cp-norman-trial-combat-outlaws", "cp-modern-conscientious-objectors", "cp-industrial-transportation-australia"],
    topic: ["cp-norman-trial-combat-outlaws", "cp-modern-conscientious-objectors", "cp-industrial-transportation-australia"],
  },
});
