import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-prisons-bridewell",
  name: "Early Prisons and Bridewell",
  date: {
    label: "1556",
    start: {
      year: 1556,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How early prisons and Bridewell were used to hold and punish offenders.",
  links: {
    chronological: ["cp-early-modern-transportation"],
    teaching: ["cp-early-modern-vagabonds", "cp-early-modern-transportation", "cp-early-modern-bloody-code"],
    topic: ["cp-early-modern-vagabonds", "cp-early-modern-transportation", "cp-early-modern-bloody-code"],
  },
});
