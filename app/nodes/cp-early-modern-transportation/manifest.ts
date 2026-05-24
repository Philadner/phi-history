import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-transportation",
  name: "Transportation to North America",
  date: {
    label: "1600s",
    start: {
      year: 1600,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How transportation sent prisoners to North America as a punishment and deterrent.",
  links: {
    chronological: ["cp-early-modern-bloody-code"],
    teaching: ["cp-early-modern-prisons-bridewell", "cp-early-modern-vagabonds", "cp-early-modern-bloody-code"],
    topic: ["cp-early-modern-prisons-bridewell", "cp-early-modern-vagabonds", "cp-early-modern-bloody-code"],
  },
});
