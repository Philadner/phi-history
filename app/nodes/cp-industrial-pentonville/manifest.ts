import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-pentonville",
  name: "Pentonville and Separate System",
  date: {
    label: "1842-1877",
    start: {
      year: 1842,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Pentonville used isolation and discipline to try to reform prisoners.",
  links: {
    chronological: ["cp-industrial-transportation-australia"],
    teaching: ["cp-industrial-prison-reform", "cp-modern-prisons-overview", "cp-modern-prison-problems"],
    topic: ["cp-industrial-prison-reform", "cp-modern-prisons-overview", "cp-modern-prison-problems"],
  },
});
