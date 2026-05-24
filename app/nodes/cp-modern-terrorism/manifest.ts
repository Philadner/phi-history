import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-terrorism",
  name: "Modern Terrorism",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How terrorism changed from the Gunpowder Plot to the IRA, Al-Qaeda and ISIS.",
  links: {
    chronological: ["cp-modern-hate-crime"],
    teaching: ["cp-gunpowder-plot", "cp-modern-hate-crime", "cp-modern-specialist-policing"],
    topic: ["cp-gunpowder-plot", "cp-modern-hate-crime", "cp-modern-specialist-policing"],
  },
});
