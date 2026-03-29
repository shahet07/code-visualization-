const samples = {
  javascript: `import { fetchUsers } from "./api";

async function buildDashboard() {
  const users = await fetchUsers();
  const activeUsers = users.filter((user) => user.active);

  if (activeUsers.length === 0) {
    return "No active users";
  }

  for (const user of activeUsers) {
    console.log(user.name);
  }

  return activeUsers.length;
}

buildDashboard();`,
  python: `import math

def analyze_scores(scores):
    total = sum(scores)
    average = total / len(scores)

    if average > 90:
        return "excellent"
    elif average > 75:
        return "good"

    for score in scores:
        print(math.ceil(score))

    return "keep improving"

analyze_scores([84.2, 91.8, 77.4])`,
  react: `import { useState } from "react";

export default function CounterPanel() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((current) => current + 1);
  }

  return (
    <section>
      <h1>{count}</h1>
      <button onClick={increase}>Add</button>
    </section>
  );
}`,
};

const typeMeta = {
  import: {
    label: "Get",
    description: "This line gets code or tools from somewhere else.",
    colors: {
      front: "rgba(114, 182, 255, 0.90)",
      top: "rgba(166, 209, 255, 0.88)",
      side: "rgba(66, 119, 204, 0.92)",
      stroke: "rgba(221, 238, 255, 0.95)",
      glow: "rgba(114, 182, 255, 0.24)",
    },
  },
  class: {
    label: "Big box",
    description: "This line starts a big box that holds related code.",
    colors: {
      front: "rgba(190, 139, 255, 0.90)",
      top: "rgba(221, 195, 255, 0.88)",
      side: "rgba(128, 83, 204, 0.92)",
      stroke: "rgba(242, 229, 255, 0.95)",
      glow: "rgba(190, 139, 255, 0.24)",
    },
  },
  function: {
    label: "Do job",
    description: "This line starts a named job the code can run.",
    colors: {
      front: "rgba(87, 241, 209, 0.90)",
      top: "rgba(182, 255, 239, 0.88)",
      side: "rgba(28, 165, 138, 0.92)",
      stroke: "rgba(227, 255, 249, 0.96)",
      glow: "rgba(87, 241, 209, 0.26)",
    },
  },
  method: {
    label: "Inner job",
    description: "This line starts a job inside something bigger.",
    colors: {
      front: "rgba(65, 224, 176, 0.90)",
      top: "rgba(179, 255, 229, 0.88)",
      side: "rgba(22, 148, 111, 0.92)",
      stroke: "rgba(223, 255, 246, 0.95)",
      glow: "rgba(65, 224, 176, 0.24)",
    },
  },
  condition: {
    label: "Check",
    description: "This line asks a yes or no question.",
    colors: {
      front: "rgba(255, 126, 150, 0.90)",
      top: "rgba(255, 199, 209, 0.88)",
      side: "rgba(197, 64, 98, 0.92)",
      stroke: "rgba(255, 233, 238, 0.95)",
      glow: "rgba(255, 126, 150, 0.24)",
    },
  },
  loop: {
    label: "Repeat",
    description: "This line repeats the same kind of work.",
    colors: {
      front: "rgba(255, 169, 82, 0.92)",
      top: "rgba(255, 220, 172, 0.90)",
      side: "rgba(212, 108, 32, 0.94)",
      stroke: "rgba(255, 241, 219, 0.96)",
      glow: "rgba(255, 169, 82, 0.26)",
    },
  },
  return: {
    label: "Send back",
    description: "This line gives an answer back.",
    colors: {
      front: "rgba(255, 219, 105, 0.92)",
      top: "rgba(255, 241, 185, 0.90)",
      side: "rgba(214, 171, 43, 0.94)",
      stroke: "rgba(255, 248, 223, 0.96)",
      glow: "rgba(255, 219, 105, 0.24)",
    },
  },
  state: {
    label: "Save",
    description: "This line saves a value for later.",
    colors: {
      front: "rgba(93, 152, 255, 0.90)",
      top: "rgba(188, 213, 255, 0.88)",
      side: "rgba(51, 94, 195, 0.92)",
      stroke: "rgba(228, 236, 255, 0.95)",
      glow: "rgba(93, 152, 255, 0.24)",
    },
  },
  output: {
    label: "Show",
    description: "This line shows something to the screen or log.",
    colors: {
      front: "rgba(255, 230, 127, 0.90)",
      top: "rgba(255, 244, 191, 0.88)",
      side: "rgba(213, 177, 54, 0.92)",
      stroke: "rgba(255, 250, 226, 0.95)",
      glow: "rgba(255, 230, 127, 0.22)",
    },
  },
  comment: {
    label: "Note",
    description: "This line is just a note for humans.",
    colors: {
      front: "rgba(154, 165, 184, 0.90)",
      top: "rgba(214, 220, 231, 0.88)",
      side: "rgba(96, 105, 126, 0.92)",
      stroke: "rgba(236, 240, 247, 0.95)",
      glow: "rgba(154, 165, 184, 0.20)",
    },
  },
  call: {
    label: "Run",
    description: "This line runs some other code.",
    colors: {
      front: "rgba(119, 194, 255, 0.90)",
      top: "rgba(196, 230, 255, 0.88)",
      side: "rgba(61, 127, 199, 0.92)",
      stroke: "rgba(231, 243, 255, 0.95)",
      glow: "rgba(119, 194, 255, 0.22)",
    },
  },
  generic: {
    label: "Step",
    description: "This line is one step in the code.",
    colors: {
      front: "rgba(124, 142, 175, 0.90)",
      top: "rgba(193, 204, 226, 0.88)",
      side: "rgba(73, 86, 116, 0.92)",
      stroke: "rgba(224, 231, 245, 0.95)",
      glow: "rgba(124, 142, 175, 0.20)",
    },
  },
};

