export type LinkMode = "chronological" | "teaching" | "topic";

export type TopicId =
  | "revolution"
  | "empire"
  | "industry"
  | "rights"
  | "war"
  | "crime-and-punishment"
  | "religion"
  | "elizabethan-england";

export type NodeLinks = Record<LinkMode, string[]>;

export type HistoricalDatePart = {
  year: number;
  month?: number;
  day?: number;
};

export type HistoricalDate = {
  label: string;
  start?: HistoricalDatePart;
  end?: HistoricalDatePart;
};

export type HistoryNode = {
  id: string;
  name: string;
  date: HistoricalDate;
  theme: TopicId;
  summary: string;
  links: NodeLinks;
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

export function formatHistoricalDate(date: HistoricalDate) {
  return date.label;
}
