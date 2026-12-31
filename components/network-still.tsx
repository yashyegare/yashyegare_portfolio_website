import { networkShapes } from "@/lib/network"

const { circles, lines, viewBox } = networkShapes()

export function NetworkStill() {
  return (
    <svg viewBox={viewBox} className="h-full w-full" fill="none">
      {lines.map(({ d, opacity }) => (
        <path key={d} d={d} stroke="#5eead4" strokeOpacity={opacity} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {circles.map(({ x, y, r, opacity }) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill="#5eead4" fillOpacity={opacity} />
      ))}
    </svg>
  )
}
