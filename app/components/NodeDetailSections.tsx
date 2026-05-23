import Link from "next/link";
import type { ReactNode } from "react";
import {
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

type NodeDetailSectionsProps = {
  node: HistoryNode;
  children?: ReactNode;
};

export function NodeDetailSections({ node, children }: NodeDetailSectionsProps) {
  return (
    <>
      {children}

      <section className="node-section">
        <h2>What To Remember</h2>
        <ul>
          {node.page.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="node-section prompt">
        <h2>Revision Prompt</h2>
        <p>{node.page.revisionPrompt}</p>
      </section>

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
                      >
                        <span>{linkedNode.date}</span>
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
    </>
  );
}
