import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-tudor-religious-rollercoaster",
  name: "Tudor Religious Rollercoaster",
  date: {
    label: "1530s-1605",
    start: {
      year: 1530,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Tudor rulers kept changing England between Protestant and Catholic religion.",
  links: {
    chronological: ["cp-elizabeth-religious-settlement"],
    teaching: ["cp-henry-viii-reformation", "cp-elizabeth-religious-settlement", "cp-gunpowder-plot", "ee-catholics-protestants", "ee-catholic-challenge", "ee-religious-settlement"],
    topic: ["cp-henry-viii-reformation", "cp-elizabeth-religious-settlement", "cp-gunpowder-plot"],
  },
});
