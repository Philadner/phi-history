import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-witchcraft-accusations",
  name: "Rise in Witchcraft Accusations",
  date: {
    label: "1500-1700",
    start: {
      year: 1500,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why witchcraft accusations rose between 1500 and 1700.",
  links: {
    chronological: ["cp-witchcraft-beliefs-hopkins"],
    teaching: ["cp-early-modern-heresy-treason", "cp-early-modern-puritans", "cp-witchcraft-beliefs-hopkins"],
    topic: ["cp-early-modern-heresy-treason", "cp-early-modern-puritans", "cp-witchcraft-beliefs-hopkins"],
  },
});
