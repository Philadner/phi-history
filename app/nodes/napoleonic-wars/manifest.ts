import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "napoleonic-wars",
  name: "Napoleonic Wars",
  date: "1803-1815",
  theme: "war",
  summary: "Napoleon's empire spread reform and conflict across Europe before defeat at Waterloo.",
  position: { x: 730, y: 210 },
  links: {
    chronological: ["congress-vienna"],
    teaching: ["congress-vienna"],
    topic: ["french-revolution", "congress-vienna", "scramble-africa"],
  },
  page: {
    title: "Napoleonic Wars",
    hook: "A military explosion from revolutionary France into continental empire.",
    keyPoints: [
      "Napoleon combined military success with administrative reform.",
      "Conquest spread the Napoleonic Code and nationalist reactions.",
      "The wars ended with a conservative settlement at Vienna.",
    ],
    revisionPrompt:
      "Explain one way Napoleon preserved revolutionary change and one way he betrayed it.",
  },
});
