import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "women-suffrage",
  name: "Women's Suffrage",
  date: "1860s-1928",
  theme: "rights",
  summary: "Campaigners fought for women's right to vote through constitutional and militant tactics.",
  position: { x: 1280, y: 710 },
  links: {
    chronological: ["world-war-one"],
    teaching: ["world-war-one"],
    topic: ["chartism", "abolition-act", "industrial-revolution", "world-war-one"],
  },
  page: {
    title: "Women's Suffrage",
    hook: "A long campaign over citizenship, gender, work, and political power.",
    keyPoints: [
      "Suffragists and suffragettes used different tactics toward the same broad aim.",
      "Arguments drew on rights, contribution to society, and democratic fairness.",
      "The First World War changed public debates, but did not single-handedly cause reform.",
    ],
    revisionPrompt: "How far did war work change the argument for women's suffrage?",
  },
});
