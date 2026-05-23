"use client";

import Link from "next/link";
import {
  type ComponentType,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { HistoryMindMap } from "@/app/components/HistoryMindMap";
import { NodeArticle } from "@/app/components/NodePage";
import {
  nodeContentLoaders,
  type NodeContentModule,
} from "@/app/data/generated-node-content-registry";
import { type LinkMode, nodeById, topicById } from "@/app/data/history-map";

type HistoryWorkspaceProps = {
  initialNodeId?: string | null;
};

type LoadedNodeContent = {
  Component: ComponentType;
  nodePage: NodeContentModule["nodePage"];
  nodeId: string;
};

const SPLIT_DURATION_MS = 520;
const WORKSPACE_NAV_HEIGHT = 42;
const MIN_ZOOM = 0.45;
const MAX_ZOOM = 1.8;

const modeLabels: Record<LinkMode, string> = {
  chronological: "Chronology",
  teaching: "Teaching",
  topic: "Topic web",
};

const phiPath =
  "M47.4691 94.8742V67.8693L47.9534 67.8537C52.3122 67.7166 56.6259 66.839 60.8958 65.2189V65.2199C64.8929 63.6903 68.4645 61.5771 71.6146 58.882L72.2396 58.3351L72.2454 58.3302C75.575 55.4373 78.2558 51.7818 80.2845 47.3546V47.3537C82.3061 42.928 83.3226 37.9032 83.3226 32.2697C83.3226 26.9517 82.5356 22.4635 80.9818 18.7882L80.6615 18.0636L80.6605 18.0627C79.0043 14.4679 76.8897 11.4427 74.3197 8.97964L73.7991 8.49429L73.7943 8.48941C71.3117 6.17323 68.5439 4.39348 65.4896 3.14664L64.8743 2.90445L64.8724 2.90347C61.5635 1.6319 58.291 0.999176 55.0521 0.999176C53.2704 0.999176 51.3345 1.22294 49.2425 1.67398L48.3363 1.88101L48.3333 1.88199L47.8841 1.99234C45.8085 2.52369 44.0577 3.2689 42.6224 4.22086L42.3197 4.42886H42.3187C40.5189 5.69142 39.0689 7.28919 37.9661 9.22574H37.9652C36.8915 11.1217 36.3441 13.4147 36.3441 16.1242V63.8459L35.8304 63.8322C29.1364 63.6535 23.7544 61.0487 19.7269 56.0246L19.3411 55.5314V55.5304C15.2859 50.1848 13.2816 43.2011 13.2816 34.6242C13.2816 26.5123 14.5431 20.091 17.1136 15.4044C19.6172 10.8398 23.2947 7.648 28.1283 5.84195L27.3236 1.50894C18.4518 3.72283 11.836 7.6445 7.42415 13.2462H7.42317C2.93466 18.9632 0.677078 26.0783 0.677078 34.6242C0.677079 44.2236 3.85313 52.0186 10.1888 58.0539C16.5273 64.0918 25.0701 67.3717 35.8665 67.8537L36.3441 67.8752V94.8742H47.4691ZM47.4691 13.1447C47.4691 10.8408 48.1377 8.9429 49.5091 7.50113L49.7923 7.2189C51.3473 5.75275 53.2424 5.01976 55.4476 5.01968C59.9233 5.01968 63.5868 7.49382 66.4398 12.2628L66.4388 12.2638C69.3084 17.0377 70.7191 23.5482 70.7191 31.7492C70.7191 40.5992 68.9526 47.9197 65.3841 53.6779L65.0335 54.2306C61.218 60.0959 55.5202 63.2933 48.0042 63.8312L47.4691 63.8693V13.1447Z";

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

function getNodeIdFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const nodeId = params.get("node");

  return nodeId && nodeById.has(nodeId) ? nodeId : null;
}

