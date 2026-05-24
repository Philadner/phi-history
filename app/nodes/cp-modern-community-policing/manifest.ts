import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-community-policing",
  name: "Community Policing",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How modern police work with local people to prevent crime and reduce fear.",
  links: {
    chronological: ["cp-modern-police-technology"],
    teaching: ["cp-saxon-lawenforce", "cp-whitechapel-h-division", "cp-modern-police-technology"],
    topic: ["cp-saxon-lawenforce", "cp-whitechapel-h-division", "cp-modern-police-technology"],
  },
});
