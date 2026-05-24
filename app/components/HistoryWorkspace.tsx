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
import { FlashcardStack } from "@/app/components/FlashcardStack";
import { ImageLightbox } from "@/app/components/ImageLightbox";
import { historyNodes, type LinkMode, nodeById, topicById } from "@/app/data/history-map";
import {
  getFlashcardById,
  getFlashcardCount,
  getFlashcardNodeId,
  getFlashcardsByIds,
  getFlashcardsForNode,
  getFreshFlashcardIds,
  getNodeFlashcardIds,
  type Flashcard,
  type FlashcardProgress,
  type FlashcardStatus,
} from "@/app/data/flashcards";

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
const MIN_ZOOM = 0.16;
const MAX_ZOOM = 1.8;
const FLASHCARD_STATUS_STORAGE_KEY = "phi-history-flashcard-status";
const COLD_PILE_AFTER_MS = 7 * 24 * 60 * 60 * 1000;
const FRESH_PILE_AFTER_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_CARDS_PER_NODE_RUN = 2;

const modeLabels: Record<LinkMode, string> = {
  chronological: "Chronology",
  teaching: "Related",
  topic: "Topic web",
};

type FlashcardPile = "fresh" | "revise" | "cold";
type FlashcardListPanel = "known" | "revise";
type FlashcardPriorityMode = LinkMode;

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

function getStoredFlashcardProgress() {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const storedStatus = window.localStorage.getItem(FLASHCARD_STATUS_STORAGE_KEY);
    if (!storedStatus) {
      return {};
    }

    const parsed = JSON.parse(storedStatus) as Record<
      string,
      FlashcardProgress | FlashcardStatus | undefined
    >;
    const now = Date.now();

    return Object.fromEntries(
      Object.entries(parsed).flatMap(([cardId, record]) => {
        if (!record) {
          return [];
        }

        if (typeof record === "string") {
          return [
            [
              cardId,
              {
                checkedAt: now,
                nodeId: getFlashcardNodeId(cardId),
                status: record,
              } satisfies FlashcardProgress,
            ],
          ];
        }

        return [[cardId, record]];
      }),
    );
  } catch {
    return {};
  }
}

function getPriorityModeLabel(priorityMode: FlashcardPriorityMode) {
  return priorityMode === "teaching" ? "Related" : modeLabels[priorityMode];
}

function getPriorityModeNext(priorityMode: FlashcardPriorityMode) {
  const modes: FlashcardPriorityMode[] = ["chronological", "teaching", "topic"];
  const index = modes.indexOf(priorityMode);

  return modes[(index + 1) % modes.length];
}

function getLinkedNodePriority(
  cardNodeId: string,
  focusNodeId: string | null,
  primaryMode: FlashcardPriorityMode,
) {
  if (!focusNodeId || cardNodeId === focusNodeId) {
    return 0;
  }

  const focusNode = nodeById.get(focusNodeId);
  const cardNode = nodeById.get(cardNodeId);
  if (!focusNode || !cardNode) {
    return 5;
  }

  const fallbackModes = (["chronological", "teaching", "topic"] as const).filter(
    (candidateMode) => candidateMode !== primaryMode,
  );
  const priorityModes: FlashcardPriorityMode[] = [primaryMode, ...fallbackModes];

  for (const [index, linkMode] of priorityModes.entries()) {
    if (
      focusNode.links[linkMode].includes(cardNodeId) ||
      cardNode.links[linkMode].includes(focusNodeId)
    ) {
      return index + 1;
    }
  }

  return 4;
}

