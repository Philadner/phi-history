import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-specialist-policing",
  name: "Specialist Policing",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How the police developed specialist units for drugs, dogs, public order and terrorism.",
  links: {
    chronological: ["cp-modern-prisons-overview"],
    teaching: ["cp-modern-terrorism", "cp-modern-police-technology", "cp-modern-new-crimes"],
    topic: ["cp-modern-terrorism", "cp-modern-police-technology", "cp-modern-new-crimes"],
  },
});
