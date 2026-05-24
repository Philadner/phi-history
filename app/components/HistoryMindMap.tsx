"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  historyNodes,
  formatHistoricalDate,
  type LinkMode,
  type TopicId,
  topics,
  topicById,
} from "@/app/data/history-map";
import {
  type WipeTransitionPayload,
  WIPE_TRANSITION_STORAGE_KEY,
} from "@/app/components/wipeTransition";

type SimNode = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type SimLink = {
  source: string;
  target: string;
  modes: LinkMode[];
};

type LayoutTarget = {
  x: number;
  y: number;
};

const referenceViewport = {
  width: 1400,
  height: 820,
};

const canvas = {
  width: Math.max(2200, historyNodes.length * 68),
  height: Math.max(1500, historyNodes.length * 52),
};

const modeLabels: Record<LinkMode, string> = {
  chronological: "Chronology",
  teaching: "Related",
  topic: "Topic web",
};

const preferredTopicCenters: Partial<Record<TopicId, { x: number; y: number }>> = {
  revolution: { x: 370, y: 270 },
  rights: { x: 500, y: 560 },
  empire: { x: 860, y: 260 },
  industry: { x: 910, y: 560 },
  war: { x: 1110, y: 410 },
};

const topicCenters = new Map<TopicId, { x: number; y: number }>(
  topics.map((topic, index) => {
    const preferredCenter = preferredTopicCenters[topic.id];
    if (preferredCenter) {
      return [topic.id, preferredCenter];
    }

    const angle = -Math.PI / 2 + (index / Math.max(1, topics.length)) * Math.PI * 2;

    return [
      topic.id,
      {
        x: canvas.width / 2 + Math.cos(angle) * 440,
        y: canvas.height / 2 + Math.sin(angle) * 260,
      },
    ];
  }),
);

function getTopicCenter(topicId: TopicId) {
  return topicCenters.get(topicId) ?? {
    x: canvas.width / 2,
    y: canvas.height / 2,
  };
}

function makeLinks() {
  const mergedLinks = new Map<string, SimLink>();

  historyNodes.forEach((node) => {
    (Object.keys(node.links) as LinkMode[]).forEach((mode) => {
      node.links[mode].forEach((target) => {
        const key = [node.id, target].sort().join("--");
        const existing = mergedLinks.get(key);

        if (existing) {
          existing.modes.push(mode);
        } else {
          mergedLinks.set(key, {
            source: node.id,
            target,
            modes: [mode],
          });
        }
      });
    });
  });

  return Array.from(mergedLinks.values());
}

function makeInitialNodes(): SimNode[] {
  const topicCounts = new Map<TopicId, number>();

  return historyNodes.map((node, index) => {
    const topicIndex = topicCounts.get(node.theme) ?? 0;
    topicCounts.set(node.theme, topicIndex + 1);

    const center = getTopicCenter(node.theme);
    const angle = index * 1.92 + topicIndex * 0.7;
    const distance = 64 + topicIndex * 24;

    return {
      id: node.id,
      x: center.x + Math.cos(angle) * distance,
      y: center.y + Math.sin(angle) * distance,
      vx: 0,
      vy: 0,
      radius: Math.max(56, Math.min(96, node.name.length * 4.4)),
    };
  });
}

function makeCommitTargets(mode: Exclude<LinkMode, "topic">) {
  const activeEdges = historyNodes.flatMap((node) =>
    node.links[mode].map((target) => ({
      source: node.id,
      target,
    })),
  );
  const depthById = new Map(historyNodes.map((node) => [node.id, 0]));

  historyNodes.forEach((node) => {
    const sourceDepth = depthById.get(node.id) ?? 0;

    node.links[mode].forEach((targetId) => {
      depthById.set(targetId, Math.max(depthById.get(targetId) ?? 0, sourceDepth + 1));
    });
  });

  const maxDepth = Math.max(...depthById.values());
  const incomingCounts = new Map(historyNodes.map((node) => [node.id, 0]));
  const outgoingCounts = new Map(historyNodes.map((node) => [node.id, 0]));

  activeEdges.forEach((edge) => {
    incomingCounts.set(edge.target, (incomingCounts.get(edge.target) ?? 0) + 1);
    outgoingCounts.set(edge.source, (outgoingCounts.get(edge.source) ?? 0) + 1);
  });

  const targets = new Map<string, LayoutTarget>();

  for (let depth = 0; depth <= maxDepth; depth += 1) {
    const nodesAtDepth = historyNodes.filter((node) => depthById.get(node.id) === depth);
    const laneWidth = mode === "chronological" ? 190 : 170;
    const y =
      maxDepth === 0
        ? canvas.height / 2
        : 110 + (depth / maxDepth) * (canvas.height - 220);

    nodesAtDepth.forEach((node, index) => {
      const hasIncoming = (incomingCounts.get(node.id) ?? 0) > 0;
      const hasOutgoing = (outgoingCounts.get(node.id) ?? 0) > 1;
      const rowOffset = index - (nodesAtDepth.length - 1) / 2;
      const branchNudge = hasOutgoing ? -0.35 : hasIncoming ? 0.2 : 0;

      targets.set(node.id, {
        x: canvas.width / 2 + (rowOffset + branchNudge) * laneWidth,
        y,
      });
    });
  }

  return targets;
}

