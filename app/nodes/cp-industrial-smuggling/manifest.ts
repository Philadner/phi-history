import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-smuggling",
  name: "Industrial Smuggling",
  date: {
    label: "1700s-1800s",
    start: {
      year: 1700,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How high duties and weak enforcement made smuggling common in the 1700s and 1800s.",
  links: {
    chronological: ["cp-industrial-highway-robbery"],
    teaching: ["cp-early-modern-smuggling", "cp-industrial-poaching-black-act", "cp-industrial-highway-robbery"],
    topic: ["cp-early-modern-smuggling", "cp-industrial-poaching-black-act", "cp-industrial-highway-robbery"],
  },
});
