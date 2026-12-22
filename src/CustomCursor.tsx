import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const finePointer = window.matchMedia('(pointer: fine)')
    let hasPosition = false
    let frame = 0
    let x = 0
    let y = 0
    const syncPointer = () => {
      document.documentElement.classList.toggle('has-custom-cursor', finePointer.matches)
      if (!finePointer.matches) cursor.style.opacity = '0'
    }
    const move = (event: MouseEvent) => {
      if (!finePointer.matches) return
      hasPosition = true
      x = event.clientX
      y = event.clientY
      if (!frame) frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-100%, -50%)`
        frame = 0
      })
      cursor.style.opacity = '1'
    }
    const hide = () => { cursor.style.opacity = '0' }
    const show = () => { if (hasPosition && finePointer.matches) cursor.style.opacity = '1' }
    const press = () => { cursor.classList.add('is-pressed') }
    const release = () => { cursor.classList.remove('is-pressed') }

    syncPointer()
    finePointer.addEventListener('change', syncPointer)
    window.addEventListener('mousemove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', hide)
    document.documentElement.addEventListener('mouseenter', show)
    window.addEventListener('blur', hide)
    window.addEventListener('mousedown', press)
    window.addEventListener('mouseup', release)

    return () => {
      window.cancelAnimationFrame(frame)
      document.documentElement.classList.remove('has-custom-cursor')
      finePointer.removeEventListener('change', syncPointer)
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.documentElement.removeEventListener('mouseenter', show)
      window.removeEventListener('blur', hide)
      window.removeEventListener('mousedown', press)
      window.removeEventListener('mouseup', release)
    }
  }, [])

  return <div id="mouse_cursor" className="mouse-cursor" ref={cursorRef} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="cursor-fill" x1="3" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse"><stop stopColor="#393939" /><stop offset="1" stopColor="#262626" /></linearGradient></defs>
      <path className="cursor-outline" d="M5.4 3.35C4.27 2.7 2.85 3.52 2.85 4.82v14.36c0 1.3 1.42 2.12 2.55 1.47l14.72-8.48c1.13-.65 1.13-2.29 0-2.94L5.4 3.35Z" fill="url(#cursor-fill)" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M5.35 5.65 17.7 12" stroke="rgba(255,255,255,0.16)" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  </div>
}
