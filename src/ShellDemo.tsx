import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react'

type Line = { kind: 'input' | 'output' | 'error'; text: string }
const home = '/home/visitor'
const places = [home, `${home}/projects`, `${home}/projects/minishell`]
const suggestions = ['help', 'pwd', 'echo "Hello, world!"', 'export NAME=Ilias', 'echo "Hi, $NAME"', 'cd projects', 'env']

function words(input: string, env: Record<string, string>): string[] | null {
  const result: string[] = []
  let word = ''
  let quote = ''
  let active = false
  for (let i = 0; i < input.length; i++) {
    const char = input[i]
    if (char === "'" || char === '"') {
      if (!quote) { quote = char; active = true; continue }
      if (quote === char) { quote = ''; continue }
    }
    if (!quote && /\s/.test(char)) {
      if (active) { result.push(word); word = ''; active = false }
      continue
    }
    if (char === '$' && quote !== "'") {
      const match = input.slice(i + 1).match(/^([A-Za-z_][A-Za-z_0-9]*|\?)/)
      if (match) { word += match[1] === '?' ? '0' : (env[match[1]] ?? ''); i += match[1].length; active = true; continue }
    }
    word += char
    active = true
  }
  if (quote) return null
  if (active) result.push(word)
  return result
}

function resolvePath(cwd: string, target: string): string {
  const parts = (target.startsWith('/') ? target : `${cwd}/${target}`).split('/')
  const resolved: string[] = []
  for (const part of parts) {
    if (!part || part === '.') continue
    if (part === '..') resolved.pop()
    else resolved.push(part)
  }
  return `/${resolved.join('/')}`
}

export default function ShellDemo() {
  const [lines, setLines] = useState<Line[]>([{ kind: 'output', text: 'Welcome to the minishell browser preview. Type help or choose a command below.' }])
  const [input, setInput] = useState('')
  const [cwd, setCwd] = useState(home)
  const [env, setEnv] = useState<Record<string, string>>({ USER: 'visitor', HOME: home, PWD: home, SHELL: '/bin/minishell' })
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const run = (raw: string) => {
    const command = raw.trim()
    if (!command) return
    history.current.push(command)
    historyIndex.current = history.current.length
    setInput('')
    const next: Line[] = [{ kind: 'input', text: `${cwd.replace(home, '~')} $ ${command}` }]
    const args = words(command, env)
    if (!args) next.push({ kind: 'error', text: 'minishell: unclosed quote' })
    else {
      const [name, ...rest] = args
      switch (name) {
        case 'help': next.push({ kind: 'output', text: 'Try: echo, pwd, cd, export, unset, env, clear, help. This preview has a small virtual file system.' }); break
        case 'pwd': next.push({ kind: 'output', text: cwd }); break
        case 'echo': next.push({ kind: 'output', text: (rest[0] === '-n' ? rest.slice(1) : rest).join(' ') }); break
        case 'cd': {
          const target = resolvePath(cwd, rest[0] || home)
          if (!places.includes(target)) next.push({ kind: 'error', text: `minishell: cd: ${rest[0] ?? ''}: no such directory in this preview` })
          else { setCwd(target); setEnv(previous => ({ ...previous, PWD: target })) }
          break
        }
        case 'export': {
          if (!rest.length) next.push({ kind: 'output', text: Object.entries(env).sort().map(([key, value]) => `declare -x ${key}="${value}"`).join('\n') })
          else for (const assignment of rest) {
            const match = assignment.match(/^([A-Za-z_][A-Za-z_0-9]*)=(.*)$/)
            if (!match) next.push({ kind: 'error', text: `minishell: export: invalid assignment: ${assignment}` })
            else setEnv(previous => ({ ...previous, [match[1]]: match[2] }))
          }
          break
        }
        case 'unset': setEnv(previous => { const updated = { ...previous }; rest.forEach(key => delete updated[key]); return updated }); break
        case 'env': next.push({ kind: 'output', text: Object.entries(env).map(([key, value]) => `${key}=${value}`).join('\n') }); break
        case 'clear': setLines([]); return
        default: next.push({ kind: 'error', text: `minishell: ${name}: unavailable in this browser preview` })
      }
    }
    setLines(previous => [...previous, ...next].slice(-40))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); run(input) }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    historyIndex.current = Math.max(0, Math.min(history.current.length, historyIndex.current + (event.key === 'ArrowUp' ? -1 : 1)))
    setInput(history.current[historyIndex.current] ?? '')
  }

  return <div className="shell-demo" aria-label="Interactive minishell browser preview">
    <div className="demo-heading"><span>LIVE / MINISHELL PREVIEW</span><span>Selected commands · browser only</span></div>
    <div className="shell-screen" aria-live="polite" aria-relevant="additions text">
      {lines.map((line, index) => <div className={`shell-line shell-${line.kind}`} key={index}>{line.text}</div>)}
    </div>
    <form className="shell-form" onSubmit={submit}><label htmlFor="shell-command">{cwd.replace(home, '~')} $</label><input id="shell-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} onKeyDown={onKeyDown} autoComplete="off" spellCheck={false} aria-label="Minishell command" placeholder="Type a command" /><button type="submit">Run ↵</button></form>
    <div className="shell-suggestions" aria-label="Try a command">{suggestions.map(command => <button type="button" key={command} onClick={() => { run(command); inputRef.current?.focus() }}>{command}</button>)}</div>
    <p className="demo-note">A small interactive preview of the commands in the C project. It runs locally in your browser.</p>
  </div>
}
