import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-bloody-code",
  name: "The Bloody Code",
  date: {
    label: "1688",
    start: {
      year: 1688,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the Bloody Code used harsh punishments to try to deter crime.",
  links: {
    chronological: ["cp-industrial-overview"],
    teaching: ["cp-early-modern-prisons-bridewell", "cp-early-modern-transportation", "cp-industrial-bloody-code-decline"],
    topic: ["cp-early-modern-prisons-bridewell", "cp-early-modern-transportation", "cp-industrial-bloody-code-decline"],
  },
});
