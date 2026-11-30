import type { FlowDiagramSpec } from "@/lib/types";

// Diagram alur kecil (SVG murni, tanpa JS) dengan "pulse" hijau yang berjalan di
// sepanjang garis. Dipakai di kartu project dan halaman case study.
// Data diagram ada di data/projects.ts (field `diagram`).

const W = 400;
const H = 150;
const NH = 34; // tinggi node
const PAD = 4;

interface Node {
  x: number;
  y: number;
  w: number;
  label: string;
  hub?: boolean;
}

interface Edge {
  d: string;
  dashed?: boolean;
}

interface Tag {
  x: number;
  y: number;
  text: string;
}

function chain(steps: string[], highlight?: number, feedback?: string) {
  const n = steps.length;
  const gap = 26;
  const w = (W - PAD * 2 - gap * (n - 1)) / n;
  const cy = feedback ? 56 : H / 2;
  const nodes: Node[] = steps.map((label, i) => ({
    x: PAD + i * (w + gap),
    y: cy - NH / 2,
    w,
    label,
    hub: i === highlight,
  }));
  const edges: Edge[] = [];
  for (let i = 0; i < n - 1; i++) {
    edges.push({ d: `M${nodes[i].x + w} ${cy} L${nodes[i + 1].x} ${cy}` });
  }
  let tag: Tag | undefined;
  if (feedback) {
    const lx = nodes[n - 1].x + w / 2;
    const fx = nodes[0].x + w / 2;
    const top = cy + NH / 2;
    const bottom = 126;
    const r = 10;
    edges.push({
      d: `M${lx} ${top} L${lx} ${bottom - r} Q${lx} ${bottom} ${lx - r} ${bottom} L${fx + r} ${bottom} Q${fx} ${bottom} ${fx} ${bottom - r} L${fx} ${top}`,
      dashed: true,
    });
    tag = { x: (lx + fx) / 2, y: bottom, text: feedback };
  }
  return { nodes, edges, tag };
}

function spread(count: number) {
  if (count === 1) return [H / 2];
  const top = 8 + NH / 2;
  const span = H - 16 - NH;
  return Array.from({ length: count }, (_, i) => top + (i * span) / (count - 1));
}

function fanout(source: string, hub: string, branches: string[]) {
  const sw = 84;
  const hw = 96;
  const bw = 84;
  const hx = (W - hw) / 2;
  const bx = W - PAD - bw;
  const cy = H / 2;
  const ys = spread(branches.length);
  const mid = (hx + hw + bx) / 2;
  const nodes: Node[] = [
    { x: PAD, y: cy - NH / 2, w: sw, label: source },
    { x: hx, y: cy - NH / 2, w: hw, label: hub, hub: true },
    ...branches.map((label, i) => ({ x: bx, y: ys[i] - NH / 2, w: bw, label })),
  ];
  const edges: Edge[] = [
    { d: `M${PAD + sw} ${cy} L${hx} ${cy}` },
    ...ys.map((y) => ({ d: `M${hx + hw} ${cy} C${mid} ${cy} ${mid} ${y} ${bx} ${y}` })),
  ];
  return { nodes, edges, tag: undefined };
}

function fanin(inputs: string[], hub: string, output: string) {
  const iw = 84;
  const hw = 96;
  const ow = 84;
  const hx = (W - hw) / 2;
  const ox = W - PAD - ow;
  const cy = H / 2;
  const ys = spread(inputs.length);
  const mid = (PAD + iw + hx) / 2;
  const nodes: Node[] = [
    ...inputs.map((label, i) => ({ x: PAD, y: ys[i] - NH / 2, w: iw, label })),
    { x: hx, y: cy - NH / 2, w: hw, label: hub, hub: true },
    { x: ox, y: cy - NH / 2, w: ow, label: output },
  ];
  const edges: Edge[] = [
    ...ys.map((y) => ({ d: `M${PAD + iw} ${y} C${mid} ${y} ${mid} ${cy} ${hx} ${cy}` })),
    { d: `M${hx + hw} ${cy} L${ox} ${cy}` },
  ];
  return { nodes, edges, tag: undefined };
}

function build(spec: FlowDiagramSpec) {
  switch (spec.layout) {
    case "chain":
      return chain(spec.steps, spec.highlight, spec.feedback);
    case "fanout":
      return fanout(spec.source, spec.hub, spec.branches);
    case "fanin":
      return fanin(spec.inputs, spec.hub, spec.output);
  }
}

function describe(spec: FlowDiagramSpec) {
  switch (spec.layout) {
    case "chain":
      return spec.steps.join(" → ") + (spec.feedback ? ` (umpan balik: ${spec.feedback})` : "");
    case "fanout":
      return `${spec.source} → ${spec.hub} → ${spec.branches.join(", ")}`;
    case "fanin":
      return `${spec.inputs.join(", ")} → ${spec.hub} → ${spec.output}`;
  }
}

/** Perkecil font kalau label terlalu panjang untuk lebar node. */
function fontSize(label: string, w: number) {
  return Math.min(10.5, (w - 14) / (label.length * 0.62));
}

export default function FlowDiagram({ spec }: { spec: FlowDiagramSpec }) {
  const { nodes, edges, tag } = build(spec);

  return (
    <svg className="flow" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Alur sistem: ${describe(spec)}`}>
      {edges.map((e, i) => (
        <path key={`e${i}`} d={e.d} className={`flow-edge${e.dashed ? " flow-edge-dash" : ""}`} />
      ))}
      {edges.map((e, i) => (
        <path
          key={`p${i}`}
          d={e.d}
          pathLength={100}
          className="flow-pulse"
          style={{ animationDelay: `${(i * 0.45).toFixed(2)}s` }}
        />
      ))}

      {tag && (
        <g>
          <rect
            x={tag.x - (tag.text.length * 6 + 20) / 2}
            y={tag.y - 10}
            width={tag.text.length * 6 + 20}
            height={20}
            rx={10}
            fill="#0e0e0e"
            stroke="#2a2a2a"
          />
          <text x={tag.x} y={tag.y} className="flow-label">
            {tag.text}
          </text>
        </g>
      )}

      {nodes.map((n, i) => (
        <g key={`n${i}`} className={`flow-node${n.hub ? " is-hub" : ""}`}>
          <rect x={n.x} y={n.y} width={n.w} height={NH} rx={7} />
          <text x={n.x + n.w / 2} y={n.y + NH / 2} style={{ fontSize: fontSize(n.label, n.w) }}>
            {n.label}
          </text>
          {n.hub && <circle className="flow-hub-dot" cx={n.x + n.w - 8} cy={n.y + 8} r={2.5} />}
        </g>
      ))}
    </svg>
  );
}
