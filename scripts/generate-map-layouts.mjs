import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

const root = process.cwd();
const registryFile = join(root, "app", "data", "generated-node-registry.ts");
const topicsFile = join(root, "app", "data", "topics.ts");
const outFile = join(root, "app", "data", "generated-map-layouts.ts");
const modes = ["chronological", "teaching", "topic"];

function getProperty(object, name) {
  return object.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) &&
      ((ts.isIdentifier(property.name) && property.name.text === name) ||
        (ts.isStringLiteral(property.name) && property.name.text === name)),
  );
}

function getStringProperty(object, name) {
  const property = getProperty(object, name);
  if (!property || !ts.isPropertyAssignment(property) || !ts.isStringLiteral(property.initializer)) {
    throw new Error(`Expected string property ${name}`);
  }
  return property.initializer.text;
}

function getStringArrayProperty(object, name) {
  const property = getProperty(object, name);
  if (!property || !ts.isPropertyAssignment(property) || !ts.isArrayLiteralExpression(property.initializer)) {
    throw new Error(`Expected string array property ${name}`);
  }
  return property.initializer.elements.map((element) => {
    if (!ts.isStringLiteral(element)) {
      throw new Error(`Expected string in ${name}`);
    }
    return element.text;
  });
}

function findExportedObject(sourceText, variableName, fileName) {
  const source = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.Latest, true);
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || declaration.name.text !== variableName) continue;
      let initializer = declaration.initializer;
      if (initializer && ts.isCallExpression(initializer)) {
        initializer = initializer.arguments[0];
      }
      if (initializer && ts.isObjectLiteralExpression(initializer)) {
        return initializer;
      }
      if (initializer && ts.isArrayLiteralExpression(initializer)) {
        return initializer;
      }
    }
  }
  throw new Error(`Could not find ${variableName} in ${fileName}`);
}

async function readNodes() {
  const registrySource = await readFile(registryFile, "utf8");
  const slugs = Array.from(
    registrySource.matchAll(/from "@\/app\/nodes\/([^/]+)\/manifest"/g),
    (match) => match[1],
  );

  return Promise.all(
    slugs.map(async (slug) => {
      const manifestFile = join(root, "app", "nodes", slug, "manifest.ts");
      const source = await readFile(manifestFile, "utf8");
      const object = findExportedObject(source, "node", manifestFile);
      const linksProperty = getProperty(object, "links");
      if (
        !linksProperty ||
        !ts.isPropertyAssignment(linksProperty) ||
        !ts.isObjectLiteralExpression(linksProperty.initializer)
      ) {
        throw new Error(`Expected links object in ${manifestFile}`);
      }

      return {
        id: getStringProperty(object, "id"),
        name: getStringProperty(object, "name"),
        theme: getStringProperty(object, "theme"),
        links: Object.fromEntries(
          modes.map((mode) => [
            mode,
            getStringArrayProperty(linksProperty.initializer, mode),
          ]),
        ),
      };
    }),
  );
}

async function readTopicIds() {
  const source = await readFile(topicsFile, "utf8");
  const topics = findExportedObject(source, "topics", topicsFile);
  if (!ts.isArrayLiteralExpression(topics)) {
    throw new Error("Expected topics to be an array");
  }
  return topics.elements.map((element) => {
    if (!ts.isObjectLiteralExpression(element)) {
      throw new Error("Expected topic object");
    }
    return getStringProperty(element, "id");
  });
}

const historyNodes = await readNodes();
const topicIds = await readTopicIds();
const canvas = {
  width: Math.max(2200, historyNodes.length * 68),
  height: Math.max(1500, historyNodes.length * 52),
};
const preferredTopicCenters = {
  revolution: { x: 370, y: 270 },
  rights: { x: 500, y: 560 },
  empire: { x: 860, y: 260 },
  industry: { x: 910, y: 560 },
  war: { x: 1110, y: 410 },
};
const topicCenters = new Map(
  topicIds.map((topicId, index) => {
    const preferredCenter = preferredTopicCenters[topicId];
    if (preferredCenter) return [topicId, preferredCenter];
    const angle = -Math.PI / 2 + (index / Math.max(1, topicIds.length)) * Math.PI * 2;
    return [
      topicId,
      {
        x: canvas.width / 2 + Math.cos(angle) * 440,
        y: canvas.height / 2 + Math.sin(angle) * 260,
      },
    ];
  }),
);

