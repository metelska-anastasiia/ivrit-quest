export type Rng = () => number

/** Small seeded generator, so tests can replay a session exactly. */
export function seeded(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const sample = <T>(items: readonly T[], n: number, rng: Rng) => shuffle(items, rng).slice(0, n)

export function weighted<T>(items: readonly T[], weight: (item: T) => number, rng: Rng): T | undefined {
  const weights = items.map(weight)
  let roll = rng() * weights.reduce((a, b) => a + b, 0)
  for (let i = 0; i < items.length; i++) if ((roll -= weights[i]) <= 0) return items[i]
  return items.at(-1)
}
