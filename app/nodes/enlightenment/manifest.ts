import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "enlightenment",
  name: "Enlightenment Ideas",
  date: "c. 1685-1815",
  theme: "revolution",
  summary: "Thinkers argued for reason, rights, consent, and limits on absolute power.",
  position: { x: 120, y: 150 },
  links: {
    chronological: ["american-revolution"],
    teaching: ["american-revolution"],
    topic: ["french-revolution", "chartism", "women-suffrage"],
  },
  page: {
    title: "Enlightenment Ideas",
    hook: "The intellectual toolkit behind several later political shocks.",
    keyPoints: [
      "Reason and evidence challenged inherited authority.",
      "Natural rights and consent became language people could use against rulers.",
      "Ideas spread through print, salons, pamphlets, and education.",
    ],
    revisionPrompt:
      "Explain how Enlightenment ideas could be both inspiring and threatening to eighteenth-century governments.",
  },
});
