import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-highway-robbery",
  name: "Highway Robbery",
  date: {
    label: "1700s",
    start: {
      year: 1700,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why highway robbery grew with better roads and then declined as travel, banking, and policing improved.",
  links: {
    chronological: ["cp-industrial-tolpuddle-martyrs"],
    teaching: ["cp-industrial-smuggling", "cp-industrial-bow-street-runners", "cp-industrial-metropolitan-police"],
    topic: ["cp-industrial-smuggling", "cp-industrial-bow-street-runners", "cp-industrial-metropolitan-police"],
  },
});
