import { historyNodes } from "@/app/data/generated-node-registry";
import { topics } from "@/app/data/topics";
import type { HistoryNode, LinkMode } from "@/app/data/history-types";

export { historyNodes, topics };
export {
  formatHistoricalDate,
  type HistoricalDate,
  type HistoricalDatePart,
} from "@/app/data/history-types";
export type { HistoryNode, LinkMode, NodeLinks, Topic, TopicId } from "@/app/data/history-types";

export const nodeById = new Map(historyNodes.map((node) => [node.id, node]));
export const topicById = new Map(topics.map((topic) => [topic.id, topic]));

export function getNode(id: string) {
  return nodeById.get(id);
}

export function getLinkedNodes(node: HistoryNode, mode: LinkMode) {
  return node.links[mode]
    .map((id) => nodeById.get(id))
    .filter((linkedNode): linkedNode is HistoryNode => Boolean(linkedNode));
}
