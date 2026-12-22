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
        cursor.style.transform = `translate3d(${x - 7}px, ${y - 13}px, 0)`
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
    <svg viewBox="0 0 32 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="cursor-shadow" x="-25%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#000" floodOpacity=".28" /></filter>
        <linearGradient id="cursor-body" x1="8" y1="2" x2="18" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#7A7A7A" /><stop offset=".38" stopColor="#6B6B6B" /><stop offset=".75" stopColor="#2A2A2A" /><stop offset="1" stopColor="#181818" /></linearGradient>
        <linearGradient id="cursor-rim" x1="7" y1="4" x2="24" y2="34" gradientUnits="userSpaceOnUse"><stop stopColor="#949494" /><stop offset=".3" stopColor="#666" /><stop offset=".72" stopColor="#343434" /><stop offset="1" stopColor="#53565B" /></linearGradient>
        <linearGradient id="cursor-face" x1="10" y1="7" x2="21" y2="31" gradientUnits="userSpaceOnUse"><stop stopColor="#303030" /><stop offset=".55" stopColor="#2B2B2B" /><stop offset="1" stopColor="#222222" /></linearGradient>
        <linearGradient id="cursor-shine" x1="8" y1="6" x2="25" y2="20" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".45" /><stop offset=".6" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id="cursor-cool-shine" x1="12" y1="34" x2="28" y2="21" gradientUnits="userSpaceOnUse"><stop stopColor="#AAB5C1" stopOpacity="0" /><stop offset=".6" stopColor="#AAB5C1" stopOpacity=".16" /><stop offset="1" stopColor="#D5E1EE" stopOpacity=".35" /></linearGradient>
      </defs>
      <g filter="url(#cursor-shadow)">
        <path className="cursor-outline" d="M9.4 2.4C5.6 1.7 2.5 4.2 2.5 8.1v21.5c0 3.8 3.2 6.4 7 5.7 1-.2 2-.6 3-1.3l15.6-11.3c2.8-2 2.9-5.1.1-7.2L12.7 4.3c-1-.8-2.2-1.7-3.3-1.9Z" fill="url(#cursor-body)" strokeWidth=".8" strokeLinejoin="round" />
        <path d="M9.3 4.4C6.6 4 4.5 5.8 4.5 8.5v20.8c0 2.7 2.2 4.6 4.9 4.1.7-.1 1.4-.5 2.1-1l15.4-11.1c1.8-1.3 1.9-3.2.1-4.6L11.4 5.4c-.7-.5-1.4-.9-2.1-1Z" stroke="url(#cursor-rim)" strokeWidth="2.7" strokeLinejoin="round" />
        <path d="M9.8 7.5c-1.6-.8-3.2.3-3.2 2.1v18.2c0 2 1.7 3 3.4 2.1.4-.2.8-.4 1.2-.7l14.5-8.8c1.4-.9 1.5-2.1.1-3.1L11.2 8.4c-.5-.3-.9-.6-1.4-.9Z" fill="url(#cursor-face)" stroke="#171717" strokeOpacity=".55" strokeWidth=".8" strokeLinejoin="round" />
        <path d="M6.3 8.4c.2-1.9 1.7-2.9 3.5-2.3.6.2 1.2.5 1.8.9l14.5 10.6c1.4 1 1.9 2.4 1.3 3.6-.1-1.2-.6-1.9-1.6-2.6L11 8.1c-1.7-1.2-3.1-1.2-4.7.3Z" fill="url(#cursor-shine)" />
        <path d="M10.4 32.7c.5-.2 1-.5 1.5-.9l15.2-11" stroke="url(#cursor-cool-shine)" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  </div>
}
