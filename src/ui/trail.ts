/** Stones on a winding trail, bottom to top. Percentages of the map box. */
export function trail(count: number): { x: number; y: number }[] {
  const xs = [50, 21, 60, 24, 68, 30]
  // Long trails climb higher, so that the stones and their names do not touch.
  const climb = count > 6 ? 78 : 62
  return Array.from({ length: count }, (_, i) => ({ x: xs[i % xs.length], y: 91 - (i * climb) / Math.max(count - 1, 1) }))
}

/** Smooth svg path through the stones. `h` is the box height when its width is 100. */
export function trailPath(points: { x: number; y: number }[], h: number): string {
  return points.map((p, i) => {
    const y = (p.y * h) / 100
    if (i === 0) return `M${p.x} ${y}`
    const q = points[i - 1]
    const qy = (q.y * h) / 100
    const mid = (y + qy) / 2
    return `C${q.x} ${mid} ${p.x} ${mid} ${p.x} ${y}`
  }).join(' ')
}
