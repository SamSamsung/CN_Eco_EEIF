import type { ProofFile } from '../types'

const MAX_IMAGE_DIMENSION = 900
const JPEG_QUALITY = 0.72
const MAX_RAW_FILE_BYTES = 450 * 1024 // 450 Ko max stocké brut dans localStorage

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('Impossible de lire le fichier.'))
    reader.readAsDataURL(file)
  })
}

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      try {
        let { width, height } = img
        if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
          const ratio = Math.min(
            MAX_IMAGE_DIMENSION / width,
            MAX_IMAGE_DIMENSION / height,
          )
          width = Math.round(width * ratio)
          height = Math.round(height * ratio)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(objectUrl)
          readAsDataUrl(file).then(resolve).catch(reject)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        const compressed = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
        URL.revokeObjectURL(objectUrl)
        resolve(compressed)
      } catch (err) {
        URL.revokeObjectURL(objectUrl)
        reject(err)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      readAsDataUrl(file).then(resolve).catch(reject)
    }
    img.src = objectUrl
  })
}

/**
 * Convertit un fichier ou une photo prise en objet `ProofFile` léger et
 * compatible avec la persistance `localStorage` du prototype.
 */
export async function processProofFile(file: File): Promise<ProofFile> {
  const isImage = file.type.startsWith('image/')
  let dataUrl = ''

  if (isImage) {
    dataUrl = await compressImage(file)
  } else if (file.size <= MAX_RAW_FILE_BYTES) {
    dataUrl = await readAsDataUrl(file)
  }

  return {
    id: `proof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: file.name || `photo-${new Date().toISOString().slice(0, 10)}.jpg`,
    mimeType: file.type || 'application/octet-stream',
    size: file.size,
    dataUrl,
    uploadedAt: new Date().toISOString(),
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}

/**
 * Génère une vignette SVG légère pour les preuves de démonstration pré-remplies.
 */
export function createDemoPhotoDataUrl(
  title: string,
  subtitle: string,
  accentHex: string,
): string {
  const safeTitle = title.replace(/[<>&"]/g, '')
  const safeSub = subtitle.replace(/[<>&"]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#002798"/>
        <stop offset="100%" stop-color="${accentHex}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#bg)"/>
    <circle cx="540" cy="80" r="110" fill="rgba(255,255,255,0.09)"/>
    <circle cx="95" cy="340" r="130" fill="rgba(255,127,0,0.16)"/>
    <rect x="44" y="44" width="170" height="32" rx="16" fill="#ff7f00"/>
    <text x="129" y="65" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#1c1f2a">PREUVE TERRAIN EEIF</text>
    <text x="44" y="210" font-family="sans-serif" font-size="28" font-weight="700" fill="#ffffff">${safeTitle}</text>
    <text x="44" y="248" font-family="sans-serif" font-size="17" fill="rgba(255,255,255,0.88)">${safeSub}</text>
    <text x="44" y="352" font-family="sans-serif" font-size="13" fill="rgba(255,255,255,0.7)">Camp d’été · Pièce transmise au QG CN Eco</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
