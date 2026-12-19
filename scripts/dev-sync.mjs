import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const projectDir = fileURLToPath(new URL('..', import.meta.url))
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const syncIntervalMs = 15_000
let syncing = false
let lastError = ''

async function syncFromGitHub() {
  if (syncing) return
  syncing = true

  try {
    const { code, output } = await new Promise((resolve, reject) => {
      const git = spawn('git', ['pull', '--ff-only'], { cwd: projectDir, stdio: ['ignore', 'pipe', 'pipe'] })
      let output = ''
      git.stdout.on('data', chunk => { output += chunk })
      git.stderr.on('data', chunk => { output += chunk })
      git.on('error', reject)
      git.on('close', code => resolve({ code, output: output.trim() }))
    })

    if (code !== 0) {
      if (output !== lastError) console.error(`GitHub sync paused: ${output}`)
      lastError = output
    } else {
      if (output && output !== 'Already up to date.') console.log(`GitHub sync: ${output}`)
      lastError = ''
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (message !== lastError) console.error(`GitHub sync paused: ${message}`)
    lastError = message
  } finally {
    syncing = false
  }
}

await syncFromGitHub()

const vite = spawn(process.execPath, [viteCli, '--port', '5173', '--strictPort'], { cwd: projectDir, stdio: 'inherit' })
const timer = setInterval(syncFromGitHub, syncIntervalMs)

vite.on('error', error => {
  clearInterval(timer)
  console.error(error)
  process.exitCode = 1
})
vite.on('exit', code => {
  clearInterval(timer)
  process.exitCode = code ?? 0
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    clearInterval(timer)
    vite.kill(signal)
  })
}
