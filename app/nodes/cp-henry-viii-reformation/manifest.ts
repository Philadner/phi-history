import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-henry-viii-reformation",
  name: "Henry VIII and Reformation",
  date: {
    label: "1529-1537",
    start: {
      year: 1529,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Henry VIII broke with Rome and created the Church of England.",
  links: {
    chronological: ["cp-tudor-religious-rollercoaster"],
    teaching: ["cp-early-modern-heresy-treason", "cp-tudor-religious-rollercoaster", "cp-elizabeth-religious-settlement", "ee-catholics-protestants", "ee-religious-settlement"],
    topic: ["cp-early-modern-heresy-treason", "cp-tudor-religious-rollercoaster", "cp-elizabeth-religious-settlement"],
  },
});
