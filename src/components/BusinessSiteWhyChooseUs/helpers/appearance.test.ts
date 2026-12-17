import { describe, expect, it } from 'vitest'
import { whyChooseUsStyle } from './appearance'

describe('whyChooseUsStyle', () => {
  it('uses safe neutral defaults and the shared font/radius conventions', () => {
    expect(whyChooseUsStyle({})).toMatchObject({ '--pz-business-why-background': '#ffffff', '--pz-business-why-text': '#12171c',
      '--pz-business-why-card-background': '#ffffff', '--pz-business-why-radius': '8px' })
  })
  it('uses the website palette and ignores a fourth accent when the palette is provided', () => {
    expect(whyChooseUsStyle({ gradientStartColor: '#17392f', gradientEndColor: '#416951', accentColor: '#ff0000' }))
      .toMatchObject({ '--pz-business-why-text': '#17392f', '--pz-business-why-card-accent': '#17392f' })
  })
  it('supports legacy text/accent colors and contrasting independent card surfaces', () => {
    expect(whyChooseUsStyle({ backgroundColor: '#ffffff', textColor: '#223344', accentColor: '#1d4f8c', cardBackgroundColor: '#000000' }))
      .toMatchObject({ '--pz-business-why-text': '#223344', '--pz-business-why-accent': '#1d4f8c',
        '--pz-business-why-card-background': '#000000', '--pz-business-why-card-text': '#ffffff', '--pz-business-why-card-accent': '#ffffff' })
  })
  it('keeps text readable on dark surfaces', () => {
    expect(whyChooseUsStyle({ backgroundColor: '#000000', gradientStartColor: '#111111' }))
      .toMatchObject({ '--pz-business-why-text': '#ffffff', '--pz-business-why-card-text': '#ffffff' })
  })
  it('rejects unsafe CSS input', () => {
    const style = whyChooseUsStyle({ backgroundColor: 'url(unsafe)', cardBackgroundColor: 'url(unsafe)', textColor: 'red; unsafe',
      accentColor: 'var(--unsafe)', font: 'bad; font', headingFont: 'bad; font', buttonRadius: 'invalid' as '8px' })
    expect(JSON.stringify(style)).not.toContain('unsafe')
    expect(JSON.stringify(style)).not.toContain('bad;')
    expect(style['--pz-business-why-radius' as keyof typeof style]).toBe('8px')
  })
  it.each(['2px','8px','16px','32px'] as const)('accepts the shared %s radius', buttonRadius => {
    expect(whyChooseUsStyle({ buttonRadius })['--pz-business-why-radius' as keyof ReturnType<typeof whyChooseUsStyle>]).toBe(buttonRadius)
  })
})
