import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-puritans",
  name: "Puritan Moral Laws",
  date: {
    label: "1649-1660",
    start: {
      year: 1649,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Cromwell and the Puritans made everyday life more strict during the Civil War years.",
  links: {
    chronological: ["cp-gunpowder-plot"],
    teaching: ["cp-tudor-religious-rollercoaster", "cp-early-modern-heresy-treason", "cp-witchcraft-accusations"],
    topic: ["cp-tudor-religious-rollercoaster", "cp-early-modern-heresy-treason", "cp-witchcraft-accusations"],
  },
});
