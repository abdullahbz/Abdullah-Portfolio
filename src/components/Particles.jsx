import { useEffect, useRef } from 'react'

export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let frame
    let dots = []
    const resize = () => {
      canvas.width = innerWidth
      canvas.height = innerHeight
      dots = Array.from({ length: Math.min(60, Math.floor(innerWidth / 22)) }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.25 + 0.05,
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(212,175,55,.5)'
      for (const d of dots) {
        d.y -= d.v
        if (d.y < 0) d.y = canvas.height
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    resize(); draw()
    addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
