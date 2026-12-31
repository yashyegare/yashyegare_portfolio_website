import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three"
import {
  CAMERA_DISTANCE,
  DEPTH,
  NETWORK_HEIGHT,
  NETWORK_WIDTH,
  clients,
  edges,
  linked,
  nodes,
  type NodeKind,
} from "@/lib/network"

const MIN_FRAME_MS = 1000 / 60
const MAX_PIXEL_RATIO = 2
const MAX_PACKETS = 48
const TRAIL_LENGTH = 0.5
const INTRO_SECONDS = 1.5

// Hubs appear first, links grow out of them, and the outer nodes land last.
const nodeDelay: Record<NodeKind, number> = { api: 0, data: 0.16, service: 0.62, client: 0.7, replica: 0.86 }

const common = /* glsl */ `
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uAspect;
  uniform float uIntro;

  float influence(vec2 offset) {
    offset.x *= uAspect;
    return uHover * exp(-dot(offset, offset) * 4.5);
  }

  // Projects a point, then leans it toward the cursor.
  vec4 place(vec3 point) {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
    vec2 offset = uPointer - clip.xy / clip.w;
    clip.xy += offset * influence(offset) * 0.2 * clip.w;
    return clip;
  }

  float glow(vec4 clip) {
    return influence(uPointer - clip.xy / clip.w);
  }

  // clip.w is the distance from the camera: near points are bright, far ones recede.
  float nearness(vec4 clip) {
    return 1.0 - smoothstep(${(CAMERA_DISTANCE - DEPTH / 2).toFixed(2)}, ${(CAMERA_DISTANCE + DEPTH / 2).toFixed(2)}, clip.w);
  }

  float easeOut(float t) {
    t = 1.0 - clamp(t, 0.0, 1.0);
    return 1.0 - t * t * t;
  }
`

const pointSize = /* glsl */ `
  uniform float uPixelsPerUnit;

  // GPUs draw zero-size points as one pixel, so hidden ones move out of view.
  void sizePoint(float radius, float reach) {
    gl_PointSize = radius * reach * 2.0 * uPixelsPerUnit * ${CAMERA_DISTANCE.toFixed(1)} / gl_Position.w;
    if (radius <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
`

const teal = "vec3(0.369, 0.918, 0.831)"
const pale = "vec3(0.84, 1.0, 0.965)"

const nodeVertex = /* glsl */ `
  attribute float aRadius;
  attribute float aDelay;
  attribute float aEnergy;
  varying float vEnergy;
  varying float vNear;
  ${common}
  ${pointSize}
  void main() {
    gl_Position = place(position);
    vEnergy = clamp(aEnergy + glow(gl_Position) * 0.8, 0.0, 1.0);
    vNear = nearness(gl_Position);
    // Grow with a slight overshoot.
    float t = clamp((uIntro - aDelay) / 0.55, 0.0, 1.0) - 1.0;
    float grown = 1.0 + 2.4 * t * t * t + 1.4 * t * t;
    sizePoint(aRadius * grown * (1.0 + aEnergy * 0.25), 4.0);
  }
`

const nodeFragment = /* glsl */ `
  varying float vEnergy;
  varying float vNear;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 8.0;
    // Far nodes are softer, like a shallow depth of field.
    float edge = fwidth(d) + (1.0 - vNear) * 0.3;
    float core = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, d);
    float halo = exp(-d * d * 0.4) * vEnergy * 0.38 * (1.0 - smoothstep(3.0, 4.0, d));
    float base = mix(0.28, 0.88, vNear);
    gl_FragColor = vec4(mix(${teal}, ${pale}, vEnergy * 0.5), max(core * mix(base, 1.0, vEnergy), halo));
  }
`

const lineVertex = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aAlong;
  attribute float aDelay;
  varying float vAlpha;
  ${common}
  void main() {
    float grown = easeOut((uIntro - aDelay) / 0.6);
    gl_Position = mix(place(aFrom), place(aTo), aAlong * grown);
    vAlpha = step(0.001, grown) * (mix(0.1, 0.38, nearness(gl_Position)) + glow(gl_Position) * 0.4);
  }
`

const lineFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(${teal}, vAlpha);
  }
`

