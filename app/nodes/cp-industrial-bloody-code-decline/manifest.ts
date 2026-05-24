import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-bloody-code-decline",
  name: "Decline of the Bloody Code",
  date: {
    label: "1700-1820s",
    start: {
      year: 1700,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why the Bloody Code lost support as people questioned harsh punishments.",
  links: {
    chronological: ["cp-industrial-robert-peel"],
    teaching: ["cp-early-modern-bloody-code", "cp-industrial-robert-peel", "cp-industrial-prison-reform"],
    topic: ["cp-early-modern-bloody-code", "cp-industrial-robert-peel", "cp-industrial-prison-reform"],
  },
});
