"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import {
  formatHistoricalDate,
  getLinkedNodes,
  type HistoryNode,
  type LinkMode,
  topicById,
} from "@/app/data/history-map";

const linkModes: LinkMode[] = ["chronological", "teaching", "topic"];

const linkTitles: Record<LinkMode, string> = {
  chronological: "Chronological Links",
  teaching: "Teaching Links",
  topic: "Topic Links",
};

type NodeKeyPointsProps = {
  points: string[];
  title?: string;
};

export function NodeKeyPoints({
  points,
  title = "What To Remember",
}: NodeKeyPointsProps) {
  return (
    <section className="node-section">
      <h2>{title}</h2>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}

type NodeRevisionPromptProps = {
  children: ReactNode;
  title?: string;
};

export function NodeRevisionPrompt({
  children,
  title = "Revision Prompt",
}: NodeRevisionPromptProps) {
  return (
    <section className="node-section prompt">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}

type NodeLinkedNodesProps = {
  node: HistoryNode;
  onNodeSelect?: (nodeId: string) => void;
};

export function NodeLinkedNodes({ node, onNodeSelect }: NodeLinkedNodesProps) {
  const handleLinkedNodeClick = (
    event: MouseEvent<HTMLAnchorElement>,
    nodeId: string,
  ) => {
    if (
      !onNodeSelect ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    onNodeSelect(nodeId);
  };

  return (
    <section className="node-links-grid" aria-label="Linked nodes">
      {linkModes.map((mode) => {
        const linkedNodes = getLinkedNodes(node, mode);

        return (
          <div key={mode} className="link-panel">
            <h2>{linkTitles[mode]}</h2>
            {linkedNodes.length > 0 ? (
              <div className="node-link-list">
                {linkedNodes.map((linkedNode) => {
                  const linkedTopic = topicById.get(linkedNode.theme);

                  return (
                    <Link
                      href={`/nodes/${linkedNode.id}`}
                      key={linkedNode.id}
                      style={{ borderColor: linkedTopic?.color }}
                      onClick={(event) =>
                        handleLinkedNodeClick(event, linkedNode.id)
                      }
                    >
                      <span>{formatHistoricalDate(linkedNode.date)}</span>
                      {linkedNode.name}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="empty-links">End of this path.</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