const storageKey = "code-orbit.input";
const cameraDistance = 1200;
const projectionStrength = 980;

const codeInput = document.getElementById("codeInput");
const visualizeBtn = document.getElementById("visualizeBtn");
const clearBtn = document.getElementById("clearBtn");
const codeViewer = document.getElementById("codeViewer");
const sceneCanvas = document.getElementById("sceneCanvas");
const sceneHint = document.getElementById("sceneHint");
const legend = document.getElementById("legend");
const rotateXInput = document.getElementById("rotateX");
const rotateYInput = document.getElementById("rotateY");

const languageGuess = document.getElementById("languageGuess");
const nodeCount = document.getElementById("nodeCount");
const maxDepth = document.getElementById("maxDepth");
const mainPattern = document.getElementById("mainPattern");
const overviewOutput = document.getElementById("overviewOutput");
const flowOutput = document.getElementById("flowOutput");
const detailOutput = document.getElementById("detailOutput");

const sceneContext = sceneCanvas.getContext("2d");

const state = {
  nodes: [],
  positions: [],
  sourceLines: [],
  selectedId: null,
  hoveredLineNumber: null,
  hoveredNodeId: null,
  projectedNodes: [],
  isDragging: false,
  dragMoved: false,
  lastPointerX: 0,
  lastPointerY: 0,
  animationFrameId: null,
  animationStart: performance.now(),
  wobblePhase: 0,
};

visualizeBtn.addEventListener("click", runVisualization);
clearBtn.addEventListener("click", clearWorkspace);
rotateXInput.addEventListener("input", updateSceneRotation);
rotateYInput.addEventListener("input", updateSceneRotation);
window.addEventListener("resize", handleResize);

sceneCanvas.addEventListener("pointerdown", handleScenePointerDown);
sceneCanvas.addEventListener("pointermove", handleScenePointerMove);
sceneCanvas.addEventListener("pointerleave", handleScenePointerLeave);
sceneCanvas.addEventListener("click", handleSceneClick);
window.addEventListener("pointerup", handleScenePointerUp);
window.addEventListener("pointermove", handleScenePointerDrag);

document.querySelectorAll("[data-sample]").forEach((button) => {
  button.addEventListener("click", () => {
    const sample = samples[button.dataset.sample];

    if (!sample) {
      return;
    }

    codeInput.value = sample;
    runVisualization();
  });
});

hydrate();
runVisualization();
startAnimationLoop();

function hydrate() {
  const saved = localStorage.getItem(storageKey);
  codeInput.value = saved || samples.javascript;
  updateSceneRotation();
}

function clearWorkspace() {
  codeInput.value = "";
  localStorage.removeItem(storageKey);
  state.nodes = [];
  state.positions = [];
  state.sourceLines = [];
  state.selectedId = null;
  state.hoveredLineNumber = null;
  state.hoveredNodeId = null;
  state.projectedNodes = [];
  renderScene([]);
  renderCodeLines([]);
  renderLegend();
  updateMetrics([]);
  overviewOutput.textContent = "Nothing here yet. Paste code and press the button.";
  flowOutput.textContent = "No steps yet.";
  detailOutput.textContent = "Hover or click a line to see a simple explanation.";
}

function runVisualization() {
  const source = codeInput.value.trimEnd();
  localStorage.setItem(storageKey, codeInput.value);

  if (!source.trim()) {
    clearWorkspace();
    return;
  }

  const language = detectLanguage(source);
  const sourceLines = source.split("\n");
  const nodes = parseSource(source, language);
  const positions = layoutNodes(nodes);
  state.nodes = nodes;
  state.positions = positions;
  state.sourceLines = sourceLines;
  state.selectedId = nodes[0] ? nodes[0].id : null;
  state.hoveredLineNumber = null;
  state.hoveredNodeId = null;

  renderCodeLines(sourceLines, nodes);
  renderScene(nodes);
  renderLegend();
  updateMetrics(nodes, language);
  renderNarrative(nodes, language);
  renderSelectedDetail(state.selectedId);
}

