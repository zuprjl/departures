export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function generateGate(): string {
  const letters = 'ABCDEFGH'
  return `${letters[Math.floor(Math.random() * letters.length)]}${Math.floor(Math.random() * 9) + 1}`
}

export function generateFlightCode(): string {
  return `DRM ${Math.floor(Math.random() * 900) + 100}`
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function padDestination(text: string, width = 24): string {
  const padded = text.slice(0, width)
  return padded + '.'.repeat(Math.max(0, width - padded.length))
}

const FLIP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .-/'

export function randomFlipSequence(target: string, steps = 8): string[] {
  const seq: string[] = []
  for (let i = 0; i < steps - 1; i++) {
    seq.push(FLIP_CHARS[Math.floor(Math.random() * FLIP_CHARS.length)])
  }
  seq.push(target === ' ' ? ' ' : target)
  return seq
}
