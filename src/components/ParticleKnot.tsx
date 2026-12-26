import { useEffect, useRef, useState } from 'react'
import { Flower, Orbit, Pause, Play, Star } from 'lucide-react'

const tau = 2 * Math.PI
const { sin, cos } = Math
const shapes = [
  { name: 'Trefoil', icon: Orbit, turns: 1, loops: 2, angle: 0.32 },
  { name: 'Bloom', icon: Flower, turns: 1, loops: 3, angle: 0.1 },
  { name: 'Star', icon: Star, turns: 2, loops: 3, angle: 0.04 },
] as const

// Project the curve once per frame and reuse it for the strands around it.
function drawKnot(ctx: CanvasRenderingContext2D, time: number, light: boolean,
  shape = 0, pointerX = 0, pointerY = 0) {
  const { turns, loops, angle } = shapes[shape]
  const crossings = turns + loops
  const arc = Math.round(144 / crossings)
  const steps = 2 * crossings * arc
  const twist = angle + sin(time * 0.39) * 0.13 + pointerX * 0.15
  const tilt = -0.25 + cos(time * 0.32) * 0.19 + pointerY * 0.12
  const frame = Array.from({ length: steps }, (_, i) => {
    const t = tau * i / steps
    const x = sin(turns * t) + 2 * sin(loops * t)
    const y = cos(turns * t) - 2 * cos(loops * t)
    const z = -1.28 * sin(crossings * t)
    const dx = turns * cos(turns * t) + 2 * loops * cos(loops * t)
    const dy = -turns * sin(turns * t) + 2 * loops * sin(loops * t)
    const dz = -1.28 * crossings * cos(crossings * t)
    const speed = Math.hypot(dx, dy)
    const length = Math.hypot(speed, dz)
    const a = 2 * t + 0.7 * sin(3 * t + time * 0.6) + time * 0.32
    const radius = (shape === 2 ? 0.56 : 0.82) + 0.15 * sin(t * crossings + time * 0.4)
    return {
      x, y, z, ca: cos(a), sa: sin(a),
      nx: -dy / speed * radius, ny: dx / speed * radius,
      bx: -dx * dz / (speed * length) * radius, by: -dy * dz / (speed * length) * radius,
      bz: speed / length * radius,
    }
  })

  ctx.clearRect(0, 0, 640, 600)
  ctx.save()
  ctx.translate(shape === 0 ? 334 : 320, 302)
  ctx.rotate(twist)
  const zoom = shape === 1 ? 67 : 70
  ctx.scale(zoom, zoom)
  const gradient = ctx.createLinearGradient(-3, -2, 3.5, 2)
  gradient.addColorStop(0, light ? '#2456ed' : '#347bff')
  gradient.addColorStop(0.38, light ? '#0255cd' : '#49c5ff')
  gradient.addColorStop(0.62, light ? '#393ad6' : '#466aff')
  gradient.addColorStop(1, light ? '#7632dd' : '#ac79ff')
  ctx.strokeStyle = gradient
  ctx.fillStyle = gradient
  ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
  const ct = cos(tilt)
  const st = sin(tilt)
  const strands = ctx.canvas.width < 500 ? 72 : 108
  function layer(front: boolean) {
    for (let j = 0; j < strands; j++) {
      const u = j * tau / strands
      const radius = 0.96 + 0.12 * sin(5 * u + time * 0.34) + 0.05 * sin(3 * u)
      const c = cos(u) * radius
      const s = sin(u) * radius
      const highlight = (1 + cos(7 * u + time * 0.35)) / 2
      ctx.beginPath()
      ctx.globalAlpha = (front ? 0.56 : 0.32) + highlight * 0.38
      for (let start = front ? arc : 0; start < steps; start += 2 * arc) {
        for (let i = start; i <= start + arc; i++) {
          const f = frame[i % steps]
          const p = c * f.ca - s * f.sa
          const q = c * f.sa + s * f.ca
          const z = f.z + q * f.bz
          const y = f.y + p * f.ny + q * f.by
          const scale = 1 + (z * ct + y * st) * 0.064
          const px = (f.x + p * f.nx + q * f.bx) * scale
          const py = (y * ct - z * st) * scale
          if (i === start) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
          if (j % 2 === 0 && i % 2 === 0) {
            const size = Math.max(0.005, (0.012 + highlight * 0.012) * (1 + z * 0.31))
            ctx.fillRect(px, py, size, size)
          }
        }
      }
      ctx.globalAlpha = (front ? 1 : 0.56) * (0.24 + highlight * (light ? 0.25 : 0.54))
      ctx.lineWidth = (j % 13 === 0 ? 1.2 : 0.64) / zoom
      ctx.stroke()
    }
  }

  layer(false)
  // Fade the rear strands beneath each crossover for a sense of depth.
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.strokeStyle = 'black'
  ctx.lineCap = 'round'
  ctx.beginPath()
  for (let start = arc; start < steps; start += 2 * arc) {
    for (let i = start + 7; i <= start + arc - 7; i++) {
      const { x, y, z } = frame[i]
      const scale = 1 + (z * ct + y * st) * 0.064
      const py = (y * ct - z * st) * scale
      if (i === start + 7) ctx.moveTo(x * scale, py)
      else ctx.lineTo(x * scale, py)
    }
  }
  ctx.globalAlpha = 0.24
  for (let width = 1; width <= 1.9; width += 0.12) {
    ctx.lineWidth = width
    ctx.stroke()
  }
  ctx.restore()
  layer(true)
  ctx.restore()
}

