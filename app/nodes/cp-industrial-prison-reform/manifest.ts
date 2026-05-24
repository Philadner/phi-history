import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-prison-reform",
  name: "Industrial Prison Reform",
  date: {
    label: "1823-1900",
    start: {
      year: 1823,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How prison reform changed gaols into places meant to reform criminals.",
  links: {
    chronological: ["cp-industrial-pentonville"],
    teaching: ["cp-industrial-bloody-code-decline", "cp-industrial-elizabeth-fry-howard", "cp-industrial-pentonville"],
    topic: ["cp-industrial-bloody-code-decline", "cp-industrial-elizabeth-fry-howard", "cp-industrial-pentonville"],
  },
});
