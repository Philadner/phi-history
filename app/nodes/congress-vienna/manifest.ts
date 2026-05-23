import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "congress-vienna",
  name: "Congress of Vienna",
  date: "1814-1815",
  theme: "empire",
  summary: "European powers redrew the map after Napoleon and tried to restore stability.",
  position: { x: 910, y: 130 },
  links: {
    chronological: ["industrial-revolution"],
    teaching: ["industrial-revolution"],
    topic: ["napoleonic-wars", "scramble-africa"],
  },
  page: {
    title: "Congress of Vienna",
    hook: "Europe's attempt to put the revolutionary age back into a controlled box.",
    keyPoints: [
      "Great powers aimed for balance, legitimacy, and containment of France.",
      "The settlement restored monarchies while accepting some territorial change.",
      "It shaped nineteenth-century diplomacy and imperial competition.",
    ],
    revisionPrompt:
      "Why did European leaders care so much about balance of power after 1815?",
  },
});