const trailVertex = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aT;
  attribute vec2 aCorner;
  uniform vec2 uResolution;
  uniform float uRatio;
  varying float vAlong;
  varying float vSide;
  varying float vNear;
  ${common}
  void main() {
    // Mixing the placed ends keeps the trail exactly on its link.
    vec4 from = place(aFrom);
    vec4 to = place(aTo);
    vec4 clip = mix(from, to, aT);
    vec2 direction = (to.xy / to.w - from.xy / from.w) * uResolution;
    vec2 normal = normalize(vec2(-direction.y, direction.x) + 1e-5);
    vNear = nearness(clip);
    float width = mix(2.0, 3.8, vNear) * uRatio * mix(0.35, 1.0, aCorner.x);
    clip.xy += normal * aCorner.y * width / uResolution * clip.w;
    gl_Position = clip;
    vAlong = aCorner.x;
    vSide = aCorner.y;
  }
`

const trailFragment = /* glsl */ `
  varying float vAlong;
  varying float vSide;
  varying float vNear;
  void main() {
    float soft = 1.0 - vSide * vSide;
    float alpha = vAlong * vAlong * soft * mix(0.55, 1.0, vNear);
    gl_FragColor = vec4(mix(${teal}, ${pale}, vAlong * 0.8), alpha);
  }
`

const rippleVertex = /* glsl */ `
  attribute float aAge;
  varying float vAge;
  varying float vNear;
  ${common}
  ${pointSize}
  void main() {
    gl_Position = place(position);
    vAge = aAge;
    vNear = nearness(gl_Position);
    sizePoint(aAge < 1.0 ? 0.1 + easeOut(aAge) * 0.26 : 0.0, 1.0);
  }
`

const rippleFragment = /* glsl */ `
  varying float vAge;
  varying float vNear;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float edge = fwidth(d) * 1.4;
    float ring = smoothstep(1.0 - edge * 2.0 - 0.05, 1.0 - edge * 2.0, d) * (1.0 - smoothstep(1.0 - edge, 1.0, d));
    float fade = 1.0 - vAge;
    gl_FragColor = vec4(${teal}, ring * fade * fade * mix(0.35, 0.75, vNear));
  }
