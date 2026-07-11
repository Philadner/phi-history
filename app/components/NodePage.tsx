import Link from "next/link";
import type { ReactNode } from "react";
import {
  formatHistoricalDate,
  type HistoryNode,
  topicById,
} from "@/app/data/history-map";
import { NodeLinkedNodes } from "@/app/components/NodeDetailSections";
import { PageColorWipe } from "@/app/components/PageColorWipe";

type NodePageProps = {
  node: HistoryNode;
  title: string;
  hook: string;
  children?: ReactNode;
};

type NodeArticleProps = NodePageProps & {
  onNodeSelect?: (nodeId: string) => void;
};

export function NodeArticle({
  node,
  title,
  hook,
  children,
  onNodeSelect,
}: NodeArticleProps) {
  const topic = topicById.get(node.theme);

  return (
    <article className="node-article">
      <header>
        <p className="eyebrow" style={{ color: topic?.color }}>
          {topic?.name} / {formatHistoricalDate(node.date)}
        </p>
        <h1>{title}</h1>
        <p>{hook}</p>
      </header>

      {children}

      <NodeLinkedNodes node={node} onNodeSelect={onNodeSelect} />
    </article>
  );
}

export function NodePage({ node, title, hook, children }: NodePageProps) {
  const topic = topicById.get(node.theme);

  return (
    <main className="node-page">
      {topic ? <PageColorWipe nodeId={node.id} fallbackColor={topic.color} /> : null}

      <nav className="node-nav" aria-label="Node navigation">
        <Link href="/map">Back to map</Link>
      </nav>

      <NodeArticle node={node} title={title} hook={hook}>
        {children}
      </NodeArticle>
    </main>
  );
}
