import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-borstals-youth",
  name: "Borstals and Youth Justice",
  date: {
    label: "1902-present",
    start: {
      year: 1902,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How borstals and other youth punishments tried to reform young offenders.",
  links: {
    chronological: ["cp-modern-non-custodial-punishments"],
    teaching: ["cp-modern-prisons-overview", "cp-modern-non-custodial-punishments", "cp-modern-prison-problems"],
    topic: ["cp-modern-prisons-overview", "cp-modern-non-custodial-punishments", "cp-modern-prison-problems"],
  },
});
