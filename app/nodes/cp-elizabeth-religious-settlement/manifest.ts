import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-elizabeth-religious-settlement",
  name: "Elizabeth's Religious Settlement",
  date: {
    label: "1559",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Elizabeth I used compromise to calm religious conflict in 1559.",
  links: {
    chronological: ["cp-early-modern-rural-crimes"],
    teaching: ["cp-henry-viii-reformation", "cp-tudor-religious-rollercoaster", "cp-gunpowder-plot", "ee-religious-settlement", "ee-acts-of-supremacy-uniformity", "ee-middle-way"],
    topic: ["cp-henry-viii-reformation", "cp-tudor-religious-rollercoaster", "cp-gunpowder-plot"],
  },
});
