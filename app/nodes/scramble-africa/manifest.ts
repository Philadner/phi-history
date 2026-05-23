import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "scramble-africa",
  name: "Scramble for Africa",
  date: "c. 1881-1914",
  theme: "empire",
  summary: "European powers rapidly claimed African territories using industrial and military advantages.",
  position: { x: 970, y: 700 },
  links: {
    chronological: ["women-suffrage"],
    teaching: ["world-war-one"],
    topic: ["industrial-revolution", "railways", "congress-vienna", "world-war-one"],
  },
  page: {
    title: "Scramble for Africa",
    hook: "Industrial power, rivalry, and racist ideology turned into territorial conquest.",
    keyPoints: [
      "European powers sought resources, prestige, and strategic advantage.",
      "The Berlin Conference formalised rules among Europeans, not Africans.",
      "Imperial rivalry contributed to tensions before the First World War.",
    ],
    revisionPrompt: "Connect industrialisation to imperial expansion in three steps.",
  },
});