function isLinked(nodeId: string, otherId: string, mode: LinkMode) {
  const node = historyNodes.find((candidate) => candidate.id === nodeId);
  const other = historyNodes.find((candidate) => candidate.id === otherId);

  return (
    node?.links[mode].includes(otherId) === true ||
    other?.links[mode].includes(nodeId) === true
  );
}

function getTopicBounds(
  topicId: TopicId,
  positions: Map<string, SimNode>,
) {
  const matchingNodes = historyNodes
    .filter((node) => node.theme === topicId)
    .map((node) => positions.get(node.id))
    .filter((node): node is SimNode => Boolean(node));

  const pad = 58;
  const minX = Math.max(
    10,
    Math.min(...matchingNodes.map((node) => node.x - node.radius)) - pad,
  );
  const maxX = Math.min(
    canvas.width - 10,
    Math.max(...matchingNodes.map((node) => node.x + node.radius)) + pad,
  );
  const minY = Math.max(
    10,
    Math.min(...matchingNodes.map((node) => node.y - 34)) - pad,
  );
  const maxY = Math.min(
    canvas.height - 10,
    Math.max(...matchingNodes.map((node) => node.y + 34)) + pad,
  );

  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
}

const PROXIMITY_RADIUS = 170;
const MIN_ZOOM = 0.16;
const MAX_ZOOM = 1.8;
const EXPAND_ALL_ZOOM = 1;
const GRID_BASE = 42;
const WIPE_DURATION_MS = 560;
const FOCUS_PAN_X = 0.38;
const FOCUS_PAN_Y = 0.42;
const FOCUS_ZOOM = 0.92;
const REFRAME_DURATION_MS = 520;

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

type ColorWipeState = {
  x: number;
  y: number;
  color: string;
};

type HistoryMindMapProps = {
  focusNodeId?: string | null;
  mode: LinkMode;
  onNodeSelect?: (nodeId: string) => void;
  selectedNodeId?: string | null;
  setZoom: Dispatch<SetStateAction<number>>;
  zoom: number;
};

