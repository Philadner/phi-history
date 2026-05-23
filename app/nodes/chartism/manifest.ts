import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "chartism",
  name: "Chartism",
  date: "1838-1857",
  theme: "rights",
  summary: "Working-class campaigners demanded political reform through the People's Charter.",
  position: { x: 1110, y: 290 },
  links: {
    chronological: ["railways", "abolition-act"],
    teaching: ["women-suffrage"],
    topic: ["enlightenment", "french-revolution", "industrial-revolution", "women-suffrage"],
  },
  page: {
    title: "Chartism",
    hook: "Industrial society asking who deserved a political voice.",
    keyPoints: [
      "Chartists demanded votes for men, secret ballots, and fairer representation.",
      "Petitions and mass meetings showed organised working-class pressure.",
      "Many demands were rejected at the time but achieved later.",
    ],
    revisionPrompt:
      "Why might industrial workers have linked economic hardship to voting reform?",
  },
});
