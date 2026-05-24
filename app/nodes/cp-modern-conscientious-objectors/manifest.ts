import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-conscientious-objectors",
  name: "Conscientious Objectors",
  date: {
    label: "1916-1918",
    start: {
      year: 1916,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why some men refused to fight in WW1 and why the state treated them harshly.",
  links: {
    chronological: ["cp-modern-community-policing"],
    teaching: ["cp-industrial-tolpuddle-martyrs", "cp-modern-death-penalty-debate", "cp-modern-non-custodial-punishments"],
    topic: ["cp-industrial-tolpuddle-martyrs", "cp-modern-death-penalty-debate", "cp-modern-non-custodial-punishments"],
  },
});
