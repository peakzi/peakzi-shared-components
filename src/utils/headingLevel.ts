/** Validated HTML tag used by the shared renderer; never includes the fixed page H1. */
export type BusinessSiteHeadingTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
/** Public section/item prop input. Numeric levels remain supported for existing callers. */
export type BusinessSiteHeadingLevel = BusinessSiteHeadingTag | 2 | 3 | 4 | 5 | 6

function tag(level: unknown): string | undefined {
  if (typeof level === 'number' && Number.isInteger(level)) return `h${level}`
  return typeof level === 'string' ? level : undefined
}

export function headingTag(level: unknown, fallback: BusinessSiteHeadingTag = 'h3'): BusinessSiteHeadingTag {
  const value = tag(level)
  return value && /^h[2-6]$/.test(value) ? value as BusinessSiteHeadingTag : fallback
}

