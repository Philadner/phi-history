import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-later-henry-ii-reforms",
  name: "Henry II Legal Reforms",
  date: {
    label: "1154-1189",
    start: {
      year: 1154,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Henry II increased royal control by changing courts, prisons and local policing.",
  links: {
    chronological: ["cp-later-vagrancy"],
    teaching: ["cp-norman-authority", "cp-norman-trial-combat-outlaws", "cp-later-vagrancy"],
    topic: ["cp-norman-authority", "cp-norman-trial-combat-outlaws", "cp-later-vagrancy"],
  },
});
