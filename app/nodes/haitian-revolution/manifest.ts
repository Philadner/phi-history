import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "haitian-revolution",
  name: "Haitian Revolution",
  date: "1791-1804",
  theme: "rights",
  summary: "Enslaved people fought for freedom and created the first Black republic.",
  position: { x: 500, y: 360 },
  links: {
    chronological: ["napoleonic-wars"],
    teaching: ["abolition-act"],
    topic: ["american-revolution", "french-revolution", "abolition-act"],
  },
  page: {
    title: "Haitian Revolution",
    hook: "The most radical test of revolutionary rights in the Atlantic world.",
    keyPoints: [
      "It exposed contradictions in European claims about liberty.",
      "Leaders such as Toussaint Louverture navigated war, diplomacy, and emancipation.",
      "Its success terrified slaveholding societies and inspired abolitionists.",
    ],
    revisionPrompt:
      "How did the Haitian Revolution challenge the limits of revolutionary language?",
  },
});
