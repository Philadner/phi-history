import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "abolition-act",
  name: "Slavery Abolition Act",
  date: "1833",
  theme: "rights",
  summary: "Britain abolished slavery across most of its empire after decades of pressure.",
  position: { x: 720, y: 520 },
  links: {
    chronological: ["chartism"],
    teaching: ["chartism"],
    topic: ["haitian-revolution", "women-suffrage", "scramble-africa"],
  },
  page: {
    title: "Slavery Abolition Act",
    hook: "A legal victory shaped by resistance, campaigning, economics, and empire.",
    keyPoints: [
      "Abolition was pushed by enslaved resistance and organised campaigners.",
      "The act compensated enslavers, not formerly enslaved people.",
      "Freedom remained constrained through apprenticeship and colonial power.",
    ],
    revisionPrompt:
      "Why is abolition hard to explain using only the actions of Parliament?",
  },
});
