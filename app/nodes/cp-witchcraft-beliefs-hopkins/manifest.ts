import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-witchcraft-beliefs-hopkins",
  name: "Witchcraft Beliefs and Hopkins",
  date: {
    label: "1645-1647",
    start: {
      year: 1645,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How beliefs in witches and Matthew Hopkins increased witch hunting in the 1640s.",
  links: {
    chronological: ["cp-early-modern-prisons-bridewell"],
    teaching: ["cp-witchcraft-accusations", "cp-early-modern-bloody-code", "cp-early-modern-puritans"],
    topic: ["cp-witchcraft-accusations", "cp-early-modern-bloody-code", "cp-early-modern-puritans"],
  },
});
