import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-new-crimes",
  name: "New Modern Crimes",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How drugs, cybercrime and changes in social attitudes created new modern crimes.",
  links: {
    chronological: ["cp-modern-conscientious-objectors"],
    teaching: ["cp-modern-crime-overview", "cp-modern-hate-crime", "cp-modern-police-technology"],
    topic: ["cp-modern-crime-overview", "cp-modern-hate-crime", "cp-modern-police-technology"],
  },
});