function limitCardsPerNodeRun(cardIds: string[]) {
  const queueByNode = new Map<string, string[]>();
  const nodeOrder: string[] = [];

  cardIds.forEach((cardId) => {
    const nodeId = getFlashcardNodeId(cardId);
    const existing = queueByNode.get(nodeId);

    if (existing) {
      existing.push(cardId);
    } else {
      nodeOrder.push(nodeId);
      queueByNode.set(nodeId, [cardId]);
    }
  });

  const orderedCardIds: string[] = [];
  let hasCards = true;

  while (hasCards) {
    hasCards = false;

    nodeOrder.forEach((nodeId) => {
      const queue = queueByNode.get(nodeId) ?? [];
      const nextBatch = queue.splice(0, MAX_CARDS_PER_NODE_RUN);

      if (nextBatch.length > 0) {
        hasCards = true;
        orderedCardIds.push(...nextBatch);
      }
    });
  }

  return orderedCardIds;
}

function FlashcardPileList({
  cardIds,
  emptyMessage,
  onChoose,
}: {
  cardIds: string[];
  emptyMessage: string;
  onChoose: (card: Flashcard) => void;
}) {
  const cards = getFlashcardsByIds(cardIds);

  if (cards.length === 0) {
    return <p className="flashcard-list-empty">{emptyMessage}</p>;
  }

  return (
    <div className="flashcard-list">
      {cards.map((card) => (
        <button key={card.id} type="button" onClick={() => onChoose(card)}>
          <span>{card.nodeName}</span>
          <strong>{card.question}</strong>
        </button>
      ))}
    </div>
  );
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
  const [openFlashcardPile, setOpenFlashcardPile] = useState<FlashcardPile | null>(null);
  const [openFlashcardListPanel, setOpenFlashcardListPanel] =
    useState<FlashcardListPanel | null>(null);
  const [flashcardFocusNodeId, setFlashcardFocusNodeId] = useState<string | null>(null);
  const [recentNodeId, setRecentNodeId] = useState(
    initialNodeId && nodeById.has(initialNodeId) ? initialNodeId : null,
  );
  const [priorityModeByPile, setPriorityModeByPile] = useState<
    Record<FlashcardPile, FlashcardPriorityMode>
  >({
    fresh: "chronological",
    revise: "chronological",
    cold: "chronological",
  });
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [flashcardProgressById, setFlashcardProgressById] = useState<
    Record<string, FlashcardProgress | undefined>
  >(getStoredFlashcardProgress);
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
  const followedNode = useMemo(
    () =>
      selectedNodeId
        ? nodeById.get(selectedNodeId) ?? null
        : flashcardFocusNodeId
          ? nodeById.get(flashcardFocusNodeId) ?? null
          : null,
    [flashcardFocusNodeId, selectedNodeId],
  );
  const selectedTopic = selectedNode
    ? topicById.get(selectedNode.theme)
    : followedNode
      ? topicById.get(followedNode.theme)
      : null;
  const selectedContent =
    loadedContent && loadedContent.nodeId === selectedNode?.id
      ? loadedContent
      : null;
  const SelectedContent = selectedContent?.Component ?? null;
  const selectedPage = selectedContent?.nodePage ?? null;
  const selectedNodeFlashcards = useMemo(
    () => (selectedNode ? getFlashcardsForNode(selectedNode.id) : []),
    [selectedNode],
  );
  const flashcardStatusById = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(flashcardProgressById).map(([cardId, progress]) => [
          cardId,
          progress?.status,
        ]),
      ) as Record<string, FlashcardStatus | undefined>,
    [flashcardProgressById],
  );
  const knownFlashcardEntries = useMemo(
    () =>
      Object.entries(flashcardProgressById).filter(
        ([, progress]) => progress?.status === "known",
      ),
    [flashcardProgressById],
  );
  const reviseFlashcardEntries = useMemo(
    () =>
      Object.entries(flashcardProgressById).filter(
        ([, progress]) => progress?.status === "revise",
      ),
    [flashcardProgressById],
  );
  const activeFlashcardContextNodeId =
    selectedNodeId ?? flashcardFocusNodeId ?? paneNodeId ?? recentNodeId ?? null;
  const freshCardIds = useMemo(() => {
    const freshBefore = currentTime - FRESH_PILE_AFTER_MS;
    const priorityMode = priorityModeByPile.fresh;

    return limitCardsPerNodeRun(
      getFreshFlashcardIds()
        .filter((cardId) => {
          const progress = flashcardProgressById[cardId];

          return !progress || progress.checkedAt <= freshBefore;
        })
        .toSorted((a, b) => {
          const aNodeId = getFlashcardNodeId(a);
          const bNodeId = getFlashcardNodeId(b);
          const aProgress = flashcardProgressById[a];
          const bProgress = flashcardProgressById[b];

          return (
            getLinkedNodePriority(aNodeId, activeFlashcardContextNodeId, priorityMode) -
              getLinkedNodePriority(bNodeId, activeFlashcardContextNodeId, priorityMode) ||
            (bProgress?.checkedAt ?? Number.MAX_SAFE_INTEGER) -
              (aProgress?.checkedAt ?? Number.MAX_SAFE_INTEGER)
          );
        }),
    );
  }, [
    activeFlashcardContextNodeId,
    currentTime,
    flashcardProgressById,
    priorityModeByPile.fresh,
  ]);
  const sortedReviseCardIds = useMemo(
    () =>
      limitCardsPerNodeRun(
        reviseFlashcardEntries
          .toSorted(([, a], [, b]) => {
            const priorityMode = priorityModeByPile.revise;
            const aPriority = getLinkedNodePriority(
              a?.nodeId ?? "",
              activeFlashcardContextNodeId,
              priorityMode,
            );
            const bPriority = getLinkedNodePriority(
              b?.nodeId ?? "",
              activeFlashcardContextNodeId,
              priorityMode,
            );

            return aPriority - bPriority || (a?.checkedAt ?? 0) - (b?.checkedAt ?? 0);
          })
          .map(([cardId]) => cardId),
      ),
    [activeFlashcardContextNodeId, priorityModeByPile.revise, reviseFlashcardEntries],
  );
  const coldCardIds = useMemo(() => {
    const coldBefore = currentTime - COLD_PILE_AFTER_MS;
    const priorityMode = priorityModeByPile.cold;

    return limitCardsPerNodeRun(
      knownFlashcardEntries
        .filter(([, progress]) => (progress?.checkedAt ?? 0) <= coldBefore)
        .toSorted(
          ([, a], [, b]) =>
            getLinkedNodePriority(
              a?.nodeId ?? "",
              activeFlashcardContextNodeId,
              priorityMode,
            ) -
              getLinkedNodePriority(
                b?.nodeId ?? "",
                activeFlashcardContextNodeId,
                priorityMode,
              ) ||
            (a?.checkedAt ?? 0) - (b?.checkedAt ?? 0),
        )
        .map(([cardId]) => cardId),
    );
  }, [
    activeFlashcardContextNodeId,
    currentTime,
    knownFlashcardEntries,
    priorityModeByPile.cold,
  ]);
  const activePileCards = useMemo(() => {
    if (openFlashcardPile === "fresh") {
      return getFlashcardsByIds(freshCardIds);
    }

    if (openFlashcardPile === "cold") {
      return getFlashcardsByIds(coldCardIds);
    }

    if (openFlashcardPile === "revise") {
      return getFlashcardsByIds(sortedReviseCardIds);
    }

    return [];
  }, [coldCardIds, freshCardIds, openFlashcardPile, sortedReviseCardIds]);
  const knownFlashcardCount = knownFlashcardEntries.length;
  const totalFlashcardCount = getFlashcardCount();
  const activePileTitle =
    openFlashcardPile === "fresh"
      ? "Fresh pile"
      : openFlashcardPile === "cold"
        ? "Cold pile"
        : "Revise pile";
  const activePileEmptyMessage =
    openFlashcardPile === "fresh"
      ? "No fresh cards right now."
      : openFlashcardPile === "cold"
        ? "No cold cards yet. Cards become cold after a week."
        : "Your revise pile is empty.";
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

  const markFlashcard = useCallback((cardId: string, status: FlashcardStatus) => {
    const checkedAt = Date.now();

    setCurrentTime(checkedAt);
    setFlashcardProgressById((currentStatus) => ({
      ...currentStatus,
      [cardId]: {
        checkedAt,
        nodeId: getFlashcardNodeId(cardId),
        status,
      },
    }));
  }, []);

  const focusFlashcardNode = useCallback((nodeId: string) => {
    setFlashcardFocusNodeId(nodeId);
    setRecentNodeId(nodeId);
  }, []);

  const changePilePriority = (event: React.MouseEvent, pile: FlashcardPile) => {
    event.preventDefault();
    setPriorityModeByPile((currentModes) => ({
      ...currentModes,
      [pile]: getPriorityModeNext(currentModes[pile]),
    }));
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
    setOpenFlashcardPile(null);
    setOpenFlashcardListPanel(null);
    setFlashcardFocusNodeId(null);
    setPaneNodeId(nodeId);
    setSelectedNodeId(nodeId);
    setRecentNodeId(nodeId);

    const params = new URLSearchParams(window.location.search);
    params.set("node", nodeId);
    window.history.pushState(null, "", `/?${params.toString()}`);
  };

  const closeNode = () => {
    setOpenFlashcardPile(null);
    setOpenFlashcardListPanel(null);
    setFlashcardFocusNodeId(null);
    setSelectedNodeId(null);
    window.history.pushState(null, "", "/");
  };

  const openPile = (pile: FlashcardPile) => {
    setCurrentTime(Date.now());

    const firstCardId =
      pile === "fresh"
        ? freshCardIds[0]
        : pile === "cold"
          ? coldCardIds[0]
          : sortedReviseCardIds[0];
    const firstNodeId = firstCardId ? getFlashcardById(firstCardId)?.nodeId : null;

    setPaneNodeId(null);
    setSelectedNodeId(null);
    setOpenFlashcardPile(pile);
    setFlashcardFocusNodeId(firstNodeId ?? null);
    window.history.pushState(null, "", "/");
  };

  useEffect(() => {
    const syncFromHistory = () => {
      const nextNodeId = getNodeIdFromLocation();
      if (nextNodeId) {
        setPaneNodeId(nextNodeId);
        setRecentNodeId(nextNodeId);
      }
      setOpenFlashcardPile(null);
      setFlashcardFocusNodeId(null);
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
    if (selectedNodeId || openFlashcardPile) {
      animateSplit(1);
    } else {
      animateSplit(0);
    }
  }, [animateSplit, openFlashcardPile, selectedNodeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FLASHCARD_STATUS_STORAGE_KEY,
        JSON.stringify(flashcardProgressById),
      );
    } catch {
      // Flashcard progress is helpful state, but the UI should still work without storage.
    }
  }, [flashcardProgressById]);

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
        selectedNode || openFlashcardPile || splitProgress > 0 ? "has-detail-pane" : ""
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

        <button
          type="button"
          className={[
            "revise-pile-button",
            openFlashcardPile ? "is-active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={() => openPile("fresh")}
        >
          Flashcard piles
          <span>{freshCardIds.length + sortedReviseCardIds.length + coldCardIds.length}</span>
        </button>
      </nav>

      <section
        className="workspace-map-pane"
        aria-label="History map pane"
        style={mapPaneStyle}
      >
        <HistoryMindMap
          mode={mode}
          onNodeSelect={selectNode}
          focusNodeId={selectedNodeId ?? flashcardFocusNodeId}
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
        {openFlashcardPile ? (
          <div className="revise-pile-pane">
            <div className="pane-toolbar">
              <button type="button" onClick={closeNode} aria-label="Close flashcard piles">
                Close
              </button>
              <span>
                {knownFlashcardCount} known / {totalFlashcardCount} cards
              </span>
            </div>

            <div className="flashcard-pile-controls">
              <div className="flashcard-pile-tabs" aria-label="Choose flashcard pile">
                <button
                  type="button"
                  className={openFlashcardPile === "fresh" ? "is-active is-primary" : "is-primary"}
                  onClick={() => openPile("fresh")}
                  onContextMenu={(event) => changePilePriority(event, "fresh")}
                  title="Right-click to change Fresh priority"
                >
                  Fresh
                  <small>{getPriorityModeLabel(priorityModeByPile.fresh)} first</small>
                  <span>{freshCardIds.length}</span>
                </button>
                <button
                  type="button"
                  className={openFlashcardPile === "revise" ? "is-active" : ""}
                  onClick={() => openPile("revise")}
                  onContextMenu={(event) => changePilePriority(event, "revise")}
                  title="Right-click to change Revise priority"
                >
                  Revise
                  <small>{getPriorityModeLabel(priorityModeByPile.revise)} first</small>
                  <span>{sortedReviseCardIds.length}</span>
                </button>
                <button
                  type="button"
                  className={openFlashcardPile === "cold" ? "is-active" : ""}
                  onClick={() => openPile("cold")}
                  onContextMenu={(event) => changePilePriority(event, "cold")}
                  title="Right-click to change Cold priority"
                >
                  Cold
                  <small>{getPriorityModeLabel(priorityModeByPile.cold)} first</small>
                  <span>{coldCardIds.length}</span>
                </button>
              </div>
            </div>

            <FlashcardStack
              cards={activePileCards}
              emptyMessage={activePileEmptyMessage}
              onFocusNode={focusFlashcardNode}
              onMark={markFlashcard}
              removesKnownCards={openFlashcardPile === "revise"}
              statusById={flashcardStatusById}
              title={activePileTitle}
              layout="list"
            />

            <div className="flashcard-list-controls">
              <button
                type="button"
                className={openFlashcardListPanel === "known" ? "is-active" : ""}
                onClick={() =>
                  setOpenFlashcardListPanel((currentPanel) =>
                    currentPanel === "known" ? null : "known",
                  )
                }
              >
                Known cards
                <span>{knownFlashcardEntries.length}</span>
              </button>
              <button
                type="button"
                className={openFlashcardListPanel === "revise" ? "is-active" : ""}
                onClick={() =>
                  setOpenFlashcardListPanel((currentPanel) =>
                    currentPanel === "revise" ? null : "revise",
                  )
                }
              >
                Need to revise
                <span>{sortedReviseCardIds.length}</span>
              </button>
            </div>

            {openFlashcardListPanel ? (
              <div className="flashcard-list-dropdown">
                <FlashcardPileList
                  cardIds={
                    openFlashcardListPanel === "known"
                      ? knownFlashcardEntries.map(([cardId]) => cardId)
                      : sortedReviseCardIds
                  }
                  emptyMessage={
                    openFlashcardListPanel === "known"
                      ? "No known cards yet."
                      : "No revise cards yet."
                  }
                  onChoose={(card) => {
                    setOpenFlashcardPile(
                      openFlashcardListPanel === "known" ? "cold" : "revise",
                    );
                    focusFlashcardNode(card.nodeId);
                  }}
                />
              </div>
            ) : null}
          </div>
        ) : selectedNode ? (
          <>
            <div className="pane-toolbar">
              <button type="button" onClick={closeNode} aria-label="Close detail pane">
                Close
              </button>
              <Link href={`/nodes/${selectedNode.id}`}>Open page</Link>
            </div>

            <FlashcardStack
              cards={selectedNodeFlashcards}
              emptyMessage="No flashcards for this node yet."
              onMark={markFlashcard}
              statusById={flashcardStatusById}
              title={`${selectedNode.name} cards`}
            />

            <ImageLightbox>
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
            </ImageLightbox>
          </>
        ) : null}
      </aside>
    </main>
  );
}
