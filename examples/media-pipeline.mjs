import sharp from 'sharp'

export async function makeCard(inputBuffer) {
  return sharp(inputBuffer)
    .resize(1280, 720, { fit: 'cover' })
    .jpeg({ quality: 92 })
    .toBuffer()
}

export const limits = { maxInputBytes: 16 * 1024 * 1024, timeoutMs: 20000 }
