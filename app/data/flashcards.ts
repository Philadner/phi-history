import { flashcardSeeds } from "@/app/data/generated-flashcard-registry";
import { nodeById, topicById } from "@/app/data/history-map";

export type FlashcardStatus = "known" | "revise";

export type FlashcardProgress = {
  checkedAt: number;
  nodeId: string;
  status: FlashcardStatus;
};

export type FlashcardSeed = {
  id: string;
  nodeId: string;
  question: string;
  answer: string;
};

export type Flashcard = FlashcardSeed & {
  nodeName: string;
  topicName: string;
  topicColor: string;
};

const flashcardSeedsById = new Map(flashcardSeeds.map((card) => [card.id, card]));
const flashcardIdsByNodeId = new Map<string, string[]>();

flashcardSeeds.forEach((card) => {
  const existing = flashcardIdsByNodeId.get(card.nodeId) ?? [];
  existing.push(card.id);
  flashcardIdsByNodeId.set(card.nodeId, existing);
});

function getTopicMeta(nodeId: string) {
  const node = nodeById.get(nodeId);
  const topic = node ? topicById.get(node.theme) : null;

  return {
    nodeName: node?.name ?? nodeId,
    topicName: topic?.name ?? "History",
    topicColor: topic?.color ?? "gold",
  };
}

export function getFlashcardNodeId(cardId: string) {
  const separatorIndex = cardId.lastIndexOf(":");

  return separatorIndex === -1 ? cardId : cardId.slice(0, separatorIndex);
}

export function getNodeFlashcardIds(nodeId: string) {
  return flashcardIdsByNodeId.get(nodeId) ?? [];
}

export function getFlashcardsForNode(nodeId: string) {
  return getFlashcardsByIds(getNodeFlashcardIds(nodeId));
}

export function getFlashcardById(cardId: string) {
  const seed = flashcardSeedsById.get(cardId);
  if (!seed) {
    return null;
  }

  return {
    ...seed,
    ...getTopicMeta(seed.nodeId),
  };
}

export function getFlashcardsByIds(cardIds: string[]) {
  return cardIds
    .map((cardId) => getFlashcardById(cardId))
    .filter((card): card is Flashcard => Boolean(card));
}

export function getDemoFlashcards(limit: number) {
  return getFlashcardsByIds(flashcardSeeds.slice(0, limit).map((card) => card.id));
}

export function getFlashcardCount() {
  return flashcardSeeds.length;
}

export function getFreshFlashcardIds() {
  return flashcardSeeds.map((card) => card.id);
}
