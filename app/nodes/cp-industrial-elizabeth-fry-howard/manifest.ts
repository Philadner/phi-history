import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-elizabeth-fry-howard",
  name: "Elizabeth Fry and John Howard",
  date: {
    label: "1777-1823",
    start: {
      year: 1777,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How John Howard and Elizabeth Fry exposed bad prisons and pushed for reform.",
  links: {
    chronological: ["cp-industrial-prison-reform"],
    teaching: ["cp-industrial-robert-peel", "cp-industrial-prison-reform", "cp-industrial-pentonville"],
    topic: ["cp-industrial-robert-peel", "cp-industrial-prison-reform", "cp-industrial-pentonville"],
  },
});
