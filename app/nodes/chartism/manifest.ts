import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "chartism",
  name: "Chartism",
  date: {
  label: "8 May 1838 - 10 April 1848",
  start: {
    year: 1838,
    month: 5,
    day: 8
  },
  end: {
    year: 1848,
    month: 4,
    day: 10
  }
},
  theme: "rights",
  summary: "Working-class campaigners demanded political reform through the People's Charter.",
  links: {
    chronological: ["railways", "abolition-act"],
    teaching: ["women-suffrage"],
    topic: ["enlightenment", "french-revolution", "industrial-revolution", "women-suffrage"],
  }
});
