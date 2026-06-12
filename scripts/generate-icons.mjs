// Генерация PNG-иконок приложения без внешних зависимостей.
// Рисует диагональный navy-градиент с белой галочкой через SDF.
// Запуск: node scripts/generate-icons.mjs
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const crcTable = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

const chunk = (type, data) => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

const encodePNG = (size, rgba) => {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1))
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0 // filter: none
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
const lerp = (a, b, t) => a + (b - a) * t

const distToSegment = (px, py, ax, ay, bx, by) => {
  const dx = bx - ax
  const dy = by - ay
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
  const cx = ax + t * dx
  const cy = ay + t * dy
  return Math.hypot(px - cx, py - cy)
}

const TOP = hex('#3b5598')
const BOTTOM = hex('#101d40')
const CHECK = [255, 255, 255]

const drawIcon = (size) => {
  const buf = Buffer.alloc(size * size * 4)
  const s = size
  // Галочка: три опорные точки в долях стороны
  const p1 = [0.3 * s, 0.53 * s]
  const p2 = [0.445 * s, 0.675 * s]
  const p3 = [0.72 * s, 0.36 * s]
  const w = 0.082 * s

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const t = (x + y) / (2 * s)
      let r = lerp(TOP[0], BOTTOM[0], t)
      let g = lerp(TOP[1], BOTTOM[1], t)
      let b = lerp(TOP[2], BOTTOM[2], t)

      // мягкий блик в верхнем левом углу
      const glow = Math.max(0, 1 - Math.hypot(x - 0.25 * s, y - 0.2 * s) / (0.9 * s))
      r += glow * 18
      g += glow * 22
      b += glow * 34

      const d = Math.min(
        distToSegment(x + 0.5, y + 0.5, p1[0], p1[1], p2[0], p2[1]),
        distToSegment(x + 0.5, y + 0.5, p2[0], p2[1], p3[0], p3[1]),
      )
      const alpha = Math.max(0, Math.min(1, w / 2 - d + 0.5))
      r = lerp(r, CHECK[0], alpha)
      g = lerp(g, CHECK[1], alpha)
      b = lerp(b, CHECK[2], alpha)

      const i = (y * s + x) * 4
      buf[i] = Math.round(Math.min(255, r))
      buf[i + 1] = Math.round(Math.min(255, g))
      buf[i + 2] = Math.round(Math.min(255, b))
      buf[i + 3] = 255
    }
  }
  return buf
}

mkdirSync(join(root, 'public'), { recursive: true })
for (const [name, size] of [
  ['pwa-192.png', 192],
  ['pwa-512.png', 512],
  ['apple-touch-icon.png', 180],
  ['favicon.png', 64],
]) {
  writeFileSync(join(root, 'public', name), encodePNG(size, drawIcon(size)))
  console.log(`✓ public/${name}`)
}