`

const hubs = nodes.flatMap(({ kind }, index) => (kind === "api" || kind === "data" ? [index] : []))

type Packet = { from: number; to: number; t: number; duration: number; arrive?: () => void }

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

function sample<T>(items: T[], count: number) {
  const pool = [...items]
  return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
}

/** Moves `current` toward `target` at the same speed on every refresh rate. */
const damp = (current: number, target: number, rate: number, dt: number) =>
  target + (current - target) * Math.exp(-rate * dt)

const smooth = (value: number) => {
  const t = Math.min(Math.max(value, 0), 1)
  return t * t * (3 - 2 * t)
}

const floats = (values: number[], size = 1) => new BufferAttribute(new Float32Array(values), size)
const dynamic = (length: number, size = 1) => new BufferAttribute(new Float32Array(length * size), size).setUsage(DynamicDrawUsage)
const point = (index: number) => [nodes[index].x, nodes[index].y, nodes[index].z]

export type NetworkScene = { dispose: () => void; setPaused: (paused: boolean) => void }

export function createNetworkScene(host: HTMLElement, area: HTMLElement, onLost: () => void): NetworkScene | null {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })
  if (!context) return null

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new PerspectiveCamera(25, 1, 0.1, 30)
  camera.position.z = CAMERA_DISTANCE
  const group = new Group()
  scene.add(group)

  const uniforms = {
    uPointer: { value: new Vector2() },
    uHover: { value: 0 },
    uAspect: { value: 1 },
    uIntro: { value: 0 },
    uPixelsPerUnit: { value: 1 },
    uResolution: { value: new Vector2(1, 1) },
    uRatio: { value: 1 },
  }
  const material = (vertexShader: string, fragmentShader: string) =>
    new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthTest: false, depthWrite: false })

  const lineGeometry = new BufferGeometry()
    .setAttribute("position", floats(edges.flatMap(([hub, leaf]) => [...point(hub), ...point(leaf)]), 3))
    .setAttribute("aFrom", floats(edges.flatMap(([hub]) => [...point(hub), ...point(hub)]), 3))
    .setAttribute("aTo", floats(edges.flatMap(([, leaf]) => [...point(leaf), ...point(leaf)]), 3))
    .setAttribute("aAlong", floats(edges.flatMap(() => [0, 1])))
    .setAttribute(
      "aDelay",
      floats(edges.flatMap(([hub, leaf]) => {
        const delay = nodeDelay[nodes[hub].kind] + 0.16 + (leaf % 4) * 0.04
        return [delay, delay]
      })),
    )

  const nodeEnergy = dynamic(nodes.length)
  const nodeGeometry = new BufferGeometry()
    .setAttribute("position", floats(nodes.flatMap((_, index) => point(index)), 3))
    .setAttribute("aRadius", floats(nodes.map(({ radius }) => radius)))
    .setAttribute("aDelay", floats(nodes.map(({ kind }, index) => nodeDelay[kind] + (index % 4) * 0.04)))
    .setAttribute("aEnergy", nodeEnergy)

  const rippleAge = dynamic(hubs.length)
  rippleAge.array.fill(1)
  const rippleGeometry = new BufferGeometry()
    .setAttribute("position", floats(hubs.flatMap(point), 3))
    .setAttribute("aAge", rippleAge)

  // One quad per packet: corner x runs tail to head, corner y runs across the trail.
  const trailFrom = dynamic(MAX_PACKETS * 4, 3)
  const trailTo = dynamic(MAX_PACKETS * 4, 3)
  const trailT = dynamic(MAX_PACKETS * 4)
  const slots = Array.from({ length: MAX_PACKETS }, (_, index) => index)
  const trailGeometry = new BufferGeometry()
    .setAttribute("position", dynamic(MAX_PACKETS * 4, 3))
    .setAttribute("aFrom", trailFrom)
    .setAttribute("aTo", trailTo)
    .setAttribute("aT", trailT)
    .setAttribute("aCorner", floats(slots.flatMap(() => [0, -1, 0, 1, 1, -1, 1, 1]), 2))
    .setIndex(slots.flatMap((slot) => [0, 2, 1, 1, 2, 3].map((corner) => slot * 4 + corner)))
  trailGeometry.setDrawRange(0, 0)

  const trails = new Mesh(trailGeometry, material(trailVertex, trailFragment))
  // Trails are flat ribbons that may wind either way on screen.
  trails.material.side = DoubleSide

  const objects = [
    new LineSegments(lineGeometry, material(lineVertex, lineFragment)),
    new Points(rippleGeometry, material(rippleVertex, rippleFragment)),
    trails,
    new Points(nodeGeometry, material(nodeVertex, nodeFragment)),
  ]
  objects.forEach((object, index) => {
    // Shaders move the vertices, so bounding spheres must not cull anything.
    object.frustumCulled = false
    object.renderOrder = index
    group.add(object)
  })

  let packets: Packet[] = []

  function send(from: number, to: number, arrive?: () => void) {
    if (packets.length >= MAX_PACKETS) return
    const a = nodes[from]
    const b = nodes[to]
    packets.push({ from, to, t: 0, duration: 0.42 + Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) * 0.32, arrive })
  }

  /** client → API → services → data store, then back the same way. */
  function request(client: number) {
    const [api] = linked(client, "api")
    send(client, api, () => {
      const services = sample(linked(api, "service"), 3)
      let waiting = services.length
      for (const service of services) {
        const store = pick(linked(service, "data"))
        send(api, service, () =>
          send(service, store, () => {
            // Some requests write, and writes are copied to replicas.
            if (Math.random() < 0.4) linked(store, "replica").forEach((replica) => send(store, replica))
            send(store, service, () =>
              send(service, api, () => {
                waiting -= 1
                if (waiting === 0) send(api, client)
              }),
            )
          }),
        )
      }
    })
  }

  function land(node: number) {
    nodeEnergy.array[node] = 1
    const hub = hubs.indexOf(node)
    if (hub >= 0 && rippleAge.array[hub] > 0.35) rippleAge.array[hub] = 0
  }

  function advance(dt: number) {
    const fade = Math.exp(-2.4 * dt)
    for (let index = 0; index < nodeEnergy.count; index += 1) nodeEnergy.array[index] *= fade
    for (let index = 0; index < rippleAge.count; index += 1) {
      rippleAge.array[index] = Math.min(1, rippleAge.array[index] + dt / 1.1)
    }

    // Arrivals add packets, so walk a snapshot.
    for (const packet of [...packets]) {
      const before = packet.t
      packet.t += dt / packet.duration
      if (before < 1 && packet.t >= 1) {
        land(packet.to)
        packet.arrive?.()
      }
    }
    // A landed packet stays until its tail has caught up with its head.
    packets = packets.filter(({ t }) => t < 1 + TRAIL_LENGTH)

    packets.forEach(({ from, to, t }, slot) => {
      const head = smooth(t)
      const tail = smooth(t - TRAIL_LENGTH)
      for (let corner = 0; corner < 4; corner += 1) {
        const vertex = slot * 4 + corner
        trailFrom.setXYZ(vertex, nodes[from].x, nodes[from].y, nodes[from].z)
        trailTo.setXYZ(vertex, nodes[to].x, nodes[to].y, nodes[to].z)
        trailT.array[vertex] = corner < 2 ? tail : head
      }
    })
    trailGeometry.setDrawRange(0, packets.length * 6)
    nodeEnergy.needsUpdate = rippleAge.needsUpdate = true
    trailFrom.needsUpdate = trailTo.needsUpdate = trailT.needsUpdate = true
  }

  let frame = 0
  let last = 0
  let clock = 0
  let nextRequest = INTRO_SECONDS
  let visible = true
  let paused = false
  let hovering = false
  const target = { x: 0, y: 0 }
  const tilt = { x: 0, y: 0 }

  function render(now: number) {
    frame = requestAnimationFrame(render)
    // 60fps is plenty; do not draw twice as often on 120Hz screens.
    if (now - last < MIN_FRAME_MS - 2) return

    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    clock += dt
    uniforms.uIntro.value = clock

    if (clock >= nextRequest) {
      request(pick(clients))
      nextRequest = clock + 1.8 + Math.random() * 1.4
    }

    const drift = smooth(clock / 4)
    tilt.x = damp(tilt.x, target.x, 3.5, dt)
    tilt.y = damp(tilt.y, target.y, 3.5, dt)
    group.rotation.y = Math.sin(clock * 0.2) * 0.2 * drift + tilt.x
    group.rotation.x = Math.sin(clock * 0.14) * 0.07 * drift + tilt.y
    uniforms.uHover.value = damp(uniforms.uHover.value, hovering ? 1 : 0, 5, dt)

    advance(dt)
    renderer.render(scene, camera)
  }

  function sync() {
    const shouldRun = visible && !paused && !document.hidden
    if (shouldRun && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(render)
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host
    if (!width || !height) return
    // Fit the graph the way the SVG's preserveAspectRatio="meet" does.
    const aspect = width / height
    const viewHeight = Math.max(NETWORK_HEIGHT, NETWORK_WIDTH / aspect)
    camera.aspect = aspect
    camera.fov = (2 * Math.atan(viewHeight / 2 / CAMERA_DISTANCE) * 180) / Math.PI
    camera.updateProjectionMatrix()
    const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    uniforms.uAspect.value = aspect
    uniforms.uRatio.value = ratio
    uniforms.uResolution.value.set(width * ratio, height * ratio)
    uniforms.uPixelsPerUnit.value = (height * ratio) / viewHeight
    renderer.render(scene, camera)
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType === "touch") return
    const bounds = area.getBoundingClientRect()
    target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32
    target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2
    const view = host.getBoundingClientRect()
    uniforms.uPointer.value.set(
      ((event.clientX - view.left) / view.width) * 2 - 1,
      1 - ((event.clientY - view.top) / view.height) * 2,
    )
    hovering = true
  }

  function onPointerLeave() {
    target.x = target.y = 0
    hovering = false
  }

  function onClick(event: MouseEvent) {
    const onControl = event.target instanceof Element && event.target.closest("a, button")
    if (onControl || paused || clock < INTRO_SECONDS || window.getSelection()?.toString()) return
    const view = host.getBoundingClientRect()
    const y = (0.5 - (event.clientY - view.top) / view.height) * NETWORK_HEIGHT
    request([...clients].sort((a, b) => Math.abs(nodes[a].y - y) - Math.abs(nodes[b].y - y))[0])
  }

  function onContextLost(event: Event) {
    event.preventDefault()
    onLost()
  }

  const resizeObserver = new ResizeObserver(resize)
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  canvas.className = "block h-full w-full"
  host.appendChild(canvas)
  resize()
  resizeObserver.observe(host)
  intersection.observe(host)
  area.addEventListener("pointermove", onPointerMove, { passive: true })
  area.addEventListener("pointerleave", onPointerLeave)
  area.addEventListener("click", onClick)
  document.addEventListener("visibilitychange", sync)
  canvas.addEventListener("webglcontextlost", onContextLost)
  sync()

  return {
    setPaused(value) {
      paused = value
      sync()
    },
    dispose() {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      area.removeEventListener("pointermove", onPointerMove)
      area.removeEventListener("pointerleave", onPointerLeave)
      area.removeEventListener("click", onClick)
      document.removeEventListener("visibilitychange", sync)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      for (const object of objects) {
        object.geometry.dispose()
        object.material.dispose()
      }
      renderer.dispose()
      canvas.remove()
    },
  }
}
