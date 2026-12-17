import { describe, expect, it } from 'vitest'
import { whyChooseUsStyle } from './appearance'

describe('whyChooseUsStyle', () => {
  it('uses safe neutral defaults and the shared font/radius conventions', () => {
    expect(whyChooseUsStyle({})).toMatchObject({ '--pz-business-why-background': '#ffffff', '--pz-business-why-text': '#12171c',
      '--pz-business-why-card-background': '#ffffff', '--pz-business-why-radius': '8px' })
  })
  it('uses the website palette and ignores a fourth accent when the palette is provided', () => {
    expect(whyChooseUsStyle({ gradientStartColor: '#17392f', gradientEndColor: '#416951', accentColor: '#ff0000' }))
      .toMatchObject({ '--pz-business-why-text': '#17392f', '--pz-business-why-card-accent': '#416951',
        '--pz-business-why-fill': 'linear-gradient(135deg in srgb, #17392f, #416951)' })
  })
  it('supports legacy text/accent colors and contrasting independent card surfaces', () => {
    expect(whyChooseUsStyle({ backgroundColor: '#ffffff', textColor: '#223344', accentColor: '#1d4f8c', cardBackgroundColor: '#000000' }))
      .toMatchObject({ '--pz-business-why-text': '#223344', '--pz-business-why-accent': '#1d4f8c',
        '--pz-business-why-fill':'linear-gradient(135deg in srgb, #12171c, #1d4f8c)',
        '--pz-business-why-card-background': '#000000', '--pz-business-why-card-text': '#ffffff',
        '--pz-business-why-card-accent': '#1d4f8c', '--pz-business-why-badge-text': '#ffffff' })
  })
  it('keeps text readable on dark surfaces', () => {
    expect(whyChooseUsStyle({ backgroundColor: '#000000', gradientStartColor: '#111111' }))
      .toMatchObject({ '--pz-business-why-text': '#ffffff', '--pz-business-why-card-text': '#ffffff' })
  })
  it('uses the end stop independently, and applies a protective overlay only when needed', () => {
    expect(whyChooseUsStyle({ gradientStartColor:'#000000', gradientEndColor:'#ffffff' })).toMatchObject({
      '--pz-business-why-fill': 'linear-gradient(135deg in srgb, #000000, #ffffff)',
      '--pz-business-why-on-fill': '#ffffff', '--pz-business-why-fill-overlay':'rgba(0, 0, 0, 0.6)',
    })
    expect(whyChooseUsStyle({ gradientEndColor:'#1d4f8c' })).toMatchObject({
      '--pz-business-why-fill':'linear-gradient(135deg in srgb, #12171c, #1d4f8c)',
      '--pz-business-why-fill-overlay':'transparent',
    })
  })
  it('derives badge and muted paragraph colors from their actual card surface', () => {
    expect(whyChooseUsStyle({ gradientStartColor:'#03080e', gradientEndColor:'#1d4f8c', cardBackgroundColor:'#ffffff' }))
      .toMatchObject({ '--pz-business-why-badge-background':'#e8edf4', '--pz-business-why-badge-text':'#1d4f8c' })
    expect(whyChooseUsStyle({ textColor:'#767676', accentColor:'#767676' }))
      .toMatchObject({ '--pz-business-why-badge-text':'#000000', '--pz-business-why-description':'#000000' })
  })
  it('derives the soft header independently from the badge/card base surface', () => {
    expect(whyChooseUsStyle({ backgroundColor:'#ffffff', cardBackgroundColor:'#000000', gradientStartColor:'#03080e', gradientEndColor:'#1d4f8c' }))
      .toMatchObject({
        '--pz-business-why-soft-background':'#e8edf4', '--pz-business-why-soft-text':'#03080e',
        '--pz-business-why-badge-background':'#03080e', '--pz-business-why-badge-text':'#ffffff',
        '--pz-business-why-on-fill':'#ffffff', '--pz-business-why-fill-description':'#e8edf4',
      })
  })
  it('protects soft-header and gradient copy for a dark surface and light palette', () => {
    expect(whyChooseUsStyle({ backgroundColor:'#000000', gradientStartColor:'#ffffff', gradientEndColor:'#eeeeee' }))
      .toMatchObject({ '--pz-business-why-soft-text':'#ffffff', '--pz-business-why-on-fill':'#000000', '--pz-business-why-fill-description':'#181818' })
  })
  it('keeps gradient descriptions on the same protected foreground for mixed stops', () => {
    expect(whyChooseUsStyle({ gradientStartColor:'#000000', gradientEndColor:'#ffffff' }))
      .toMatchObject({ '--pz-business-why-on-fill':'#ffffff', '--pz-business-why-fill-description':'#ffffff', '--pz-business-why-fill-overlay':'rgba(0, 0, 0, 0.6)' })
  })
  it('preserves a light brand accent for decoration while choosing readable badge text', () => {
    expect(whyChooseUsStyle({ gradientStartColor:'#123456', gradientEndColor:'#ffdd00' })).toMatchObject({
      '--pz-business-why-card-accent':'#ffdd00', '--pz-business-why-badge-text':'#000000',
    })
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
