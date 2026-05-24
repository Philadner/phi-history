import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-poaching-black-act",
  name: "Poaching and the Black Act",
  date: {
    label: "1723-1823",
    start: {
      year: 1723,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How poaching was treated as a social crime and targeted by the Black Act.",
  links: {
    chronological: ["cp-industrial-smuggling"],
    teaching: ["cp-norman-forest-laws", "cp-early-modern-rural-crimes", "cp-industrial-smuggling"],
    topic: ["cp-norman-forest-laws", "cp-early-modern-rural-crimes", "cp-industrial-smuggling"],
  },
});
