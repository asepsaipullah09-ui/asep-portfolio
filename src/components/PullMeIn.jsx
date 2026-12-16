import { useEffect, useRef } from 'react'

export default function PullMeIn({ href, label }) {
  const ref = useRef(null)
  const ropeRef = useRef(null)
  const rafRef = useRef(null)
  const dragRef = useRef({
    active: false,
    dragged: false,
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  })

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const render = (x, y) => {
    if (!ref.current) return
    const rotation = x * 0.025 + y * 0.012
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`

    if (ropeRef.current) {
      const stretch = Math.max(0, Math.min(1, (Math.abs(x) + Math.abs(y)) / 180))
      const controlX = 80 + x * 0.25
      const controlY = 42 + y * 0.18
      const endX = 80 + x
      const endY = 120 + y
      ropeRef.current.setAttribute(
        'd',
        `M80 9 C${controlX} ${controlY}, ${80 + x * 0.12} ${82 + y * 0.22}, ${endX} ${endY}`
      )
      ropeRef.current.style.strokeWidth = `${3 + stretch * 2}`
    }
  }

  const springBack = () => {
    const drag = dragRef.current
    drag.vx += -drag.x * 0.14
    drag.vy += -drag.y * 0.14
    drag.vx *= 0.72
    drag.vy *= 0.72
    drag.x += drag.vx
    drag.y += drag.vy
    render(drag.x, drag.y)

    if (Math.abs(drag.x) < 0.15 && Math.abs(drag.y) < 0.15 && Math.abs(drag.vx) < 0.15 && Math.abs(drag.vy) < 0.15) {
      drag.x = 0
      drag.y = 0
      drag.vx = 0
      drag.vy = 0
      render(0, 0)
      rafRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(springBack)
  }

  const pointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const drag = dragRef.current
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    drag.active = true
    drag.dragged = false
    drag.startX = event.clientX - drag.x
    drag.startY = event.clientY - drag.y
    drag.lastX = drag.x
    drag.lastY = drag.y
    drag.lastTime = performance.now()
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const pointerMove = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    event.preventDefault()
    const now = performance.now()
    const dt = Math.max(8, now - drag.lastTime)
    const nextX = Math.max(-140, Math.min(140, event.clientX - drag.startX))
    const nextY = Math.max(-120, Math.min(120, event.clientY - drag.startY))
    drag.vx = ((nextX - drag.lastX) / dt) * 16
    drag.vy = ((nextY - drag.lastY) / dt) * 16
    drag.x = nextX
    drag.y = nextY
    drag.lastX = nextX
    drag.lastY = nextY
    drag.lastTime = now
    if (Math.abs(nextX) + Math.abs(nextY) > 7) drag.dragged = true
    render(nextX, nextY)
  }

  const pointerUp = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    rafRef.current = requestAnimationFrame(springBack)
  }

  const click = (event) => {
    if (dragRef.current.dragged) {
      event.preventDefault()
      dragRef.current.dragged = false
    }
  }

  return (
    <div className="elastic-drag-wrap relative h-[250px] w-[204px]">
      <svg
        viewBox="-40 -10 240 240"
        className="elastic-rope pointer-events-none absolute left-1/2 top-0 h-[240px] w-[240px] -translate-x-1/2 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={ropeRef}
          d="M80 9 C80 40, 80 82, 80 120"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className="suction-cup">
          <ellipse cx="80" cy="0" rx="13" ry="9" fill="#F3EFE5" stroke="currentColor" strokeWidth="3" />
          <ellipse cx="80" cy="0" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
          <circle cx="80" cy="8" r="3" fill="#FFC900" stroke="currentColor" strokeWidth="2" />
        </g>
      </svg>
      <a
        ref={ref}
        href={href}
        aria-label={label}
        draggable="false"
        className="elastic-drag absolute left-1/2 top-[112px] block w-[204px] -translate-x-1/2"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onClick={click}
      >
        <span className="-mt-1 block rounded-full bg-gold px-8 py-5 text-center font-display text-3xl uppercase shadow-[0_8px_0_#000000] sm:px-12 sm:py-6 sm:text-4xl">Hire me</span>
      </a>
    </div>
  )
}
