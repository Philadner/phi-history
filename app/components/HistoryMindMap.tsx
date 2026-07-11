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
  mapCanvas,
  mapLayouts,
  type MapPosition,
} from "@/app/data/generated-map-layouts";
import {
  type WipeTransitionPayload,
  WIPE_TRANSITION_STORAGE_KEY,
} from "@/app/components/wipeTransition";

type SimLink = {
  source: string;
  target: string;
  modes: LinkMode[];
};

const referenceViewport = {
  width: 1400,
  height: 820,
};

const canvas = mapCanvas;

const modeLabels: Record<LinkMode, string> = {
  chronological: "Chronology",
  teaching: "Related",
  topic: "Topic web",
};
const nodeIndexById = new Map(historyNodes.map((node, index) => [node.id, index]));
const nodeIndicesByTopic = new Map<TopicId, number[]>(
  topics.map((topic) => [
    topic.id,
    historyNodes.flatMap((node, index) => (node.theme === topic.id ? [index] : [])),
  ]),
);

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
  positions: Map<string, MapPosition>,
) {
  const matchingNodes = historyNodes
    .filter((node) => node.theme === topicId)
    .map((node) => positions.get(node.id))
    .filter((node): node is MapPosition => Boolean(node));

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

type PointerPoint = {
  x: number;
  y: number;
};

type GestureState = {
  center: PointerPoint;
  distance: number | null;
};

type HistoryMindMapProps = {
  focusNodeId?: string | null;
  mode: LinkMode;
  onNodeSelect?: (nodeId: string) => void;
  selectedNodeId?: string | null;
  graphicsQuality: GraphicsQuality;
  simulationQuality: SimulationQuality;
  setZoom: Dispatch<SetStateAction<number>>;
  zoom: number;
};

export type GraphicsQuality = "performance" | "quality";
export type SimulationQuality = "potato" | "fast" | "quality";

export function HistoryMindMap({
  focusNodeId = null,
  graphicsQuality,
  mode,
  onNodeSelect,
  selectedNodeId,
  setZoom,
  simulationQuality,
  zoom,
}: HistoryMindMapProps) {
  const router = useRouter();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [qualityBaseMode, setQualityBaseMode] = useState<LinkMode>(mode);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isReframing, setIsReframing] = useState(false);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: canvas.width,
    height: canvas.height,
  });
  const [colorWipe, setColorWipe] = useState<ColorWipeState | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef(mode);
  const physicsWorkerRef = useRef<Worker | null>(null);
  const lineAnimationRef = useRef<number | null>(null);
  const previousModeRef = useRef(mode);
  const panRef = useRef(pan);
  const zoomRef = useRef(zoom);
  const isReframingRef = useRef(false);
  const wipeActiveRef = useRef(false);
  const viewportAnimationRef = useRef<number | null>(null);
  const pointersRef = useRef(new Map<number, PointerPoint>());
  const gestureRef = useRef<GestureState | null>(null);
  const allLinks = useMemo(() => makeLinks(), []);
  const layoutMode = simulationQuality === "quality" ? qualityBaseMode : mode;
  const nodePositions = useMemo(
    () => new Map(Object.entries(mapLayouts[layoutMode])),
    [layoutMode],
  );
  const viewportMetrics = useMemo(() => {
    const baseScale = stageSize.height / referenceViewport.height;

    return {
      baseScale,
      originX: (stageSize.width - canvas.width * baseScale) / 2,
      originY: (stageSize.height - canvas.height * baseScale) / 2,
      scale: baseScale * zoom,
    };
  }, [stageSize, zoom]);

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

  const getPanForNode = useCallback(
    (node: MapPosition, nextZoom: number) => {
      const nextScale = viewportMetrics.baseScale * nextZoom;

      return {
        x:
          stageSize.width * FOCUS_PAN_X -
          viewportMetrics.originX -
          node.x * nextScale,
        y:
          stageSize.height * FOCUS_PAN_Y -
          viewportMetrics.originY -
          node.y * nextScale,
      };
    },
    [
      stageSize.height,
      stageSize.width,
      viewportMetrics.baseScale,
      viewportMetrics.originX,
      viewportMetrics.originY,
    ],
  );

  const animateViewport = useCallback(
    (targetPan: typeof pan, targetZoom: number) => {
      if (viewportAnimationRef.current) {
        window.cancelAnimationFrame(viewportAnimationRef.current);
      }

      const startPan = panRef.current;
      const startZoom = zoomRef.current;
      const startTime = performance.now();
      const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

      isReframingRef.current = true;
      setIsReframing(true);

      const step = (timestamp: number) => {
        const progress = Math.min(1, (timestamp - startTime) / REFRAME_DURATION_MS);
        const eased = easeOutCubic(progress);
        const nextZoom = startZoom + (targetZoom - startZoom) * eased;
        const nextPan = {
          x: startPan.x + (targetPan.x - startPan.x) * eased,
          y: startPan.y + (targetPan.y - startPan.y) * eased,
        };

        setViewport(nextPan, nextZoom);

        if (progress < 1) {
          viewportAnimationRef.current = window.requestAnimationFrame(step);
          return;
        }

        viewportAnimationRef.current = null;
        isReframingRef.current = false;
        setIsReframing(false);
        setViewport(targetPan, targetZoom);
      };

      viewportAnimationRef.current = window.requestAnimationFrame(step);
    },
    [setViewport],
  );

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

  const getGestureState = (points: PointerPoint[]): GestureState | null => {
    if (points.length === 0) return null;
    if (points.length === 1) {
      return { center: points[0], distance: null };
    }
    const [first, second] = points;
    return {
      center: {
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
      },
      distance: Math.hypot(second.x - first.x, second.y - first.y),
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      wipeActiveRef.current ||
      (event.pointerType === "mouse" && event.button !== 0) ||
      (pointersRef.current.size === 0 &&
        (event.target as HTMLElement).closest(".history-node, .map-hud, .graph-card"))
    ) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    gestureRef.current = getGestureState(Array.from(pointersRef.current.values()));
    stopViewportAnimation();
    event.preventDefault();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(event.pointerId) || wipeActiveRef.current) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const nextGesture = getGestureState(Array.from(pointersRef.current.values()));
    const previousGesture = gestureRef.current;
    if (!nextGesture || !previousGesture) return;

    if (nextGesture.distance === null || previousGesture.distance === null) {
      const dx = nextGesture.center.x - previousGesture.center.x;
      const dy = nextGesture.center.y - previousGesture.center.y;
      setPan((currentPan) => {
        const nextPan = { x: currentPan.x + dx, y: currentPan.y + dy };
        panRef.current = nextPan;
        return nextPan;
      });
    } else {
      const rect = stageRef.current?.getBoundingClientRect();
      if (rect && previousGesture.distance > 0) {
        const currentZoom = zoomRef.current;
        const nextZoom = clampZoom(
          currentZoom * (nextGesture.distance / previousGesture.distance),
        );
        const baseScale = rect.height / referenceViewport.height;
        const originX = (rect.width - canvas.width * baseScale) / 2;
        const originY = (rect.height - canvas.height * baseScale) / 2;
        const currentScale = baseScale * currentZoom;
        const nextScale = baseScale * nextZoom;
        const previousLocalX = previousGesture.center.x - rect.left;
        const previousLocalY = previousGesture.center.y - rect.top;
        const nextLocalX = nextGesture.center.x - rect.left;
        const nextLocalY = nextGesture.center.y - rect.top;
        const graphX = (previousLocalX - originX - panRef.current.x) / currentScale;
        const graphY = (previousLocalY - originY - panRef.current.y) / currentScale;

        setViewport(
          {
            x: nextLocalX - originX - graphX * nextScale,
            y: nextLocalY - originY - graphY * nextScale,
          },
          nextZoom,
        );
      }
    }

    gestureRef.current = nextGesture;
    event.preventDefault();
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    gestureRef.current = getGestureState(Array.from(pointersRef.current.values()));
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
    pointersRef.current.clear();
    gestureRef.current = null;
    setHoveredNode(null);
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
    zoomRef.current = zoom;
  }, [zoom]);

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
    modeRef.current = mode;
    physicsWorkerRef.current?.postMessage({ type: "mode", mode });
  }, [mode]);

  useEffect(() => {
    if (simulationQuality !== "quality") {
      physicsWorkerRef.current?.terminate();
      physicsWorkerRef.current = null;
      return;
    }

    const startingMode = modeRef.current;
    setQualityBaseMode(startingMode);
    const worker = new Worker(new URL("./mapPhysics.worker.ts", import.meta.url));
    physicsWorkerRef.current = worker;
    worker.onmessage = (event: MessageEvent<{ positions: Float32Array; type: "positions" }>) => {
      if (event.data.type !== "positions") return;
      const root = stageRef.current;
      if (!root) return;
      const positions = event.data.positions;

      root.querySelectorAll<HTMLElement>(".history-node[data-node-index]").forEach((element) => {
        const index = Number(element.dataset.nodeIndex);
        element.style.setProperty("--node-x", `${positions[index * 2]}px`);
        element.style.setProperty("--node-y", `${positions[index * 2 + 1]}px`);
      });
      root.querySelectorAll<SVGLineElement>("line[data-source-index]").forEach((line) => {
        const sourceIndex = Number(line.dataset.sourceIndex);
        const targetIndex = Number(line.dataset.targetIndex);
        line.setAttribute("x1", String(positions[sourceIndex * 2]));
        line.setAttribute("y1", String(positions[sourceIndex * 2 + 1]));
        line.setAttribute("x2", String(positions[targetIndex * 2]));
        line.setAttribute("y2", String(positions[targetIndex * 2 + 1]));
      });
      root.querySelectorAll<SVGRectElement>("rect[data-topic-id]").forEach((rect) => {
        const topicId = rect.dataset.topicId as TopicId;
        const indices = nodeIndicesByTopic.get(topicId) ?? [];
        if (indices.length === 0) return;
        const pad = 58;
        const ys = indices.map((index) => positions[index * 2 + 1]);
        const left = Math.max(
          10,
          Math.min(
            ...indices.map(
              (index) => positions[index * 2] - mapLayouts.topic[historyNodes[index].id].radius,
            ),
          ) - pad,
        );
        const right = Math.min(
          canvas.width - 10,
          Math.max(
            ...indices.map(
              (index) => positions[index * 2] + mapLayouts.topic[historyNodes[index].id].radius,
            ),
          ) + pad,
        );
        const top = Math.max(10, Math.min(...ys) - 34 - pad);
        const bottom = Math.min(canvas.height - 10, Math.max(...ys) + 34 + pad);
        rect.setAttribute("x", String(left));
        rect.setAttribute("y", String(top));
        rect.setAttribute("width", String(right - left));
        rect.setAttribute("height", String(bottom - top));
      });
    };
    worker.postMessage({ type: "start", mode: startingMode });

    return () => {
      worker.terminate();
      if (physicsWorkerRef.current === worker) {
        physicsWorkerRef.current = null;
      }
    };
  }, [simulationQuality]);

  useEffect(() => {
    const previousMode = previousModeRef.current;
    previousModeRef.current = mode;
    if (lineAnimationRef.current !== null) {
      window.cancelAnimationFrame(lineAnimationRef.current);
      lineAnimationRef.current = null;
    }
    if (simulationQuality !== "fast" || previousMode === mode) {
      return;
    }

    const duration = 720;
    const startedAt = performance.now();
    const easeOutBack = (progress: number) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(progress - 1, 3) + c1 * Math.pow(progress - 1, 2);
    };

    const frame = (timestamp: number) => {
      const root = stageRef.current;
      if (!root) return;
      const progress = Math.min(1, (timestamp - startedAt) / duration);
      const eased = easeOutBack(progress);

      root.querySelectorAll<SVGLineElement>("line[data-source-index]").forEach((line) => {
        const sourceIndex = Number(line.dataset.sourceIndex);
        const targetIndex = Number(line.dataset.targetIndex);
        const sourceId = historyNodes[sourceIndex].id;
        const targetId = historyNodes[targetIndex].id;
        const oldSource = mapLayouts[previousMode][sourceId];
        const oldTarget = mapLayouts[previousMode][targetId];
        const newSource = mapLayouts[mode][sourceId];
        const newTarget = mapLayouts[mode][targetId];
        const mix = (from: number, to: number) => from + (to - from) * eased;
        line.setAttribute("x1", String(mix(oldSource.x, newSource.x)));
        line.setAttribute("y1", String(mix(oldSource.y, newSource.y)));
        line.setAttribute("x2", String(mix(oldTarget.x, newTarget.x)));
        line.setAttribute("y2", String(mix(oldTarget.y, newTarget.y)));
      });

      if (progress < 1) {
        lineAnimationRef.current = window.requestAnimationFrame(frame);
      } else {
        lineAnimationRef.current = null;
      }
    };

    lineAnimationRef.current = window.requestAnimationFrame(frame);
    return () => {
      if (lineAnimationRef.current !== null) {
        window.cancelAnimationFrame(lineAnimationRef.current);
        lineAnimationRef.current = null;
      }
    };
  }, [mode, simulationQuality]);

  useEffect(() => {
    if (!focusNodeId) {
      return;
    }

    const selectedPosition = nodePositions.get(focusNodeId);
    if (!selectedPosition) {
      return;
    }

    const nextZoom = Math.max(zoomRef.current, FOCUS_ZOOM);
    animateViewport(getPanForNode(selectedPosition, nextZoom), nextZoom);
  }, [animateViewport, focusNodeId, getPanForNode, nodePositions]);

  useEffect(() => {
    return () => {
      stopViewportAnimation();
      physicsWorkerRef.current?.terminate();
      if (lineAnimationRef.current !== null) {
        window.cancelAnimationFrame(lineAnimationRef.current);
      }
    };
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
    <main
      className={`mindmap-shell simulation-${simulationQuality} graphics-${graphicsQuality}`}
      aria-label="History revision mind map"
    >
      <section
        className={[
          "map-stage",
          colorWipe ? "is-wiping" : "",
          isReframing ? "is-reframing" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        ref={stageRef}
        onPointerCancel={handlePointerEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onMouseLeave={() => setHoveredNode(null)}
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
                    data-topic-id={topic.id}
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
                    data-source-index={nodeIndexById.get(link.source)}
                    data-target-index={nodeIndexById.get(link.target)}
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
              const isExpanded =
                shouldExpandAll ||
                isHovered ||
                isSelected ||
                isFocusedByFlashcard;
  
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
                  data-node-index={nodeIndexById.get(node.id)}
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
