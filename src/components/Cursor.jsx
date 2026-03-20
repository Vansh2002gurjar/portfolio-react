import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Disable custom cursor on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    setVisible(true)
    const dot  = dotRef.current
    const ring = ringRef.current
    let cx = 0, cy = 0, rx = 0, ry = 0

    const onMouseMove = e => { cx = e.clientX; cy = e.clientY }
    document.addEventListener('mousemove', onMouseMove)

    let animId
    ;(function loop() {
      dot.style.left  = cx + 'px'
      dot.style.top   = cy + 'px'
      rx += (cx - rx) * 0.12
      ry += (cy - ry) * 0.12
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      animId = requestAnimationFrame(loop)
    })()

    const enterTargets = document.querySelectorAll('a, button, .project-card, .stat-card')
    const onEnter = () => {
      dot.style.width = '5px'; dot.style.height = '5px'
      ring.style.width = '58px'; ring.style.height = '58px'
      ring.style.opacity = '0.8'
      ring.style.borderColor = '#FF2D55'
    }
    const onLeave = () => {
      dot.style.width = '10px'; dot.style.height = '10px'
      ring.style.width = '38px'; ring.style.height = '38px'
      ring.style.opacity = '0.45'
      ring.style.borderColor = '#00E5FF'
    }
    enterTargets.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('mousemove', onMouseMove)
      enterTargets.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        ref={dotRef}
        className="fixed w-[10px] h-[10px] bg-primary rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-[width,height,background] duration-[250ms]"
      />
      <div
        ref={ringRef}
        className="fixed w-[38px] h-[38px] border border-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 opacity-[0.45] transition-[width,height,border-color,opacity] duration-300"
      />
    </>
  )
}