export function HistoryWorkspace({ initialNodeId = null }: HistoryWorkspaceProps) {
  const workspaceRef = useRef<HTMLElement>(null);
  const splitAnimationRef = useRef<number | null>(null);
  const [mode, setMode] = useState<LinkMode>("topic");
  const [zoom, setZoom] = useState(0.82);
  const [selectedNodeId, setSelectedNodeId] = useState(() =>
    initialNodeId && nodeById.has(initialNodeId) ? initialNodeId : null,
  );
  const [paneNodeId, setPaneNodeId] = useState(() =>
    initialNodeId && nodeById.has(initialNodeId) ? initialNodeId : null,
  );
  const [loadedContent, setLoadedContent] = useState<LoadedNodeContent | null>(
    null,
  );
  const [splitProgress, setSplitProgress] = useState(() =>
    initialNodeId && nodeById.has(initialNodeId) ? 1 : 0,
  );
  const splitProgressRef = useRef(splitProgress);
  const [workspaceSize, setWorkspaceSize] = useState({
    width: 1280,
    height: 720,
  });
  const selectedNode = useMemo(
    () => (paneNodeId ? nodeById.get(paneNodeId) ?? null : null),
    [paneNodeId],
  );
  const selectedTopic = selectedNode ? topicById.get(selectedNode.theme) : null;
  const selectedContent =
    loadedContent && loadedContent.nodeId === selectedNode?.id
      ? loadedContent
      : null;
  const SelectedContent = selectedContent?.Component ?? null;
  const selectedPage = selectedContent?.nodePage ?? null;
  const isNarrow = workspaceSize.width <= 800;
  const detailWidth = Math.min(
    620,
    Math.max(400, workspaceSize.width * 0.42),
  );
  const workspaceBodyHeight = Math.max(1, workspaceSize.height - WORKSPACE_NAV_HEIGHT);
  const detailHeight = Math.max(280, workspaceBodyHeight * 0.48);
  const mapPaneStyle = isNarrow
    ? {
        height: `calc(100% - ${WORKSPACE_NAV_HEIGHT + detailHeight * splitProgress}px)`,
      }
    : {
        width: `calc(100% - ${detailWidth * splitProgress}px)`,
      };
  const detailPaneStyle = isNarrow
    ? {
        height: `${detailHeight}px`,
        transform: `translateY(${(1 - splitProgress) * 100}%)`,
      }
    : {
        width: `${detailWidth}px`,
        transform: `translateX(${(1 - splitProgress) * 100}%)`,
      };

  const animateSplit = useCallback((targetProgress: number) => {
    if (splitAnimationRef.current) {
      window.cancelAnimationFrame(splitAnimationRef.current);
    }

    const startProgress = splitProgressRef.current;
    const startTime = performance.now();
    const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

    const step = (timestamp: number) => {
      const progress = Math.min(1, (timestamp - startTime) / SPLIT_DURATION_MS);
      const eased = easeOutCubic(progress);
      const nextProgress =
        startProgress + (targetProgress - startProgress) * eased;

      splitProgressRef.current = nextProgress;
      setSplitProgress(nextProgress);

      if (progress < 1) {
        splitAnimationRef.current = window.requestAnimationFrame(step);
      } else {
        splitAnimationRef.current = null;
        splitProgressRef.current = targetProgress;
        setSplitProgress(targetProgress);
        if (targetProgress === 0) {
          setPaneNodeId(null);
        }
      }
    };

    splitAnimationRef.current = window.requestAnimationFrame(step);
  }, []);

  const selectNode = (nodeId: string) => {
    setPaneNodeId(nodeId);
    setSelectedNodeId(nodeId);

    const params = new URLSearchParams(window.location.search);
    params.set("node", nodeId);
    window.history.pushState(null, "", `/?${params.toString()}`);
  };

  const closeNode = () => {
    setSelectedNodeId(null);
    window.history.pushState(null, "", "/");
  };

  useEffect(() => {
    const syncFromHistory = () => {
      const nextNodeId = getNodeIdFromLocation();
      if (nextNodeId) {
        setPaneNodeId(nextNodeId);
      }
      setSelectedNodeId(nextNodeId);
    };

    window.addEventListener("popstate", syncFromHistory);

    return () => window.removeEventListener("popstate", syncFromHistory);
  }, []);

  useEffect(() => {
    const workspace = workspaceRef.current;
    if (!workspace) {
      return;
    }

    const updateWorkspaceSize = () => {
      const rect = workspace.getBoundingClientRect();
      setWorkspaceSize({
        width: Math.max(1, rect.width),
        height: Math.max(1, rect.height),
      });
    };

    updateWorkspaceSize();

    const observer = new ResizeObserver(updateWorkspaceSize);
    observer.observe(workspace);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedNodeId) {
      animateSplit(1);
    } else {
      animateSplit(0);
    }
  }, [animateSplit, selectedNodeId]);

  useEffect(() => {
    if (!paneNodeId) {
      return;
    }

    let isCurrent = true;
    const loadContent = nodeContentLoaders[paneNodeId];

    if (!loadContent) {
      return;
    }

    loadContent().then((contentModule) => {
      if (!isCurrent) {
        return;
      }

      setLoadedContent({
        Component: contentModule.default,
        nodePage: contentModule.nodePage,
        nodeId: paneNodeId,
      });
    });

    return () => {
      isCurrent = false;
    };
  }, [paneNodeId]);

  useEffect(() => {
    return () => {
      if (splitAnimationRef.current) {
        window.cancelAnimationFrame(splitAnimationRef.current);
      }
    };
  }, []);

  return (
    <main
      ref={workspaceRef}
      className={`history-workspace ${
        selectedNode || splitProgress > 0 ? "has-detail-pane" : ""
      }`}
      style={
        {
          "--selected-node-color": selectedTopic?.color ?? "gold",
        } as React.CSSProperties
      }
    >
      <nav className="workspace-nav" aria-label="Map controls">
        <div className="phi-mark" aria-label="Phi History">
          <svg viewBox="0 0 84 96" role="img" aria-hidden="true">
            <path d={phiPath} />
          </svg>
        </div>

        <div className="mode-switch" aria-label="Choose link mode">
          {(Object.keys(modeLabels) as LinkMode[]).map((linkMode) => (
            <button
              key={linkMode}
              type="button"
              className={mode === linkMode ? "is-active" : ""}
              onClick={() => setMode(linkMode)}
            >
              {modeLabels[linkMode]}
            </button>
          ))}
        </div>

        <div className="zoom-controls" aria-label="Zoom controls">
          <button
            type="button"
            onClick={() => setZoom((currentZoom) => clampZoom(currentZoom - 0.12))}
            aria-label="Zoom out"
          >
            -
          </button>
          <span>{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((currentZoom) => clampZoom(currentZoom + 0.12))}
            aria-label="Zoom in"
          >
            +
          </button>
        </div>
      </nav>

      <section
        className="workspace-map-pane"
        aria-label="History map pane"
        style={mapPaneStyle}
      >
        <HistoryMindMap
          mode={mode}
          onNodeSelect={selectNode}
          selectedNodeId={selectedNodeId}
          setZoom={setZoom}
          zoom={zoom}
        />
      </section>

      <aside
        className="workspace-detail-pane"
        aria-label="Selected node detail"
        style={detailPaneStyle}
      >
        {selectedNode ? (
          <>
            <div className="pane-toolbar">
              <button type="button" onClick={closeNode} aria-label="Close detail pane">
                Close
              </button>
              <Link href={`/nodes/${selectedNode.id}`}>Open page</Link>
            </div>

            <NodeArticle
              node={selectedNode}
              title={selectedPage?.title ?? selectedNode.name}
              hook={selectedPage?.hook ?? selectedNode.summary}
              onNodeSelect={selectNode}
            >
              {SelectedContent ? (
                <SelectedContent />
              ) : (
                <section className="node-section node-loading">
                  <h2>Loading</h2>
                  <p>Loading node content.</p>
                </section>
              )}
            </NodeArticle>
          </>
        ) : null}
      </aside>
    </main>
  );
}