function detectLanguage(source) {
  const lower = source.toLowerCase();

  if (/\bdef\s+\w+\s*\(/.test(source) || /\bprint\s*\(/.test(source) || /\belif\b/.test(lower)) {
    return "Python-like";
  }

  if (/\buseState\b/.test(source) || /return\s*\(\s*</.test(source) || /export default/.test(lower)) {
    return "React / JavaScript";
  }

  if (/\bfunction\b/.test(lower) || /=>/.test(source) || /\bconst\b|\blet\b|\bvar\b/.test(lower)) {
    return "JavaScript";
  }

  return "General code";
}

function parseSource(source, language) {
  const lines = source.replace(/\t/g, "  ").split("\n");
  const nodes = [];
  const stack = [];

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      return;
    }

    const indent = rawLine.match(/^\s*/)[0].length;

    while (stack.length && indent <= stack[stack.length - 1].indent && shouldPop(stack[stack.length - 1].type, trimmed)) {
      stack.pop();
    }

    const node = buildNode(trimmed, index + 1, indent, language, stack[stack.length - 1]?.id || null, stack.length);
    nodes.push(node);

    if (createsScope(trimmed, node.type, language)) {
      stack.push(node);
    }
  });

  return nodes;
}

function shouldPop(type, trimmed) {
  if (type === "condition" && /^(else|elif|catch|finally)\b/.test(trimmed)) {
    return true;
  }

  return true;
}

function buildNode(line, lineNumber, indent, language, parentId, depth) {
  const type = detectType(line, language);
  const label = extractLabel(line, type);

  return {
    id: `node-${lineNumber}-${slugify(label) || type}`,
    code: line,
    lineNumber,
    indent,
    type,
    label,
    parentId,
    depth,
  };
}

