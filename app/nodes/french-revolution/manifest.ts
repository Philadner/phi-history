import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "french-revolution",
  name: "French Revolution",
  date: "1789-1799",
  theme: "revolution",
  summary: "Financial crisis, inequality, and political ideas produced a revolution with radical turns.",
  position: { x: 520, y: 160 },
  links: {
    chronological: ["haitian-revolution", "napoleonic-wars"],
    teaching: ["napoleonic-wars"],
    topic: ["enlightenment", "american-revolution", "chartism"],
  },
  page: {
    title: "French Revolution",
    hook: "A revolution that remade France and sent political shockwaves across Europe.",
    keyPoints: [
      "The Estates-General exposed tensions between privilege and representation.",
      "The revolution moved through constitutional, republican, and terror phases.",
      "Napoleon rose from the instability and exported many reforms by conquest.",
    ],
    revisionPrompt:
      "Was the French Revolution driven more by ideas, social inequality, or financial crisis?",
  },
});
