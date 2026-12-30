import { useEffect, useRef } from 'react'

const COLORS = ['#E5352F', '#FF8A1C', '#FFD230', '#33A648', '#2468DB', '#8A45CC', '#FFFFFF']

/** Paint-coloured confetti: two bursts from the bottom corners, then it falls away. */
export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ratio = Math.min(devicePixelRatio, 2)
    const w = canvas.clientWidth, h = canvas.clientHeight
    canvas.width = w * ratio
    canvas.height = h * ratio
    ctx.scale(ratio, ratio)
    const bits = Array.from({ length: 130 }, (_, i) => {
      const left = i % 2 === 0
      return {
        x: left ? 0 : w, y: h * 0.75,
        vx: (left ? 1 : -1) * (1 + Math.random() * 7), vy: -(9 + Math.random() * 12) * Math.sqrt(h / 800),
        size: 6 + Math.random() * 7, spin: Math.random() * 6, turn: (Math.random() - 0.5) * 0.3,
        color: COLORS[i % COLORS.length], round: i % 3 === 0,
      }
    })
    let frame = 0, last = performance.now()
    const start = last
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 16.7, 3)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const b of bits) {
        b.vy += 0.28 * dt; b.vx *= 0.99 ** dt
        b.vy = Math.min(b.vy, 4.5)
        b.x += b.vx * dt; b.y += b.vy * dt; b.spin += b.turn * dt
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.spin)
        ctx.fillStyle = b.color
        if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.size / 2, 0, 7); ctx.fill() }
        else ctx.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2)
        ctx.restore()
      }
      if (now - start < 6000) frame = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, w, h)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
