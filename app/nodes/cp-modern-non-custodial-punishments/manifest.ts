import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-non-custodial-punishments",
  name: "Non-custodial Punishments",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How probation, community service and other punishments kept offenders out of prison.",
  links: {
    chronological: ["cp-modern-death-penalty-debate"],
    teaching: ["cp-industrial-transportation-australia", "cp-modern-borstals-youth", "cp-modern-prison-problems"],
    topic: ["cp-industrial-transportation-australia", "cp-modern-borstals-youth", "cp-modern-prison-problems"],
  },
});