export function ParticleKnot() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shape, setShape] = useState(0)
  const elapsed = useRef(0)
  const target = useRef({ x: 0, y: 0 })
  const position = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const surface = canvas.current!
    const ctx = surface.getContext('2d')
    if (!ctx) return
    let animation = 0
    let visible = false
    let last = 0
    const paint = () => drawKnot(ctx, elapsed.current, document.documentElement.dataset.theme === 'light',
      shape, position.current.x, position.current.y)
    function tick(now: number) {
      if (now - last >= 40) {
        elapsed.current += Math.min(now - last, 80) / 1000
        position.current.x += (target.current.x - position.current.x) * 0.12
        position.current.y += (target.current.y - position.current.y) * 0.12
        last = now
        paint()
      }
      animation = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(animation)
      if (playing && visible && !document.hidden && !document.querySelector('dialog[open]')) {
        animation = requestAnimationFrame(tick)
      }
    }
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const pause = () => { if (motion.matches) setPlaying(false) }
    motion.addEventListener('change', pause)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio) * surface.clientWidth / 640
      surface.width = Math.round(640 * ratio)
      surface.height = Math.round(600 * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint()
    })
    const theme = new MutationObserver(paint)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    const dialogs = new MutationObserver(update)
    document.querySelectorAll('dialog').forEach(dialog => dialogs.observe(dialog, { attributeFilter: ['open'] }))
    resize.observe(surface)
    observer.observe(surface)
    document.addEventListener('visibilitychange', update)
    return () => {
      cancelAnimationFrame(animation)
      resize.disconnect()
      observer.disconnect()
      theme.disconnect()
      dialogs.disconnect()
      motion.removeEventListener('change', pause)
      document.removeEventListener('visibilitychange', update)
    }
  }, [playing, shape])

  return (
    <div className="art">
      <canvas ref={canvas} width="640" height="600" aria-hidden="true"
        onPointerMove={e => {
          if (e.pointerType !== 'mouse' || !playing) return
          const { offsetX, offsetY } = e.nativeEvent
          target.current.x = offsetX * 2 / e.currentTarget.clientWidth - 1
          target.current.y = offsetY * 2 / e.currentTarget.clientHeight - 1
        }}
        onPointerLeave={() => { target.current = { x: 0, y: 0 } }}
      />
      <div className="art-controls" role="group" aria-label="Artwork controls">
        {shapes.map(({ name, icon: Icon }, index) => (
          <button key={name} aria-pressed={shape === index} aria-label={name} title={name}
            onClick={() => setShape(index)}><Icon size={17} /></button>
        ))}
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause animation' : 'Play animation'}>
          {playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
        </button>
      </div>
    </div>
  )
}
