import { useEffect, useRef } from 'react'

export default function useCursor() {
  const curRef   = useRef(null)
  const ringRef  = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0, rafId

    const onMove = (e) => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', onMove)

    const tick = () => {
      if (curRef.current) {
        curRef.current.style.left = mx + 'px'
        curRef.current.style.top  = my + 'px'
      }
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top  = ry + 'px'
      }
      rafId = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const onEnter = () => {
    if (curRef.current)  curRef.current.style.transform  = 'translate(-50%,-50%) scale(3)'
    if (ringRef.current) ringRef.current.style.opacity   = '0'
  }
  const onLeave = () => {
    if (curRef.current)  curRef.current.style.transform  = 'translate(-50%,-50%) scale(1)'
    if (ringRef.current) ringRef.current.style.opacity   = '1'
  }

  return { curRef, ringRef, onEnter, onLeave }
}
