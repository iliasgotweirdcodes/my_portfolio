import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const finePointer = window.matchMedia('(pointer: fine)')
    let hasPosition = false
    const syncPointer = () => {
      document.documentElement.classList.toggle('has-custom-cursor', finePointer.matches)
      if (!finePointer.matches) cursor.style.opacity = '0'
    }
    const move = (event: MouseEvent) => {
      if (!finePointer.matches) return
      hasPosition = true
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      cursor.style.opacity = '1'
    }
    const hide = () => { cursor.style.opacity = '0' }
    const show = () => { if (hasPosition && finePointer.matches) cursor.style.opacity = '1' }

    syncPointer()
    finePointer.addEventListener('change', syncPointer)
    window.addEventListener('mousemove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', hide)
    document.documentElement.addEventListener('mouseenter', show)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      finePointer.removeEventListener('change', syncPointer)
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.documentElement.removeEventListener('mouseenter', show)
    }
  }, [])

  return <div id="mouse_cursor" className="mouse-cursor" ref={cursorRef} aria-hidden="true" />
}