function detectType(line, language) {
  const lower = line.toLowerCase();

  if (lower.startsWith("import ") || lower.startsWith("from ")) {
    return "import";
  }

  if (lower.startsWith("//") || lower.startsWith("#") || lower.startsWith("/*")) {
    return "comment";
  }

  if (/^class\s+\w+/.test(line)) {
    return "class";
  }

  if (/^(async\s+)?function\s+\w+/.test(line) || /^def\s+\w+/.test(line)) {
    return "function";
  }

  if (/^\w+\s*\(.*\)\s*\{?$/.test(line) && language === "Python-like") {
    return "call";
  }

  if (/^\w+\s*\(.*\)\s*\{/.test(line) && !/^if|for|while|switch/.test(lower)) {
    return "method";
  }

  if (/^(if|else if|elif|else|switch|case|catch|finally)\b/.test(lower)) {
    return "condition";
  }

  if (/^(for|while)\b/.test(lower) || /\bforEach\s*\(/.test(line)) {
    return "loop";
  }

  if (/^return\b/.test(lower)) {
    return "return";
  }

  if (/\bconsole\.log\b|\bprint\s*\(|\balert\s*\(/.test(line)) {
    return "output";
  }

  if (/\bconst\b|\blet\b|\bvar\b|\bset[A-Z]\w*\b|\w+\s*=/.test(line)) {
    return "state";
  }

  if (/\w+\s*\(/.test(line)) {
    return "call";
  }

  return "generic";
}

function extractLabel(line, type) {
  if (type === "function") {
    const fnMatch = line.match(/(?:function|def)\s+([A-Za-z0-9_]+)/);
    return fnMatch ? fnMatch[1] : "anonymous function";
  }

  if (type === "class") {
    const classMatch = line.match(/class\s+([A-Za-z0-9_]+)/);
    return classMatch ? classMatch[1] : "class";
  }

  if (type === "condition" || type === "loop" || type === "return") {
    return line.replace(/\s*\{?\s*$/, "");
  }

  if (type === "import") {
    return line.slice(0, 44);
  }

  if (type === "state") {
    const assignMatch = line.match(/(?:const|let|var)?\s*([A-Za-z0-9_$\[\]]+)\s*=/);
    return assignMatch ? assignMatch[1] : line.slice(0, 36);
  }

  if (type === "call") {
    const callMatch = line.match(/([A-Za-z0-9_$]+)\s*\(/);
    return callMatch ? `${callMatch[1]}()` : line.slice(0, 36);
  }

  return line.slice(0, 40);
}

function createsScope(line, type, language) {
  if (["function", "class", "loop", "condition", "method"].includes(type)) {
    return true;
  }

  if (language === "Python-like" && /:\s*$/.test(line)) {
    return true;
  }

  return /\{\s*$/.test(line);
}

function layoutNodes(nodes) {
  const depthTotals = new Map();
  const depthIndex = new Map();
  const maxDepthValue = nodes.reduce((max, node) => Math.max(max, node.depth), 0);

  nodes.forEach((node) => {
    depthTotals.set(node.depth, (depthTotals.get(node.depth) || 0) + 1);
  });

  return nodes.map((node, index) => {
    const countAtDepth = depthTotals.get(node.depth) || 1;
    const indexAtDepth = depthIndex.get(node.depth) || 0;
    depthIndex.set(node.depth, indexAtDepth + 1);

    const x = (node.depth - maxDepthValue / 2) * 260;
    const y = (indexAtDepth - (countAtDepth - 1) / 2) * 155;
    const z = ((index % 4) - 1.5) * 72 + node.depth * 36;
    const width = Math.min(190, Math.max(120, 98 + node.label.length * 4));
    const height = node.type === "function" || node.type === "class" ? 72 : 58;
    const depth = node.type === "function" || node.type === "loop" ? 58 : 44;

    return {
      id: node.id,
      x,
      y,
      z,
      width,
      height,
      depth,
    };
  });
}

function renderScene(nodes) {
  resizeSceneCanvas();

  const width = sceneCanvas.width;
  const height = sceneCanvas.height;
  sceneContext.clearRect(0, 0, width, height);
  drawSceneBackground(width, height);

  if (!nodes.length) {
    drawEmptyScene(width, height);
    state.projectedNodes = [];
    return;
  }

  const preparedNodes = state.positions
    .map((position) => {
      const node = getNodeById(position.id);
      return node ? buildProjectedNode(node, position, width, height) : null;
    })
    .filter(Boolean)
    .sort((left, right) => left.avgDepth - right.avgDepth);

  state.projectedNodes = preparedNodes;
  drawFloorGrid(width, height);
  drawConnections(preparedNodes);
  preparedNodes.forEach((box) => drawProjectedNode(box));
}

function resizeSceneCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  const rect = sceneCanvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width * pixelRatio));
  const height = Math.max(1, Math.round(rect.height * pixelRatio));

  if (sceneCanvas.width !== width || sceneCanvas.height !== height) {
    sceneCanvas.width = width;
    sceneCanvas.height = height;
  }

  sceneContext.setTransform(1, 0, 0, 1, 0, 0);
  sceneContext.scale(pixelRatio, pixelRatio);
}

function drawSceneBackground(width, height) {
  const cssWidth = sceneCanvas.clientWidth || width;
  const cssHeight = sceneCanvas.clientHeight || height;
  const gradient = sceneContext.createLinearGradient(0, 0, 0, cssHeight);
  gradient.addColorStop(0, "rgba(6, 14, 27, 0.1)");
  gradient.addColorStop(1, "rgba(93, 244, 212, 0.06)");
  sceneContext.fillStyle = gradient;
  sceneContext.fillRect(0, 0, cssWidth, cssHeight);
}

function drawEmptyScene(width, height) {
  const cssWidth = sceneCanvas.clientWidth || width;
  const cssHeight = sceneCanvas.clientHeight || height;
  sceneContext.fillStyle = "rgba(216, 225, 239, 0.72)";
  sceneContext.font = '16px "IBM Plex Mono", monospace';
  sceneContext.textAlign = "center";
  sceneContext.fillText("3D view will appear here", cssWidth / 2, cssHeight / 2);
}

function drawFloorGrid(width, height) {
  const cssWidth = sceneCanvas.clientWidth || width;
  const cssHeight = sceneCanvas.clientHeight || height;
  const y = cssHeight * 0.82;
  sceneContext.strokeStyle = "rgba(119, 181, 255, 0.10)";
  sceneContext.lineWidth = 1;

  for (let x = 0; x <= cssWidth; x += 52) {
    sceneContext.beginPath();
    sceneContext.moveTo(x, y);
    sceneContext.lineTo(cssWidth / 2 + (x - cssWidth / 2) * 0.18, cssHeight);
    sceneContext.stroke();
  }

  for (let depth = 0; depth < 10; depth += 1) {
    const rowY = y + depth * 26;
    sceneContext.beginPath();
    sceneContext.moveTo(cssWidth * 0.18 - depth * 10, rowY);
    sceneContext.lineTo(cssWidth * 0.82 + depth * 10, rowY);
    sceneContext.stroke();
  }
}

function buildProjectedNode(node, position, width, height) {
  const animatedPosition = applyNodeAnimation(position, node);
  const box = createBoxPoints(animatedPosition);
  const projectedCorners = box.map((point) => projectPoint(rotatePoint(point), width, height));
  const center = projectPoint(
    rotatePoint({ x: animatedPosition.x, y: animatedPosition.y, z: animatedPosition.z }),
    width,
    height
  );
  const bounds = buildBounds(projectedCorners);
  const avgDepth = average(projectedCorners.map((corner) => corner.depth));
  const faces = buildFaces(projectedCorners);

  return {
    node,
    position: animatedPosition,
    center,
    avgDepth,
    bounds,
    faces,
    projectedCorners,
  };
}

function createBoxPoints(position) {
  const halfWidth = position.width / 2;
  const halfHeight = position.height / 2;
  const halfDepth = position.depth / 2;

  return [
    { x: position.x - halfWidth, y: position.y - halfHeight, z: position.z - halfDepth },
    { x: position.x + halfWidth, y: position.y - halfHeight, z: position.z - halfDepth },
    { x: position.x - halfWidth, y: position.y + halfHeight, z: position.z - halfDepth },
    { x: position.x + halfWidth, y: position.y + halfHeight, z: position.z - halfDepth },
    { x: position.x - halfWidth, y: position.y - halfHeight, z: position.z + halfDepth },
    { x: position.x + halfWidth, y: position.y - halfHeight, z: position.z + halfDepth },
    { x: position.x - halfWidth, y: position.y + halfHeight, z: position.z + halfDepth },
    { x: position.x + halfWidth, y: position.y + halfHeight, z: position.z + halfDepth },
  ];
}

function buildFaces(projectedCorners) {
  const faces = [
    { name: "back", indices: [0, 1, 3, 2] },
    { name: "front", indices: [4, 5, 7, 6] },
    { name: "left", indices: [0, 2, 6, 4] },
    { name: "right", indices: [1, 3, 7, 5] },
    { name: "top", indices: [0, 1, 5, 4] },
    { name: "bottom", indices: [2, 3, 7, 6] },
  ];

  return faces
    .map((face) => {
      const points = face.indices.map((index) => projectedCorners[index]);
      const depth = average(points.map((point) => point.depth));
      return {
        name: face.name,
        points,
        depth,
        visible: polygonArea(points) < 0,
      };
    })
    .filter((face) => face.visible)
    .sort((left, right) => left.depth - right.depth);
}

function drawConnections(projectedNodes) {
  const pulse = 0.5 + 0.5 * Math.sin(state.wobblePhase * 1.4);

  projectedNodes.forEach((box) => {
    if (!box.node.parentId) {
      return;
    }

    const parent = projectedNodes.find((entry) => entry.node.id === box.node.parentId);

    if (!parent) {
      return;
    }

    sceneContext.save();
    sceneContext.strokeStyle = `rgba(119, 181, 255, ${0.20 + pulse * 0.24})`;
    sceneContext.lineWidth = Math.max(1.1, box.center.scale * (1.25 + pulse * 0.8));
    sceneContext.shadowBlur = 10 + pulse * 12;
    sceneContext.shadowColor = "rgba(93, 244, 212, 0.22)";
    sceneContext.beginPath();
    sceneContext.moveTo(parent.center.x, parent.center.y);
    sceneContext.bezierCurveTo(
      (parent.center.x + box.center.x) / 2,
      parent.center.y - 40,
      (parent.center.x + box.center.x) / 2,
      box.center.y + 40,
      box.center.x,
      box.center.y
    );
    sceneContext.stroke();
    sceneContext.restore();
  });
}

function drawProjectedNode(box) {
  const meta = typeMeta[box.node.type] || typeMeta.generic;
  const colors = meta.colors;
  const isSelected = box.node.id === state.selectedId;
  const isHovered = box.node.id === state.hoveredNodeId;
  const pulse = 0.5 + 0.5 * Math.sin(state.wobblePhase * 2 + box.node.depth * 0.7 + box.node.lineNumber * 0.2);

  sceneContext.save();
  sceneContext.shadowBlur = isSelected ? 30 + pulse * 8 : isHovered ? 24 + pulse * 6 : 14 + pulse * 4;
  sceneContext.shadowColor = isSelected ? "rgba(255, 219, 105, 0.50)" : colors.glow;

  box.faces.forEach((face) => {
    sceneContext.beginPath();
    sceneContext.moveTo(face.points[0].x, face.points[0].y);
    face.points.slice(1).forEach((point) => {
      sceneContext.lineTo(point.x, point.y);
    });
    sceneContext.closePath();

    if (face.name === "front") {
      sceneContext.fillStyle = colors.front;
    } else if (face.name === "top") {
      sceneContext.fillStyle = colors.top;
    } else {
      sceneContext.fillStyle = colors.side;
    }

    sceneContext.fill();
    sceneContext.strokeStyle = isSelected ? "rgba(255, 244, 191, 0.98)" : colors.stroke;
    sceneContext.lineWidth = isSelected ? 2.5 : isHovered ? 2.1 : 1.4 + pulse * 0.25;
    sceneContext.stroke();
  });

  sceneContext.restore();
  drawNodeLabel(box, isSelected, isHovered);
}

function drawNodeLabel(box, isSelected, isHovered) {
  const labelScale = Math.max(0.75, Math.min(1.25, box.center.scale * 1.15));
  const fontSize = 11 * labelScale;
  const typeSize = 9 * labelScale;

  sceneContext.save();
  sceneContext.textAlign = "center";
  sceneContext.shadowBlur = isSelected ? 18 : isHovered ? 12 : 6;
  sceneContext.shadowColor = isSelected ? "rgba(255, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.20)";
  sceneContext.fillStyle = "rgba(255, 255, 255, 0.92)";
  sceneContext.font = `${typeSize}px "IBM Plex Mono", monospace`;
  sceneContext.fillText(`${(typeMeta[box.node.type] || typeMeta.generic).label} • ${box.node.lineNumber}`, box.center.x, box.center.y - 6 * labelScale);
  sceneContext.font = `${fontSize}px "Syne", sans-serif`;
  sceneContext.fillStyle = isSelected
    ? "rgba(255, 255, 255, 1)"
    : isHovered
      ? "rgba(255, 255, 255, 0.98)"
      : "rgba(255, 255, 255, 0.95)";
  sceneContext.fillText(shorten(box.node.label, 18), box.center.x, box.center.y + 12 * labelScale);
  sceneContext.restore();
}

function rotatePoint(point) {
  const angleX = toRadians(Number(rotateXInput.value));
  const angleY = toRadians(Number(rotateYInput.value));

  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);

  const x1 = point.x * cosY - point.z * sinY;
  const z1 = point.x * sinY + point.z * cosY;
  const y1 = point.y;

  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(point, width, height) {
  const cssWidth = sceneCanvas.clientWidth || width;
  const cssHeight = sceneCanvas.clientHeight || height;
  const safeDepth = point.z + cameraDistance;
  const scale = projectionStrength / safeDepth;

  return {
    x: cssWidth / 2 + point.x * scale,
    y: cssHeight / 2 + point.y * scale,
    depth: point.z,
    scale,
  };
}

function buildBounds(points) {
  return {
    minX: Math.min(...points.map((point) => point.x)),
    maxX: Math.max(...points.map((point) => point.x)),
    minY: Math.min(...points.map((point) => point.y)),
    maxY: Math.max(...points.map((point) => point.y)),
  };
}

function renderCodeLines(lines, nodes = []) {
  if (!lines.length) {
    codeViewer.innerHTML = '<div class="code-empty">Your code lines will show up here. Move your mouse over a line to see what it does.</div>';
    return;
  }

  const activeLine = state.hoveredLineNumber || getNodeById(getActiveNodeId())?.lineNumber || null;
  codeViewer.innerHTML = "";

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const node = getNodeByLine(lineNumber, nodes);
    const button = document.createElement("button");
    const isActive = activeLine === lineNumber;
    button.type = "button";
    button.className = `code-line${isActive ? " is-active" : ""}${line.trim() ? "" : " is-empty-line"}`;
    button.innerHTML = `
      <span class="code-line-number">${lineNumber}</span>
      <span class="code-line-text">${escapeHtml(line || " ")}</span>
    `;

    button.addEventListener("mouseenter", () => {
      activateLine(lineNumber, node?.id || null);
    });

    button.addEventListener("mouseleave", () => {
      clearHoverState();
    });

    button.addEventListener("click", () => {
      if (!node) {
        return;
      }

      state.selectedId = node.id;
      state.hoveredNodeId = null;
      state.hoveredLineNumber = null;
      renderCodeLines(state.sourceLines, state.nodes);
      renderScene(state.nodes);
      renderSelectedDetail(node.id);
    });

    codeViewer.appendChild(button);
  });
}

function renderLegend() {
  legend.innerHTML = "";

  ["import", "function", "loop", "condition", "state", "return", "output", "call"].forEach((type) => {
    const chip = document.createElement("span");
    chip.className = "legend-chip";
    chip.textContent = typeMeta[type].label;
    legend.appendChild(chip);
  });
}

function updateMetrics(nodes, language = "General code") {
  const depth = nodes.reduce((max, node) => Math.max(max, node.depth), 0);
  const counts = countByType(nodes);
  const dominantType = Object.entries(counts).sort((left, right) => right[1] - left[1])[0];

  languageGuess.textContent = language;
  nodeCount.textContent = String(nodes.length);
  maxDepth.textContent = String(depth);
  mainPattern.textContent = dominantType ? mostlyMessage(dominantType[0], dominantType[1]) : "Nothing yet";
}

function renderNarrative(nodes, language) {
  const counts = countByType(nodes);
  const topFunctions = nodes.filter((node) => node.type === "function").map((node) => node.label);
  const returns = counts.return || 0;
  const loops = counts.loop || 0;
  const conditions = counts.condition || 0;
  const states = counts.state || 0;

  overviewOutput.textContent = [
    `This looks like ${language}.`,
    `I found ${nodes.length} important code parts.`,
    topFunctions.length
      ? `The main jobs are ${topFunctions.join(", ")}.`
      : "I do not see named jobs here, so the code mostly runs top to bottom.",
    loops
      ? `It repeats work ${loops} time${loops === 1 ? "" : "s"} in the code shape.`
      : "I do not see repeated work here.",
    conditions
      ? `It checks things ${conditions} time${conditions === 1 ? "" : "s"}, so some paths can change.`
      : "The path looks mostly straight.",
    returns
      ? `It sends back an answer ${returns} time${returns === 1 ? "" : "s"}.`
      : "I do not see a clear send-back line.",
  ].join("\n\n");

  const flowLines = nodes.slice(0, 10).map((node, index) => {
    const parent = node.parentId ? nodes.find((entry) => entry.id === node.parentId) : null;
    const parentNote = parent ? ` inside "${parent.label}"` : "";
    return `${index + 1}. Line ${node.lineNumber}: ${simpleStepText(node)}${parentNote}.`;
  });

  if ((counts.state || 0) && !topFunctions.length) {
    flowLines.push(`${flowLines.length + 1}. A lot of this code is saving values before doing more work.`);
  }

  flowOutput.textContent = flowLines.join("\n");
}

function renderSelectedDetail(nodeId) {
  const node = state.nodes.find((entry) => entry.id === nodeId);

  if (!node) {
    detailOutput.textContent = "Hover or click a line to see a simple explanation.";
    return;
  }

  const children = state.nodes.filter((entry) => entry.parentId === node.id);
  const parent = node.parentId ? state.nodes.find((entry) => entry.id === node.parentId) : null;

  detailOutput.textContent = [
    `Part: ${node.label}`,
    `Type: ${typeMeta[node.type]?.label || "Step"}`,
    `Line: ${node.lineNumber}`,
    `Simple meaning: ${typeMeta[node.type]?.description || typeMeta.generic.description}`,
    `Inside: ${parent ? parent.label : "Top level"}`,
    `Contains: ${children.length ? children.map((child) => child.label).join(", ") : "Nothing inside"}`,
    `Code: ${node.code}`,
  ].join("\n\n");
}

function renderLineDetail(lineNumber) {
  const line = state.sourceLines[lineNumber - 1];
  const node = getNodeByLine(lineNumber, state.nodes);

  if (!node) {
    detailOutput.textContent = [
      `Line: ${lineNumber}`,
      "Simple meaning: This line is small. It does not start a big new code part.",
      `Code: ${line || "(empty line)"}`,
    ].join("\n\n");
    return;
  }

  const parent = node.parentId ? getNodeById(node.parentId) : null;
  const children = state.nodes.filter((entry) => entry.parentId === node.id);

  detailOutput.textContent = [
    `Hovering line ${lineNumber}`,
    `Role: ${typeMeta[node.type]?.label || "Step"}`,
    `What it does: ${typeMeta[node.type]?.description || typeMeta.generic.description}`,
    `Simple reason: ${buildLineNarrative(node, parent, children)}`,
    `Code: ${line}`,
  ].join("\n\n");
}

function updateSceneRotation() {
  renderScene(state.nodes);
}

function handleResize() {
  renderScene(state.nodes);
}

function startAnimationLoop() {
  if (state.animationFrameId !== null) {
    cancelAnimationFrame(state.animationFrameId);
  }

  const tick = (timestamp) => {
    state.wobblePhase = (timestamp - state.animationStart) / 900;

    if (!state.isDragging) {
      renderScene(state.nodes);
    }

    state.animationFrameId = requestAnimationFrame(tick);
  };

  state.animationFrameId = requestAnimationFrame(tick);
}

function activateLine(lineNumber, nodeId) {
  state.hoveredLineNumber = lineNumber;
  state.hoveredNodeId = nodeId;
  renderCodeLines(state.sourceLines, state.nodes);
  renderScene(state.nodes);
  renderLineDetail(lineNumber);
}

function activateNode(nodeId, lineNumber) {
  state.hoveredNodeId = nodeId;
  state.hoveredLineNumber = lineNumber;
  renderCodeLines(state.sourceLines, state.nodes);
  renderScene(state.nodes);
  renderLineDetail(lineNumber);
}

function clearHoverState() {
  if (state.hoveredLineNumber === null && state.hoveredNodeId === null) {
    return;
  }

  state.hoveredLineNumber = null;
  state.hoveredNodeId = null;
  renderCodeLines(state.sourceLines, state.nodes);
  renderScene(state.nodes);
  renderSelectedDetail(state.selectedId);
}

function handleScenePointerDown(event) {
  state.isDragging = true;
  state.dragMoved = false;
  state.lastPointerX = event.clientX;
  state.lastPointerY = event.clientY;
  sceneCanvas.classList.add("is-dragging");
}

function handleScenePointerDrag(event) {
  if (!state.isDragging) {
    return;
  }

  const deltaX = event.clientX - state.lastPointerX;
  const deltaY = event.clientY - state.lastPointerY;

  if (Math.abs(deltaX) + Math.abs(deltaY) > 0) {
    state.dragMoved = true;
  }

  state.lastPointerX = event.clientX;
  state.lastPointerY = event.clientY;

  rotateYInput.value = String(clamp(Number(rotateYInput.value) + deltaX * 0.22, Number(rotateYInput.min), Number(rotateYInput.max)));
  rotateXInput.value = String(clamp(Number(rotateXInput.value) - deltaY * 0.18, Number(rotateXInput.min), Number(rotateXInput.max)));

  updateSceneRotation();
}

function handleScenePointerUp() {
  if (!state.isDragging) {
    return;
  }

  state.isDragging = false;
  sceneCanvas.classList.remove("is-dragging");
}

function handleScenePointerMove(event) {
  if (state.isDragging) {
    return;
  }

  const hit = pickSceneNode(event);

  if (!hit) {
    clearHoverState();
    sceneHint.textContent = "Drag to rotate. Hover a block to inspect it.";
    return;
  }

  sceneHint.textContent = `Line ${hit.node.lineNumber}: ${hit.node.label}`;

  if (hit.node.id !== state.hoveredNodeId || hit.node.lineNumber !== state.hoveredLineNumber) {
    activateNode(hit.node.id, hit.node.lineNumber);
  }
}

function handleScenePointerLeave() {
  if (state.isDragging) {
    return;
  }

  sceneHint.textContent = "Drag to rotate. Hover a block to inspect it.";
  clearHoverState();
}

function handleSceneClick(event) {
  if (state.dragMoved) {
    state.dragMoved = false;
    return;
  }

  const hit = pickSceneNode(event);

  if (!hit) {
    return;
  }

  state.selectedId = hit.node.id;
  state.hoveredNodeId = null;
  state.hoveredLineNumber = null;
  renderCodeLines(state.sourceLines, state.nodes);
  renderScene(state.nodes);
  renderSelectedDetail(hit.node.id);
}

function applyNodeAnimation(position, node) {
  const waveA = Math.sin(state.wobblePhase + node.depth * 0.9 + node.lineNumber * 0.21);
  const waveB = Math.cos(state.wobblePhase * 0.8 + node.lineNumber * 0.17);

  return {
    ...position,
    x: position.x + waveB * 10,
    y: position.y + waveA * 8,
    z: position.z + waveA * 16 + waveB * 7,
  };
}

function pickSceneNode(event) {
  const rect = sceneCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const hits = state.projectedNodes
    .filter((entry) => x >= entry.bounds.minX && x <= entry.bounds.maxX && y >= entry.bounds.minY && y <= entry.bounds.maxY)
    .sort((left, right) => right.avgDepth - left.avgDepth);

  return hits[0] || null;
}

function getActiveNodeId() {
  return state.hoveredNodeId || state.selectedId;
}

function getNodeById(nodeId) {
  return state.nodes.find((entry) => entry.id === nodeId) || null;
}

function getNodeByLine(lineNumber, nodes = state.nodes) {
  return nodes.find((entry) => entry.lineNumber === lineNumber) || null;
}

function buildLineNarrative(node, parent, children) {
  if (node.type === "import") {
    return "This line brings in help that the rest of the code needs.";
  }

  if (node.type === "function") {
    return `This line starts a named job${children.length ? ` with ${children.length} step${children.length === 1 ? "" : "s"} inside it` : ""}.`;
  }

  if (node.type === "condition") {
    return "This line checks something and then picks a path.";
  }

  if (node.type === "loop") {
    return "This line says to do the same kind of work again and again.";
  }

  if (node.type === "return") {
    return "This line sends the answer back and usually ends this part.";
  }

  if (node.type === "output") {
    return "This line shows a value so you can see what is happening.";
  }

  if (node.type === "state") {
    return `This line saves a value${parent ? ` inside "${parent.label}"` : ""} so the code can use it later.`;
  }

  if (node.type === "call") {
    return "This line tells some other code to start running.";
  }

  return "This line is one small step in the code.";
}

function simpleStepText(node) {
  if (node.type === "import") {
    return `gets "${node.label}"`;
  }

  if (node.type === "function") {
    return `starts the job "${node.label}"`;
  }

  if (node.type === "condition") {
    return `checks "${node.label}"`;
  }

  if (node.type === "loop") {
    return `repeats work with "${node.label}"`;
  }

  if (node.type === "return") {
    return `sends back "${node.label}"`;
  }

  if (node.type === "state") {
    return `saves "${node.label}"`;
  }

  if (node.type === "output") {
    return "shows something";
  }

  if (node.type === "call") {
    return `runs "${node.label}"`;
  }

  return `does "${node.label}"`;
}

function mostlyMessage(type, count) {
  const name = typeMeta[type]?.label || "step";
  return `Mostly ${name.toLowerCase()} lines (${count})`;
}

function polygonArea(points) {
  let total = 0;

  for (let index = 0; index < points.length; index += 1) {
    const current = points[index];
    const next = points[(index + 1) % points.length];
    total += current.x * next.y - next.x * current.y;
  }

  return total / 2;
}

function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / Math.max(values.length, 1);
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function countByType(nodes) {
  return nodes.reduce((accumulator, node) => {
    accumulator[node.type] = (accumulator[node.type] || 0) + 1;
    return accumulator;
  }, {});
}

function shorten(value, maxLength) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength - 1)}…`;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
