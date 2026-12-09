/*
 * Helpers for tests that look at real files: the public/ folder and image sizes.
 */
import { closeSync, openSync, readdirSync, readSync } from 'node:fs'
import path from 'node:path'

export const PUBLIC_DIR = path.resolve(import.meta.dirname, '../../public')

/**
 * Whether a site path like /images/eagle-prep/card.webp is a file in `dir` (public/ by default).
 *
 * The letter case has to match exactly. Windows treats Card.webp and card.webp as the same file,
 * but Cloudflare doesn't, so a wrong-case path would work on this computer and break on the live site.
 */
export function siteFileExists(sitePath: string, dir = PUBLIC_DIR): boolean {
  let current = dir
  for (const part of decodeURIComponent(sitePath).split('/').filter(Boolean)) {
    let names: string[]
    try {
      names = readdirSync(current)
    } catch {
      return false // `current` is a file or doesn't exist
    }
    if (!names.includes(part)) return false
    current = path.join(current, part)
  }
  return current !== dir
}

/**
 * Reads an image's width and height in pixels from the start of the file.
 * Handles the formats the site uses: PNG, JPEG and WebP.
 */
export function imageSize(file: string): { width: number; height: number } {
  const fd = openSync(file, 'r')
  const bytes = Buffer.alloc(64 * 1024)
  const length = readSync(fd, bytes, 0, bytes.length, 0)
  closeSync(fd)
  const head = bytes.subarray(0, length)

  // PNG: the size sits at a fixed place near the start.
  if (head.toString('latin1', 1, 4) === 'PNG') {
    return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) }
  }

  // WebP: three variants (lossy, lossless, extended), each storing the size differently.
  if (head.toString('latin1', 0, 4) === 'RIFF' && head.toString('latin1', 8, 12) === 'WEBP') {
    const chunk = head.toString('latin1', 12, 16)
    if (chunk === 'VP8 ') {
      return { width: head.readUInt16LE(26) & 0x3fff, height: head.readUInt16LE(28) & 0x3fff }
    }
    if (chunk === 'VP8L') {
      const bits = head.readUInt32LE(21)
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
    }
    if (chunk === 'VP8X') {
      return { width: head.readUIntLE(24, 3) + 1, height: head.readUIntLE(27, 3) + 1 }
    }
  }

  // JPEG: walk the file's sections until the one that holds the size.
  if (head[0] === 0xff && head[1] === 0xd8) {
    let offset = 2
    while (offset < head.length - 9) {
      const marker = head[offset + 1]
      const sectionLength = head.readUInt16BE(offset + 2)
      const isSizeSection = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)
      if (isSizeSection) {
        return { height: head.readUInt16BE(offset + 5), width: head.readUInt16BE(offset + 7) }
      }
      offset += 2 + sectionLength
    }
  }

  throw new Error(`Can't read the size of ${file}`)
}
