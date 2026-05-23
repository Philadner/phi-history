import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "railways",
  name: "Railway Expansion",
  date: "1830s-1870s",
  theme: "industry",
  summary: "Railways accelerated movement, communication, trade, warfare, and state control.",
  position: { x: 1160, y: 500 },
  links: {
    chronological: ["scramble-africa"],
    teaching: ["scramble-africa"],
    topic: ["industrial-revolution", "napoleonic-wars"],
  },
  page: {
    title: "Railway Expansion",
    hook: "A transport technology that compressed distance and changed what governments could do.",
    keyPoints: [
      "Railways moved goods and people faster and cheaper.",
      "They supported industrial growth by connecting coal, factories, ports, and markets.",
      "They also helped armies and empires project power inland.",
    ],
    revisionPrompt: "Give two reasons railways mattered beyond transport.",
  },
});
