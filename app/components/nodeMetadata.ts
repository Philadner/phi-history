import type { HistoryNode } from "@/app/data/history-types";

export function nodeMetadata(node: HistoryNode) {
  return {
    title: `${node.name} | Phi History`,
    description: node.summary,
  };
}
