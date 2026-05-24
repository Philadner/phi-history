import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-industrial-robert-peel",
  name: "Robert Peel's Reforms",
  date: {
    label: "1823-1829",
    start: {
      year: 1823,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Robert Peel tried to make policing and punishment more fair and more humane.",
  links: {
    chronological: ["cp-industrial-elizabeth-fry-howard"],
    teaching: ["cp-industrial-metropolitan-police", "cp-industrial-bloody-code-decline", "cp-industrial-prison-reform"],
    topic: ["cp-industrial-metropolitan-police", "cp-industrial-bloody-code-decline", "cp-industrial-prison-reform"],
  },
});
