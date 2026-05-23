import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "american-revolution",
  name: "American Revolution",
  date: "1775-1783",
  theme: "revolution",
  summary: "Colonies broke from Britain and turned Enlightenment language into a new republic.",
  position: { x: 310, y: 120 },
  links: {
    chronological: ["french-revolution"],
    teaching: ["french-revolution"],
    topic: ["enlightenment", "haitian-revolution"],
  },
  page: {
    title: "American Revolution",
    hook: "A colonial rebellion that became a working example of republican government.",
    keyPoints: [
      "Taxation and representation were core flashpoints.",
      "The Declaration of Independence framed rebellion around rights.",
      "Its success made later revolutionaries believe change was possible.",
    ],
    revisionPrompt:
      "Compare the American Revolution's causes with one later revolution on the map.",
  },
});
