import { useRef } from 'react'

export default function MagneticLink({ children, className = '', ...props }) {
  const ref = useRef(null)

  const move = (event) => {
    if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <a
      {...props}
      ref={ref}
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </a>
  )
}