export function HistoryMindMap({
  focusNodeId = null,
  mode,
  onNodeSelect,
  selectedNodeId,
  setZoom,
  zoom,
}: HistoryMindMapProps) {
  const router = useRouter();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [nodes, setNodes] = useState(makeInitialNodes);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isReframing, setIsReframing] = useState(false);
  const [stageSize, setStageSize] = useState({
    width: canvas.width,
    height: canvas.height,
  });
  const [colorWipe, setColorWipe] = useState<ColorWipeState | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef(nodes);
  const modeRef = useRef(mode);
  const panRef = useRef(pan);
  const zoomRef = useRef(zoom);
  const focusNodeRef = useRef(focusNodeId);
  const isReframingRef = useRef(false);
  const wipeActiveRef = useRef(false);
  const viewportAnimationRef = useRef<number | null>(null);
  const dragRef = useRef<{
    lastX: number;
    lastY: number;
  } | null>(null);
  const allLinks = useMemo(() => makeLinks(), []);
  const viewportMetrics = useMemo(() => {
    const baseScale = stageSize.height / referenceViewport.height;

    return {
      baseScale,
      originX: (stageSize.width - canvas.width * baseScale) / 2,
      originY: (stageSize.height - canvas.height * baseScale) / 2,
      scale: baseScale * zoom,
    };
  }, [stageSize, zoom]);
  const commitTargets = useMemo(
    () => ({
      chronological: makeCommitTargets("chronological"),
      teaching: makeCommitTargets("teaching"),
    }),
    [],
  );

  const stopViewportAnimation = useCallback(() => {
    if (viewportAnimationRef.current) {
      window.cancelAnimationFrame(viewportAnimationRef.current);
      viewportAnimationRef.current = null;
    }
    isReframingRef.current = false;
    setIsReframing(false);
  }, []);

  const setViewport = useCallback((nextPan: typeof pan, nextZoom: number) => {
    panRef.current = nextPan;
    zoomRef.current = nextZoom;
    setPan(nextPan);
    setZoom(nextZoom);
  }, [setZoom]);

  const animateViewport = useCallback(
    (targetPan: typeof pan, targetZoom: number, duration = REFRAME_DURATION_MS) => {
      if (viewportAnimationRef.current) {
        window.cancelAnimationFrame(viewportAnimationRef.current);
      }

      const startPan = panRef.current;
      const startZoom = zoomRef.current;
      const startTime = performance.now();

      isReframingRef.current = true;
      setIsReframing(true);

      const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

      const step = (timestamp: number) => {
        const progress = Math.min(1, (timestamp - startTime) / duration);
        const eased = easeOutCubic(progress);
        const nextPan = {
          x: startPan.x + (targetPan.x - startPan.x) * eased,
          y: startPan.y + (targetPan.y - startPan.y) * eased,
        };
        const nextZoom = startZoom + (targetZoom - startZoom) * eased;

        setViewport(nextPan, nextZoom);

        if (progress < 1) {
          viewportAnimationRef.current = window.requestAnimationFrame(step);
        } else {
          viewportAnimationRef.current = null;
          isReframingRef.current = false;
          setIsReframing(false);
        }
      };

      viewportAnimationRef.current = window.requestAnimationFrame(step);
    },
    [setViewport],
  );

  const updateMousePosition = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const baseScale = rect.height / referenceViewport.height;
    const originX = (rect.width - canvas.width * baseScale) / 2;
    const originY = (rect.height - canvas.height * baseScale) / 2;
    const graphScale = baseScale * zoomRef.current;
    const mx = (localX - originX - panRef.current.x) / graphScale;
    const my = (localY - originY - panRef.current.y) / graphScale;

    setMouse({ x: mx, y: my });
  };

  const handleMouseLeave = () => {
    setMouse(null);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (wipeActiveRef.current) {
      return;
    }
    stopViewportAnimation();
    event.preventDefault();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }

    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const currentZoom = zoomRef.current;
    const baseScale = rect.height / referenceViewport.height;
    const originX = (rect.width - canvas.width * baseScale) / 2;
    const originY = (rect.height - canvas.height * baseScale) / 2;
    const currentScale = baseScale * currentZoom;
    const factor = event.deltaY > 0 ? 0.92 : 1.08;
    const nextZoom = clampZoom(currentZoom * factor);
    const nextScale = baseScale * nextZoom;
    const graphX = (localX - originX - panRef.current.x) / currentScale;
    const graphY = (localY - originY - panRef.current.y) / currentScale;

    setViewport(
      {
        x: localX - originX - graphX * nextScale,
        y: localY - originY - graphY * nextScale,
      },
      nextZoom,
    );
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    updateMousePosition(event.clientX, event.clientY);
  };

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      wipeActiveRef.current ||
      event.button !== 0 ||
      (event.target as HTMLElement).closest(".history-node, .map-hud, .graph-card")
    ) {
      return;
    }

    dragRef.current = {
      lastX: event.clientX,
      lastY: event.clientY,
    };
    stopViewportAnimation();
    event.preventDefault();
  };

  const startColorWipe = (
    event: React.MouseEvent<HTMLAnchorElement>,
    nodeId: string,
  ) => {
    if (wipeActiveRef.current) {
      event.preventDefault();
      return;
    }
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();

    if (onNodeSelect) {
      onNodeSelect(nodeId);
      return;
    }

    const manifest = historyNodes.find((node) => node.id === nodeId);
    const topic = manifest ? topicById.get(manifest.theme) : undefined;
    if (!manifest || !topic) {
      router.push(`/nodes/${nodeId}`);
      return;
    }

    wipeActiveRef.current = true;
    dragRef.current = null;
    setHoveredNode(null);
    setMouse(null);
    try {
      const payload: WipeTransitionPayload = {
        nodeId,
        color: topic.color,
      };
      window.sessionStorage.setItem(
        WIPE_TRANSITION_STORAGE_KEY,
        JSON.stringify(payload),
      );
    } catch {
      // The transition is decorative, so navigation should continue even if storage is blocked.
    }
    setColorWipe({
      x: event.clientX,
      y: event.clientY,
      color: topic.color,
    });

    window.setTimeout(() => {
      router.push(`/nodes/${nodeId}`);
    }, WIPE_DURATION_MS);
  };

  useEffect(() => {
    nodeRef.current = nodes;
  }, [nodes]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    focusNodeRef.current = focusNodeId;
  }, [focusNodeId]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const updateStageSize = () => {
      const rect = stage.getBoundingClientRect();
      setStageSize({
        width: Math.max(1, rect.width),
        height: Math.max(1, rect.height),
      });
    };

    updateStageSize();

    const observer = new ResizeObserver(updateStageSize);
    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleWindowMouseMove = (event: MouseEvent) => {
      if (!dragRef.current || wipeActiveRef.current) {
        return;
      }

      const dx = event.clientX - dragRef.current.lastX;
      const dy = event.clientY - dragRef.current.lastY;

      dragRef.current = {
        lastX: event.clientX,
        lastY: event.clientY,
      };
      setPan((currentPan) => {
        const nextPan = {
          x: currentPan.x + dx,
          y: currentPan.y + dy,
        };
        panRef.current = nextPan;
        return nextPan;
      });
      updateMousePosition(event.clientX, event.clientY);
    };

    const handleWindowMouseUp = () => {
      dragRef.current = null;
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let raf = 0;

    const tick = () => {
      const nextNodes = nodeRef.current.map((node) => ({ ...node }));
      const nodeMap = new Map(nextNodes.map((node) => [node.id, node]));
      const currentMode = modeRef.current;

      nextNodes.forEach((node, index) => {
        const manifest = historyNodes[index];

        if (currentMode === "topic") {
          const topicCenter = getTopicCenter(manifest.theme);

          node.vx += (canvas.width / 2 - node.x) * 0.0008;
          node.vy += (canvas.height / 2 - node.y) * 0.0008;
          node.vx += (topicCenter.x - node.x) * 0.0035;
          node.vy += (topicCenter.y - node.y) * 0.0035;
        } else {
          const target = commitTargets[currentMode].get(node.id);

          if (target) {
            node.vx += (target.x - node.x) * 0.026;
            node.vy += (target.y - node.y) * 0.026;
          }
        }
      });

      allLinks.forEach((link) => {
        const source = nodeMap.get(link.source);
        const target = nodeMap.get(link.target);

        if (!source || !target) {
          return;
        }

        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const isActiveMode = link.modes.includes(currentMode);
        if (!isActiveMode) {
          return;
        }

        const desiredDistance = currentMode === "topic" ? 150 : 118;
        const strength = currentMode === "topic" ? 0.018 : 0.006;
        const pull = (distance - desiredDistance) * strength;
        const fx = (dx / distance) * pull;
        const fy = (dy / distance) * pull;

        source.vx += fx;
        source.vy += fy;
        target.vx -= fx;
        target.vy -= fy;
      });

      for (let i = 0; i < nextNodes.length; i += 1) {
        for (let j = i + 1; j < nextNodes.length; j += 1) {
          const a = nextNodes[i];
          const b = nextNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.max(18, Math.hypot(dx, dy));
          const minDistance = a.radius + b.radius + (currentMode === "topic" ? 30 : 16);
          const repel = Math.min(
            currentMode === "topic" ? 4.2 : 2.1,
            (minDistance * minDistance) / (distance * distance),
          );
          const fx = (dx / distance) * repel;
          const fy = (dy / distance) * repel;

          a.vx -= fx;
          a.vy -= fy;
          b.vx += fx;
          b.vy += fy;
        }
      }

      nextNodes.forEach((node) => {
        node.vx *= 0.82;
        node.vy *= 0.82;
        node.x = Math.min(canvas.width - 90, Math.max(90, node.x + node.vx));
        node.y = Math.min(canvas.height - 72, Math.max(72, node.y + node.vy));
      });

      nodeRef.current = nextNodes;

      const focusedNode = focusNodeRef.current
        ? nextNodes.find((node) => node.id === focusNodeRef.current)
        : null;

      if (
        focusedNode &&
        !dragRef.current &&
        !wipeActiveRef.current &&
        !isReframingRef.current
      ) {
        const nextZoom = Math.max(zoomRef.current, FOCUS_ZOOM);
        const nextScale = viewportMetrics.baseScale * nextZoom;

        setViewport(
          {
            x:
              stageSize.width * FOCUS_PAN_X -
              viewportMetrics.originX -
              focusedNode.x * nextScale,
            y:
              stageSize.height * FOCUS_PAN_Y -
              viewportMetrics.originY -
              focusedNode.y * nextScale,
          },
          nextZoom,
        );
      }

      frame += 1;

      if (frame % 2 === 0) {
        setNodes(nextNodes);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [
    allLinks,
    commitTargets,
    setViewport,
    stageSize.height,
    stageSize.width,
    viewportMetrics.baseScale,
    viewportMetrics.originX,
    viewportMetrics.originY,
  ]);

  const nodePositions = useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );

  useEffect(() => {
    if (!focusNodeId) {
      return;
    }

    const selectedPosition = nodeRef.current.find((node) => node.id === focusNodeId);
    if (!selectedPosition) {
      return;
    }

    const nextZoom = Math.max(zoomRef.current, FOCUS_ZOOM);
    const nextScale = viewportMetrics.baseScale * nextZoom;
    const nextPan = {
      x:
        stageSize.width * FOCUS_PAN_X -
        viewportMetrics.originX -
        selectedPosition.x * nextScale,
      y:
        stageSize.height * FOCUS_PAN_Y -
        viewportMetrics.originY -
        selectedPosition.y * nextScale,
    };

    animateViewport(nextPan, nextZoom);
  }, [
    animateViewport,
    focusNodeId,
    stageSize.height,
    stageSize.width,
    viewportMetrics.originX,
    viewportMetrics.originY,
    viewportMetrics.baseScale,
  ]);

  useEffect(() => {
    return stopViewportAnimation;
  }, [stopViewportAnimation]);

  const visibleLinks = useMemo(() => {
    return allLinks
      .filter((link) => link.modes.includes(mode))
      .map((link) => ({
        ...link,
        sourceNode: historyNodes.find((node) => node.id === link.source),
        targetNode: historyNodes.find((node) => node.id === link.target),
        sourcePosition: nodePositions.get(link.source),
        targetPosition: nodePositions.get(link.target),
      }));
  }, [allLinks, mode, nodePositions]);

  const focusedNodeId = hoveredNode ?? selectedNodeId ?? focusNodeId ?? null;
  const shouldExpandAll = zoom >= EXPAND_ALL_ZOOM;

  const gridLevelExact = -Math.log2(viewportMetrics.scale);
  const gridLevelLow = Math.floor(gridLevelExact);
  const gridLevelHigh = Math.ceil(gridLevelExact);
  const gridFraction = gridLevelExact - gridLevelLow;
  const gridStepLow = GRID_BASE * Math.pow(2, gridLevelLow) * viewportMetrics.scale;
  const gridStepHigh = GRID_BASE * Math.pow(2, gridLevelHigh) * viewportMetrics.scale;
  const wrapOffset = (value: number, step: number) =>
    step > 0 ? ((value % step) + step) % step : 0;
  const gridOffsetLowX = wrapOffset(viewportMetrics.originX + pan.x, gridStepLow);
  const gridOffsetLowY = wrapOffset(viewportMetrics.originY + pan.y, gridStepLow);
  const gridOffsetHighX = wrapOffset(viewportMetrics.originX + pan.x, gridStepHigh);
  const gridOffsetHighY = wrapOffset(viewportMetrics.originY + pan.y, gridStepHigh);

  return (
    <main className="mindmap-shell" aria-label="History revision mind map">
      <section
        className={[
          "map-stage",
          colorWipe ? "is-wiping" : "",
          isReframing ? "is-reframing" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        ref={stageRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onWheel={handleWheel}
      >
        <div
          className="map-grid"
          aria-hidden="true"
          style={{
            backgroundSize: `${gridStepLow}px ${gridStepLow}px`,
            backgroundPosition: `${gridOffsetLowX}px ${gridOffsetLowY}px`,
            opacity: 1 - gridFraction,
          }}
        />
        <div
          className="map-grid"
          aria-hidden="true"
          style={{
            backgroundSize: `${gridStepHigh}px ${gridStepHigh}px`,
            backgroundPosition: `${gridOffsetHighX}px ${gridOffsetHighY}px`,
            opacity: gridFraction,
          }}
        />
        <div
          className="graph-viewport"
          style={
            {
              width: `${canvas.width}px`,
              height: `${canvas.height}px`,
              transform: `translate3d(${viewportMetrics.originX + pan.x}px, ${
                viewportMetrics.originY + pan.y
              }px, 0) scale(${viewportMetrics.scale})`,
            } as React.CSSProperties
          }
        >
          <svg
            className="map-canvas"
            viewBox={`0 0 ${canvas.width} ${canvas.height}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`History map showing ${modeLabels[mode].toLowerCase()} links`}
          >
            {topics.map((topic) => {
              const bounds = getTopicBounds(topic.id, nodePositions);
  
              return (
                <g key={topic.id} className="topic-group">
                  <rect
                    x={bounds.x}
                    y={bounds.y}
                    width={bounds.width}
                    height={bounds.height}
                    rx="120"
                    fill={topic.color}
                    fillOpacity={0.07}
                  />
                </g>
              );
            })}

            <g className={`links links-${mode}`}>
              {visibleLinks.map((link) => {
                if (
                  !link.sourceNode ||
                  !link.targetNode ||
                  !link.sourcePosition ||
                  !link.targetPosition
                ) {
                  return null;
                }
  
                const isModeLink = link.modes.includes(mode);
                const isActive =
                  hoveredNode === null ||
                  hoveredNode === link.source ||
                  hoveredNode === link.target;
                const sourceTopic = topicById.get(link.sourceNode.theme);
  
                return (
                  <line
                    key={`${link.source}-${link.target}`}
                    x1={link.sourcePosition.x}
                    y1={link.sourcePosition.y}
                    x2={link.targetPosition.x}
                    y2={link.targetPosition.y}
                    className={[
                      "link",
                      isModeLink ? "is-mode-link" : "",
                      isActive ? "is-visible" : "",
                    ].join(" ")}
                    style={
                      {
                        "--link-color": sourceTopic?.color,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </g>
          </svg>

          <div className="node-layer" aria-label="Map nodes">
            {historyNodes.map((node) => {
              const topic = topicById.get(node.theme);
              const position = nodePositions.get(node.id);
              const isDimmed =
                focusedNodeId !== null &&
                focusedNodeId !== node.id &&
                !isLinked(node.id, focusedNodeId, mode);
  
              if (!position) {
                return null;
              }
  
              const isHovered = hoveredNode === node.id;
              const isSelected = selectedNodeId === node.id;
              const isFocusedByFlashcard = focusNodeId === node.id;
              const distance = mouse
                ? Math.hypot(mouse.x - position.x, mouse.y - position.y)
                : Infinity;
              const isExpanded =
                shouldExpandAll ||
                isHovered ||
                isSelected ||
                isFocusedByFlashcard ||
                distance < PROXIMITY_RADIUS;
  
              return (
                <Link
                  key={node.id}
                  href={`/nodes/${node.id}`}
                  className={[
                    "history-node",
                    isDimmed ? "is-dimmed" : "",
                    isSelected ? "is-selected" : "",
                    isExpanded ? "is-expanded" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={
                    {
                      "--node-y": `${position.y}px`,
                      "--node-x": `${position.x}px`,
                      "--node-color": topic?.color,
                    } as React.CSSProperties
                  }
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onFocus={() => setHoveredNode(node.id)}
                  onBlur={() => setHoveredNode(null)}
                  onClick={(event) => startColorWipe(event, node.id)}
                >
                  <span className="node-name">{node.name}</span>
                  <span className="node-popover" role="presentation">
                    <strong>{formatHistoricalDate(node.date)}</strong>
                    {node.summary}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {colorWipe ? (
          <div
            className="color-wipe"
            aria-hidden="true"
            style={
              {
                "--wipe-x": `${colorWipe.x}px`,
                "--wipe-y": `${colorWipe.y}px`,
                "--wipe-color": colorWipe.color,
              } as React.CSSProperties
            }
          />
        ) : null}
      </section>
    </main>
  );
}