function getTopicCenter(topicId) {
  return topicCenters.get(topicId) ?? { x: canvas.width / 2, y: canvas.height / 2 };
}

function makeInitialNodes() {
  const topicCounts = new Map();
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

function makeLinks() {
  const mergedLinks = new Map();
  historyNodes.forEach((node) => {
    modes.forEach((mode) => {
      node.links[mode].forEach((target) => {
        const key = [node.id, target].sort().join("--");
        const existing = mergedLinks.get(key);
        if (existing) existing.modes.push(mode);
        else mergedLinks.set(key, { source: node.id, target, modes: [mode] });
      });
    });
  });
  return Array.from(mergedLinks.values());
}

function makeCommitTargets(mode) {
  const depthById = new Map(historyNodes.map((node) => [node.id, 0]));
  const activeEdges = historyNodes.flatMap((node) =>
    node.links[mode].map((target) => ({ source: node.id, target })),
  );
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
  const targets = new Map();
  for (let depth = 0; depth <= maxDepth; depth += 1) {
    const nodesAtDepth = historyNodes.filter((node) => depthById.get(node.id) === depth);
    const laneWidth = mode === "chronological" ? 190 : 170;
    const y = maxDepth === 0 ? canvas.height / 2 : 110 + (depth / maxDepth) * (canvas.height - 220);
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

const allLinks = makeLinks();
const commitTargets = {
  chronological: makeCommitTargets("chronological"),
  teaching: makeCommitTargets("teaching"),
};

function simulate(mode) {
  const nodes = makeInitialNodes();
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  let settledFrames = 0;
  let iterations = 0;

  for (; iterations < 3600 && settledFrames < 90; iterations += 1) {
    nodes.forEach((node, index) => {
      const manifest = historyNodes[index];
      if (mode === "topic") {
        const topicCenter = getTopicCenter(manifest.theme);
        node.vx += (canvas.width / 2 - node.x) * 0.0008;
        node.vy += (canvas.height / 2 - node.y) * 0.0008;
        node.vx += (topicCenter.x - node.x) * 0.0035;
        node.vy += (topicCenter.y - node.y) * 0.0035;
      } else {
        const target = commitTargets[mode].get(node.id);
        if (target) {
          node.vx += (target.x - node.x) * 0.026;
          node.vy += (target.y - node.y) * 0.026;
        }
      }
    });

    allLinks.forEach((link) => {
      if (!link.modes.includes(mode)) return;
      const source = nodeMap.get(link.source);
      const target = nodeMap.get(link.target);
      if (!source || !target) return;
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const desiredDistance = mode === "topic" ? 150 : 118;
      const strength = mode === "topic" ? 0.018 : 0.006;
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

    let maxSpeed = 0;
    nodes.forEach((node) => {
      node.vx *= 0.82;
      node.vy *= 0.82;
      node.x = Math.min(canvas.width - 90, Math.max(90, node.x + node.vx));
      node.y = Math.min(canvas.height - 72, Math.max(72, node.y + node.vy));
      maxSpeed = Math.max(maxSpeed, Math.hypot(node.vx, node.vy));
    });
    settledFrames = iterations > 500 && maxSpeed < 0.02 ? settledFrames + 1 : 0;
  }

  console.log(`[map-layouts] ${mode}: ${iterations} accelerated physics steps`);
  return Object.fromEntries(
    nodes.map((node) => [
      node.id,
      {
        x: Number(node.x.toFixed(3)),
        y: Number(node.y.toFixed(3)),
        radius: Number(node.radius.toFixed(3)),
      },
    ]),
  );
}

const layouts = Object.fromEntries(modes.map((mode) => [mode, simulate(mode)]));
await writeFile(
  outFile,
  `// This file is generated by scripts/generate-map-layouts.mjs.\n` +
    `// Stable coordinates are calculated during predev/prebuild; do not edit by hand.\n\n` +
    `import type { LinkMode } from "@/app/data/history-types";\n\n` +
    `export type MapPosition = { x: number; y: number; radius: number };\n` +
    `export const mapCanvas = ${JSON.stringify(canvas)} as const;\n` +
    `export const mapLayouts: Record<LinkMode, Record<string, MapPosition>> = ${JSON.stringify(layouts)};\n`,
);
