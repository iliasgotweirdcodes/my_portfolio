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
    let overVideo = false
    let nativeVideoFullscreen = false
    const isFullscreen = () => Boolean(document.fullscreenElement ||
      (document as Document & { webkitFullscreenElement?: Element | null }).webkitFullscreenElement || nativeVideoFullscreen)
    const syncPointer = () => {
      const enabled = finePointer.matches && !isFullscreen()
      document.documentElement.classList.toggle('has-custom-cursor', enabled)
      if (!enabled) {
        cursor.style.opacity = '0'
        cursor.classList.remove('is-interactive', 'is-pressed')
      }
    }
    const move = (event: MouseEvent) => {
      if (!finePointer.matches || isFullscreen()) return
      hasPosition = true
      x = event.clientX
      y = event.clientY
      overVideo = event.target instanceof Element && Boolean(event.target.closest('video'))
      if (!frame) frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x - 3}px, ${y - 2}px, 0)`
        frame = 0
      })
      cursor.classList.toggle('is-interactive', event.target instanceof Element && Boolean(event.target.closest('a, button, [role="button"]')))
      cursor.style.opacity = overVideo ? '0' : '1'
    }
    const hide = () => { cursor.style.opacity = '0' }
    const show = () => { if (hasPosition && finePointer.matches && !isFullscreen() && !overVideo) cursor.style.opacity = '1' }
    const press = () => { cursor.classList.add('is-pressed') }
    const release = () => { cursor.classList.remove('is-pressed') }
    const beginNativeVideoFullscreen = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) {
        nativeVideoFullscreen = true
        syncPointer()
      }
    }
    const endNativeVideoFullscreen = () => {
      nativeVideoFullscreen = false
      syncPointer()
    }

    syncPointer()
    finePointer.addEventListener('change', syncPointer)
    document.addEventListener('fullscreenchange', syncPointer)
    document.addEventListener('webkitfullscreenchange', syncPointer)
    document.addEventListener('webkitbeginfullscreen', beginNativeVideoFullscreen, true)
    document.addEventListener('webkitendfullscreen', endNativeVideoFullscreen, true)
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
      document.removeEventListener('fullscreenchange', syncPointer)
      document.removeEventListener('webkitfullscreenchange', syncPointer)
      document.removeEventListener('webkitbeginfullscreen', beginNativeVideoFullscreen, true)
      document.removeEventListener('webkitendfullscreen', endNativeVideoFullscreen, true)
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.documentElement.removeEventListener('mouseenter', show)
      window.removeEventListener('blur', hide)
      window.removeEventListener('mousedown', press)
      window.removeEventListener('mouseup', release)
    }
  }, [])

  return <div id="mouse_cursor" className="mouse-cursor" ref={cursorRef} aria-hidden="true">
    <svg viewBox="0 0 20 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 1.75V19.5l4.43-4.3 3.16 6.74 2.85-1.35-3.17-6.71h6.41L3 1.75Z" fill="currentColor" />
    </svg>
  </div>
}
