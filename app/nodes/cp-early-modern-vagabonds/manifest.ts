import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-vagabonds",
  name: "Vagabonds and Vagrants",
  date: {
    label: "1547-1597",
    start: {
      year: 1547,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How population growth, falling wages, and harsh laws changed attitudes to vagabonds.",
  links: {
    chronological: ["cp-early-modern-heresy-treason"],
    teaching: ["cp-early-modern-overview", "cp-early-modern-towns-crime", "cp-early-modern-prisons-bridewell", "ee-poverty-causes", "ee-deserving-idle-poor", "ee-poor-laws"],
    topic: ["cp-early-modern-overview", "cp-early-modern-towns-crime", "cp-early-modern-prisons-bridewell"],
  },
});
