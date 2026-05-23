import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "haitian-revolution",
  name: "Haitian Revolution",
  date: {
  label: "22 August 1791 - 1 January 1804",
  start: {
    year: 1791,
    month: 8,
    day: 22
  },
  end: {
    year: 1804,
    month: 1,
    day: 1
  }
},
  theme: "rights",
  summary: "Enslaved people fought for freedom and created the first Black republic.",
  links: {
    chronological: ["napoleonic-wars"],
    teaching: ["abolition-act"],
    topic: ["american-revolution", "french-revolution", "abolition-act"],
  }
});
