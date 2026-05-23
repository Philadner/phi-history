import Link from "next/link";
import type { ReactNode } from "react";
import { type HistoryNode, topicById } from "@/app/data/history-map";
import { NodeDetailSections } from "@/app/components/NodeDetailSections";
import { PageColorWipe } from "@/app/components/PageColorWipe";

type NodePageProps = {
  node: HistoryNode;
  children?: ReactNode;
};

export function NodePage({ node, children }: NodePageProps) {
  const topic = topicById.get(node.theme);

  return (
    <main className="node-page">
      {topic ? <PageColorWipe nodeId={node.id} fallbackColor={topic.color} /> : null}

      <nav className="node-nav" aria-label="Node navigation">
        <Link href="/">Back to map</Link>
      </nav>

      <article className="node-article">
        <header>
          <p className="eyebrow" style={{ color: topic?.color }}>
            {topic?.name} / {node.date}
          </p>
          <h1>{node.page.title}</h1>
          <p>{node.page.hook}</p>
        </header>

        <NodeDetailSections node={node}>{children}</NodeDetailSections>
      </article>
    </main>
  );
}
