import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "industrial-revolution",
  name: "Industrial Revolution",
  date: "c. 1760-1840",
  theme: "industry",
  summary: "Mechanised production changed work, cities, class relations, and global power.",
  position: { x: 900, y: 360 },
  links: {
    chronological: ["chartism"],
    teaching: ["chartism"],
    topic: ["railways", "scramble-africa", "women-suffrage"],
  },
  page: {
    title: "Industrial Revolution",
    hook: "The economic engine behind many nineteenth-century social and imperial changes.",
    keyPoints: [
      "Factories reorganised labour around machines and wage work.",
      "Urbanisation created new public health, housing, and class problems.",
      "Industrial power gave states new military and imperial capacity.",
    ],
    revisionPrompt:
      "Make a chain of consequences from factory production to one political movement.",
  },
});
