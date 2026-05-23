import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "abolition-act",
  name: "Slavery Abolition Act",
  date: {
  label: "28 August 1833",
  start: {
    year: 1833,
    month: 8,
    day: 28
  }
},
  theme: "rights",
  summary: "Britain abolished slavery across most of its empire after decades of pressure.",
  links: {
    chronological: ["chartism"],
    teaching: ["chartism"],
    topic: ["haitian-revolution", "women-suffrage", "scramble-africa"],
  }
});
