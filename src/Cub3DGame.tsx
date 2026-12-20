import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

// The level layout comes from bonus/maps/map.cub in the CUB_3D project.
const level = [
  '111111111111111111111111',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000N00000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '11D1111111100001D1111111',
  '100000100010000100000001',
  '100000100010000100010001',
  '100000100010000100000001',
  '1000001111D11D11111111D1',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '111111111000000000000001',
  '100100001000000000000001',
  '100000101000000000000001',
  '100100001000000000000001',
  '1D1111111000000000000001',
  '100000000000000000000001',
  '100000000000000000000001',
  '111111111111111111111111',
]

type Player = { x: number; y: number; angle: number }
const startingPlayer = (): Player => ({ x: 9.5, y: 3.5, angle: -.2 })
const width = 640
const height = 360
const fov = Math.PI / 2.8

export default function Cub3DGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const keys = useRef(new Set<string>())
  const player = useRef<Player>(startingPlayer())
  const openDoors = useRef(new Set<string>())
  const visible = useRef(false)
  const [active, setActive] = useState(false)

  const tile = (x: number, y: number) => level[Math.floor(y)]?.[Math.floor(x)] ?? '1'
  const blocked = (x: number, y: number) => {
    const cell = tile(x, y)
    return cell === '1' || (cell === 'D' && !openDoors.current.has(`${Math.floor(x)},${Math.floor(y)}`))
  }
  const move = (distance: number, angle: number) => {
    const p = player.current
    const dx = Math.cos(angle) * distance
    const dy = Math.sin(angle) * distance
    const margin = .18
    const nextX = p.x + dx
    const nextY = p.y + dy
    if (!blocked(nextX + Math.sign(dx) * margin, p.y)) p.x = nextX
    if (!blocked(p.x, nextY + Math.sign(dy) * margin)) p.y = nextY
  }
  const toggleDoor = () => {
    const p = player.current
    const x = Math.floor(p.x + Math.cos(p.angle) * 1.2)
    const y = Math.floor(p.y + Math.sin(p.angle) * 1.2)
    if (level[y]?.[x] !== 'D') return
    const id = `${x},${y}`
    if (openDoors.current.has(id)) openDoors.current.delete(id)
    else openDoors.current.add(id)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !context) return
    const observer = new IntersectionObserver(entries => { visible.current = entries[0]?.isIntersecting ?? false })
    observer.observe(canvas)
    let frame = 0
    let last = 0
    const draw = (now: number) => {
      if (!visible.current || document.hidden) { last = now; frame = requestAnimationFrame(draw); return }
      const dt = Math.min((now - last) / 1000 || 0, .05)
      last = now
      const p = player.current
      if (active) {
        const speed = dt * 3
        if (keys.current.has('w') || keys.current.has('arrowup')) move(speed, p.angle)
        if (keys.current.has('s') || keys.current.has('arrowdown')) move(-speed, p.angle)
        if (keys.current.has('a')) move(speed, p.angle - Math.PI / 2)
        if (keys.current.has('d')) move(speed, p.angle + Math.PI / 2)
        if (keys.current.has('arrowleft') || keys.current.has('q')) p.angle -= dt * 2.2
        if (keys.current.has('arrowright')) p.angle += dt * 2.2
      }
      context.fillStyle = '#626b79'
      context.fillRect(0, 0, width, height / 2)
      context.fillStyle = '#17191b'
      context.fillRect(0, height / 2, width, height / 2)
      context.fillStyle = '#747d8a'
      context.fillRect(0, height / 2 - 2, width, 4)
      for (let column = 0; column < width; column += 2) {
        const rayAngle = p.angle + Math.atan((column / width - .5) * 2 * Math.tan(fov / 2))
        const dirX = Math.cos(rayAngle)
        const dirY = Math.sin(rayAngle)
        let mapX = Math.floor(p.x)
        let mapY = Math.floor(p.y)
        const stepX = dirX < 0 ? -1 : 1
        const stepY = dirY < 0 ? -1 : 1
        const deltaX = Math.abs(1 / (dirX || 1e-8))
        const deltaY = Math.abs(1 / (dirY || 1e-8))
        let sideX = (dirX < 0 ? p.x - mapX : mapX + 1 - p.x) * deltaX
        let sideY = (dirY < 0 ? p.y - mapY : mapY + 1 - p.y) * deltaY
        let side = 0
        let cell = '1'
        for (let step = 0; step < 48; step++) {
          if (sideX < sideY) { sideX += deltaX; mapX += stepX; side = 0 }
          else { sideY += deltaY; mapY += stepY; side = 1 }
          cell = level[mapY]?.[mapX] ?? '1'
          if (cell === '1' || (cell === 'D' && !openDoors.current.has(`${mapX},${mapY}`))) break
        }
        const distance = Math.max(.05, (side === 0 ? sideX - deltaX : sideY - deltaY) * Math.cos(rayAngle - p.angle))
        const wallHeight = Math.min(height * 4, height / distance)
        const top = (height - wallHeight) / 2
        const hit = (side === 0 ? p.y + (sideX - deltaX) * dirY : p.x + (sideY - deltaY) * dirX) % 1
        const texture = Math.abs(hit)
        const shade = Math.max(.32, 1 - distance / 20) * (side ? .73 : 1)
        const base = cell === 'D' ? [176, 135, 76] : (side ? [131, 152, 159] : [190, 184, 168])
        const mortar = texture < .055 || texture > .95 || Math.floor(texture * 8) % 2 === 0 && texture < .12
        const factor = mortar ? .47 : 1
        context.fillStyle = `rgb(${Math.round(base[0] * shade * factor)} ${Math.round(base[1] * shade * factor)} ${Math.round(base[2] * shade * factor)})`
        context.fillRect(column, top, 2, wallHeight)
        if (wallHeight > 12) {
          context.fillStyle = `rgba(15, 18, 20, ${Math.min(.55, shade * .42)})`
          const brickHeight = wallHeight / 8
          for (let line = 1; line < 8; line++) context.fillRect(column, top + line * brickHeight, 2, Math.max(1, wallHeight / 150))
        }
      }
      const size = 5
      const offsetX = 12
      const offsetY = 12
      context.fillStyle = 'rgba(10, 13, 15, .88)'
      context.fillRect(offsetX - 5, offsetY - 5, 24 * size + 10, 27 * size + 10)
      for (let y = 0; y < level.length; y++) for (let x = 0; x < level[y].length; x++) {
        const cell = level[y][x]
        context.fillStyle = cell === '1' ? '#a8b5b8' : cell === 'D' && !openDoors.current.has(`${x},${y}`) ? '#b5854c' : '#293337'
        context.fillRect(offsetX + x * size, offsetY + y * size, size - .5, size - .5)
      }
      context.fillStyle = '#f5e1a1'
      context.beginPath()
      context.arc(offsetX + p.x * size, offsetY + p.y * size, 3, 0, Math.PI * 2)
      context.fill()
      context.strokeStyle = '#f5e1a1'
      context.beginPath()
      context.moveTo(offsetX + p.x * size, offsetY + p.y * size)
      context.lineTo(offsetX + (p.x + Math.cos(p.angle) * 2) * size, offsetY + (p.y + Math.sin(p.angle) * 2) * size)
      context.stroke()
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [active])

  const keyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    const key = event.key.toLowerCase()
    if (['w', 'a', 's', 'd', 'q', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'e'].includes(key)) event.preventDefault()
    if (key === ' ' || key === 'e') toggleDoor()
    else keys.current.add(key)
    setActive(true)
  }
  const keyUp = (event: KeyboardEvent<HTMLCanvasElement>) => keys.current.delete(event.key.toLowerCase())
  const control = (key: string) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); keys.current.add(key); setActive(true); canvasRef.current?.focus() },
    onPointerUp: () => keys.current.delete(key),
    onPointerCancel: () => keys.current.delete(key),
  })

  return <div className="cub-demo">
    <div className="demo-heading"><span>PLAY / CUB3D</span><span>Raycasting browser demo · original level map</span></div>
    <div className="cub-screen"><canvas ref={canvasRef} width={width} height={height} tabIndex={0} onFocus={() => setActive(true)} onBlur={() => keys.current.clear()} onKeyDown={keyDown} onKeyUp={keyUp} aria-label="Playable raycasting maze. Use W A S D to move, arrow keys to rotate, and E to open doors." />{!active && <button type="button" className="cub-start" onClick={() => { setActive(true); canvasRef.current?.focus() }}>Click to play <span>↗</span></button>}</div>
    <div className="cub-footer"><p>WASD move · ← → turn · E open doors · click the game to use keyboard</p><button type="button" onClick={() => { player.current = startingPlayer(); openDoors.current.clear(); canvasRef.current?.focus() }}>Reset position ↺</button></div>
    <div className="cub-touch" aria-label="Game controls"><button type="button" {...control('arrowleft')} aria-label="Turn left">↶</button><button type="button" {...control('w')} aria-label="Move forward">↑</button><button type="button" {...control('s')} aria-label="Move backward">↓</button><button type="button" {...control('arrowright')} aria-label="Turn right">↷</button><button type="button" onClick={toggleDoor} aria-label="Open door">Door</button></div>
    <p className="demo-note">A browser adaptation of the project’s raycasting maze. The original game is written in C with MiniLibX.</p>
  </div>
}
