import { historyNodes } from "@/app/data/history-map";
import { mapCanvas, mapLayouts } from "@/app/data/generated-map-layouts";
import type { LinkMode } from "@/app/data/history-types";

type WorkerMessage =
  | { type: "start"; mode: LinkMode }
  | { type: "mode"; mode: LinkMode };

type PhysicsNode = {
  id: string;
  radius: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
};

const workerScope = globalThis as unknown as {
  onmessage: ((event: MessageEvent<WorkerMessage>) => void) | null;
  postMessage: (message: { positions: Float32Array; type: "positions" }, transfer: Transferable[]) => void;
};
const modes: LinkMode[] = ["chronological", "teaching", "topic"];
const indexById = new Map(historyNodes.map((node, index) => [node.id, index]));
const linksByMode = Object.fromEntries(
  modes.map((mode) => {
    const seen = new Set<string>();
    const links: Array<[number, number]> = [];
    historyNodes.forEach((node) => {
      node.links[mode].forEach((targetId) => {
        const sourceIndex = indexById.get(node.id);
        const targetIndex = indexById.get(targetId);
        if (sourceIndex === undefined || targetIndex === undefined) return;
        const key = [sourceIndex, targetIndex].sort((a, b) => a - b).join("-");
        if (seen.has(key)) return;
        seen.add(key);
        links.push([sourceIndex, targetIndex]);
      });
    });
    return [mode, links];
  }),
) as Record<LinkMode, Array<[number, number]>>;

let mode: LinkMode = "topic";
let nodes: PhysicsNode[] = [];
let frame = 0;

function reset(nextMode: LinkMode) {
  mode = nextMode;
  nodes = historyNodes.map((node) => {
    const position = mapLayouts[nextMode][node.id];
    return {
      id: node.id,
      radius: position.radius,
      vx: 0,
      vy: 0,
      x: position.x,
      y: position.y,
    };
  });
}

function tick() {
  if (nodes.length === 0) return;
  const targets = mapLayouts[mode];
  const targetStrength = mode === "topic" ? 0.004 : 0.018;

  nodes.forEach((node) => {
    const target = targets[node.id];
    node.vx += (target.x - node.x) * targetStrength;
    node.vy += (target.y - node.y) * targetStrength;
  });

  linksByMode[mode].forEach(([sourceIndex, targetIndex]) => {
    const source = nodes[sourceIndex];
    const target = nodes[targetIndex];
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const desiredDistance = mode === "topic" ? 150 : 118;
    const strength = mode === "topic" ? 0.012 : 0.005;
    const pull = (distance - desiredDistance) * strength;
    const fx = (dx / distance) * pull;
    const fy = (dy / distance) * pull;
    source.vx += fx;
    source.vy += fy;
    target.vx -= fx;
    target.vy -= fy;
  });

  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distance = Math.max(18, Math.hypot(dx, dy));
      const minDistance = a.radius + b.radius + (mode === "topic" ? 30 : 16);
      if (distance > minDistance * 2.4) continue;
      const repel = Math.min(
        mode === "topic" ? 4.2 : 2.1,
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

  nodes.forEach((node) => {
    node.vx *= 0.82;
    node.vy *= 0.82;
    node.x = Math.min(mapCanvas.width - 90, Math.max(90, node.x + node.vx));
    node.y = Math.min(mapCanvas.height - 72, Math.max(72, node.y + node.vy));
  });

  frame += 1;
  if (frame % 2 !== 0) return;
  const positions = new Float32Array(nodes.length * 2);
  nodes.forEach((node, index) => {
    positions[index * 2] = node.x;
    positions[index * 2 + 1] = node.y;
  });
  workerScope.postMessage({ type: "positions", positions }, [positions.buffer]);
}

workerScope.onmessage = (event) => {
  if (event.data.type === "start") {
    reset(event.data.mode);
    return;
  }
  mode = event.data.mode;
};

setInterval(tick, 16);
