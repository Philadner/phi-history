import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "world-war-one",
  name: "First World War",
  date: "1914-1918",
  theme: "war",
  summary: "Alliances, empire, nationalism, and militarism erupted into global industrial war.",
  position: { x: 1430, y: 520 },
  links: {
    chronological: [],
    teaching: [],
    topic: ["scramble-africa", "women-suffrage", "railways", "napoleonic-wars"],
  },
  page: {
    title: "First World War",
    hook: "The map's pressures converge into a global conflict fought with industrial systems.",
    keyPoints: [
      "Long-term causes included alliances, imperial rivalry, arms races, and nationalism.",
      "Industrial technology shaped the scale and character of fighting.",
      "The war accelerated political and social change, including suffrage reform.",
    ],
    revisionPrompt:
      "Choose three earlier nodes and explain how each helps explain the First World War.",
  },
});
