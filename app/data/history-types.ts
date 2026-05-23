export type LinkMode = "chronological" | "teaching" | "topic";

export type TopicId =
  | "revolution"
  | "empire"
  | "industry"
  | "rights"
  | "war";

export type NodeLinks = Record<LinkMode, string[]>;

export type HistoryNode = {
  id: string;
  name: string;
  date: string;
  theme: TopicId;
  summary: string;
  position: {
    x: number;
    y: number;
  };
  links: NodeLinks;
  page: {
    title: string;
    hook: string;
    keyPoints: string[];
    revisionPrompt: string;
  };
};

export type Topic = {
  id: TopicId;
  name: string;
  color: string;
  tint: string;
};

export function defineHistoryNode(node: HistoryNode) {
  return node;
}
