export type BusinessSiteMotion = 'none' | 'subtle'

const FONT_PRESETS: Record<string, string> = {
  archivo: '"Archivo", Arial, sans-serif',
  'plex-sans': '"IBM Plex Sans", Arial, sans-serif',
  system: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
}

const GENERIC_FONT_FAMILIES = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji', 'fangsong',
])

export function safeFont(value: unknown): string {
  if (typeof value !== 'string') return FONT_PRESETS['plex-sans']!
  const name = value.trim()
  if (Object.prototype.hasOwnProperty.call(FONT_PRESETS, name)) return FONT_PRESETS[name]!
  if (!/^[\p{L}\p{N}][\p{L}\p{N} _.-]{0,79}$/u.test(name)) return FONT_PRESETS['plex-sans']!
  // Quoting a generic family turns it into a literal font name and loses its fallback behavior.
  const generic = name.toLowerCase()
  if (GENERIC_FONT_FAMILIES.has(generic)) return generic
  return `"${name}", Arial, sans-serif`
}

function rgbHex(red: number, green: number, blue: number): string {
  return `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}

export function safeColor(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback
  const color = value.trim()
  if (/^#[0-9a-f]{6}$/i.test(color)) return color
  if (/^#[0-9a-f]{3}$/i.test(color)) {
    return `#${[...color.slice(1)].map((digit) => digit + digit).join('')}`
  }

  const rgb = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*1(?:\.0+)?)?\s*\)$/i.exec(color)
  if (rgb) {
    const channels = rgb.slice(1, 4).map(Number)
    return channels.every((channel) => channel <= 255)
      ? rgbHex(channels[0]!, channels[1]!, channels[2]!)
      : fallback
  }

  const hsl = /^hsla?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%(?:\s*,\s*1(?:\.0+)?)?\s*\)$/i.exec(color)
  if (!hsl) return fallback
  const hue = Number(hsl[1])
  const saturation = Number(hsl[2]) / 100
  const lightness = Number(hsl[3]) / 100
  if (hue > 360 || saturation > 1 || lightness > 1) return fallback

  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation
  const secondary = chroma * (1 - Math.abs((hue / 60) % 2 - 1))
  const offset = lightness - chroma / 2
  const channels = hue < 60 ? [chroma, secondary, 0]
    : hue < 120 ? [secondary, chroma, 0]
      : hue < 180 ? [0, chroma, secondary]
        : hue < 240 ? [0, secondary, chroma]
          : hue < 300 ? [secondary, 0, chroma]
            : [chroma, 0, secondary]
  return rgbHex(
    Math.round((channels[0]! + offset) * 255),
    Math.round((channels[1]! + offset) * 255),
    Math.round((channels[2]! + offset) * 255),
  )
}

function rgbLuminance(rgb: readonly number[]): number {
  const channels = rgb.map((channel) => {
    const value = channel / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722
}

function channels(hex: string): number[] {
  return [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16))
}

function luminance(hex: string): number {
  return rgbLuminance(channels(hex))
}

/** Mix normalized, opaque hex theme colors; callers sanitize them with safeColor. */
export function mixColors(foreground: string, background: string, weight: number): string {
  const front = channels(foreground), back = channels(background)
  const amount = Number.isFinite(weight) ? Math.min(1, Math.max(0, weight)) : 0
  const rgb = front.map((value, index) => Math.round(value * amount + back[index]! * (1 - amount)))
  return rgbHex(rgb[0]!, rgb[1]!, rgb[2]!)
}

function contrast(a: string, b: string): number {
  const light = Math.max(luminance(a), luminance(b))
  const dark = Math.min(luminance(a), luminance(b))
  return (light + 0.05) / (dark + 0.05)
}

export function readableText(preferred: string, background: string): string {
  if (contrast(preferred, background) >= 4.5) return preferred
  return contrast('#000000', background) >= contrast('#ffffff', background)
    ? '#000000'
    : '#ffffff'
}

/** Foreground for opaque sRGB gradients, including an interior darker than both ends.
 * A neutral overlay is needed only when no foreground works across the gradient. */
export function readableGradient(preferred: string, start: string, end: string): { text: string; overlay: string } {
  const from = channels(start), to = channels(end)
  const at = (position: number) => rgbLuminance(from.map((value, index) => value + (to[index]! - value) * position))
  // sRGB luminance along a straight RGB interpolation is convex. Its maximum is
  // at an endpoint; find its minimum rather than testing the endpoints alone.
  let left = 0, right = 1
  for (let index = 0; index < 40; index++) {
    const a = left + (right - left) / 3, b = right - (right - left) / 3
    if (at(a) < at(b)) right = b
    else left = a
  }
  const low = Math.max(0, Math.min(at(0), at(1), at((left + right) / 2)) - 1e-7)
  const high = Math.max(at(0), at(1))
  for (const color of [preferred, '#ffffff', '#000000']) {
    const value = luminance(color)
    const minimumContrast = value >= high ? (value + .05) / (high + .05)
      : value <= low ? (low + .05) / (value + .05) : 1
    // A little headroom covers rounding when the browser renders gradient pixels.
    if (minimumContrast >= 4.55) return { text: color, overlay: 'transparent' }
  }
  // Even white underneath this overlay becomes #666666 (white contrast > 5.7).
  return { text: '#ffffff', overlay: 'rgba(0, 0, 0, 0.6)' }
}
