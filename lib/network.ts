// The hero graph is a small system: clients call an API, which fans out to services
// backed by data stores and their replicas. One deterministic layout is shared by
// the still SVG, the WebGL scene and the share image.

export const NETWORK_WIDTH = 5.6
export const NETWORK_HEIGHT = 3.6
export const CAMERA_DISTANCE = 6.5
export const DEPTH = 2.6

export type NodeKind = "client" | "api" | "service" | "data" | "replica"
export type NetworkNode = { kind: NodeKind; x: number; y: number; z: number; radius: number }

type Layer = { kind: NodeKind; count: number; x: number; jitterX: number; height: number; radius: number; depth: number }

const layers: Layer[] = [
  { kind: "client", count: 6, x: -2.2, jitterX: 0.42, height: 2.9, radius: 0.028, depth: 0.9 },
  { kind: "api", count: 2, x: -1.05, jitterX: 0.2, height: 1.25, radius: 0.075, depth: 0.35 },
  { kind: "service", count: 8, x: 0.3, jitterX: 0.85, height: 3.1, radius: 0.04, depth: 1 },
  { kind: "data", count: 3, x: 1.6, jitterX: 0.3, height: 2.1, radius: 0.07, depth: 0.6 },
  { kind: "replica", count: 7, x: 2.4, jitterX: 0.35, height: 3.1, radius: 0.026, depth: 1 },
]

function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildNodes() {
  const random = seededRandom(11)
  return layers.flatMap(({ kind, count, x, jitterX, height, radius, depth }) =>
    Array.from({ length: count }, (_, index): NetworkNode => {
      const step = height / (count - 1)
      return {
        kind,
        x: x + (random() - 0.5) * jitterX,
        y: height / 2 - index * step + (random() - 0.5) * step * 0.45,
        // Golden-ratio steps put neighbours at clearly different depths.
        z: (((index * 0.618 + random() * 0.15) % 1) - 0.5) * DEPTH * depth,
        radius: radius * (0.88 + random() * 0.24),
      }
    }),
  )
}

export const nodes = buildNodes()

const indexesOf = (kind: NodeKind) => nodes.flatMap((node, index) => (node.kind === kind ? [index] : []))

function nearest(from: number, kind: NodeKind, count: number) {
  return indexesOf(kind)
    .sort((a, b) => Math.abs(nodes[a].y - nodes[from].y) - Math.abs(nodes[b].y - nodes[from].y))
    .slice(0, count)
}

/** Every edge starts at the hub it belongs to, so links can grow outward from it. */
export const edges: [hub: number, leaf: number][] = [
  ...indexesOf("client").flatMap((client) => nearest(client, "api", 1).map((api): [number, number] => [api, client])),
  ...indexesOf("service").flatMap((service, index) =>
    nearest(service, "api", index % 3 === 1 ? 2 : 1).map((api): [number, number] => [api, service]),
  ),
  ...indexesOf("service").flatMap((service, index) =>
    nearest(service, "data", index % 2 === 0 ? 2 : 1).map((store): [number, number] => [store, service]),
  ),
  ...indexesOf("replica").flatMap((replica) => nearest(replica, "data", 1).map((store): [number, number] => [store, replica])),
]

/** Nodes of `kind` directly linked to `index`. */
export function linked(index: number, kind: NodeKind) {
  return edges
    .flatMap(([a, b]) => (a === index ? [b] : b === index ? [a] : []))
    .filter((other) => nodes[other].kind === kind)
}

export const clients = indexesOf("client")

/** 0 for the farthest nodes, 1 for the nearest. */
const nearness = (z: number) => Math.min(Math.max(z / DEPTH + 0.5, 0), 1)

/** Shapes for the still versions, matching the finished WebGL frame. */
export function networkShapes() {
  const circles = nodes.map(({ x, y, z, radius }) => {
    const scale = CAMERA_DISTANCE / (CAMERA_DISTANCE - z)
    return {
      x: +(x * scale).toFixed(3),
      y: +(-y * scale).toFixed(3),
      r: +(radius * scale).toFixed(3),
      opacity: +(0.28 + nearness(z) * 0.6).toFixed(2),
    }
  })
  const lines = edges.map(([from, to]) => ({
    d: `M${circles[from].x} ${circles[from].y}L${circles[to].x} ${circles[to].y}`,
    opacity: +(0.1 + nearness((nodes[from].z + nodes[to].z) / 2) * 0.28).toFixed(2),
  }))
  const viewBox = `${-NETWORK_WIDTH / 2} ${-NETWORK_HEIGHT / 2} ${NETWORK_WIDTH} ${NETWORK_HEIGHT}`
  return { circles, lines, viewBox }
}
