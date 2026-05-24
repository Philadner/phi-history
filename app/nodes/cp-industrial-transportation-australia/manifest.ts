import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-transportation-australia",
  name: "Transportation to Australia",
  date: {
    label: "1780s-1868",
    start: {
      year: 1780,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Australia replaced America as the place Britain sent convicts.",
  links: {
    chronological: ["cp-whitechapel-overview"],
    teaching: ["cp-early-modern-transportation", "cp-industrial-tolpuddle-martyrs", "cp-modern-non-custodial-punishments"],
    topic: ["cp-early-modern-transportation", "cp-industrial-tolpuddle-martyrs", "cp-modern-non-custodial-punishments"],
  },
});
