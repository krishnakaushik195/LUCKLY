// Downloads dish photos referenced in src/data/menu.js into public/menu/*.webp
import { mkdir, writeFile, access } from 'node:fs/promises'
import { RAW_MENU } from '../src/data/menu.js'

const OUT = new URL('../public/menu/', import.meta.url)
await mkdir(OUT, { recursive: true })

const force = process.argv.includes('--force')
const jobs = RAW_MENU.filter((m) => m.lh3)
let ok = 0
let failed = 0

await Promise.all(
  jobs.map(async (m) => {
    const file = new URL(`${m.id}.webp`, OUT)
    if (!force) {
      try { await access(file); ok++; return } catch {}
    }
    const url = `https://lh3.googleusercontent.com/${m.lh3}=w720-h720-c-rw`
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      await writeFile(file, Buffer.from(await res.arrayBuffer()))
      ok++
    } catch (e) {
      failed++
      console.warn(`✗ ${m.id}: ${e.message}`)
    }
  }),
)

console.log(`Images ready: ${ok}/${jobs.length}${failed ? `, failed: ${failed}` : ''}`)
