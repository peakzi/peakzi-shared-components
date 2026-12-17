import { describe, expect, it } from 'vitest'
import { mixColors, readableGradient } from './siteAppearance'

function rgb(hex: string) { return [1,3,5].map(index => Number.parseInt(hex.slice(index,index + 2),16)) }
function luminance(values: number[]) {
  return values.map(value => value / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
    .reduce((total,value,index) => total + value * [0.2126,0.7152,0.0722][index]!,0)
}
function ratio(text: string, background: number[]) {
  const a=luminance(rgb(text)), b=luminance(background)
  return (Math.max(a,b) + .05) / (Math.min(a,b) + .05)
}

describe('readableGradient', () => {
  it('preserves a readable theme foreground and the original gradient', () => {
    expect(readableGradient('#fff8ee','#03080e','#1d4f8c')).toEqual({ text:'#fff8ee', overlay:'transparent' })
  })
  it('uses dark text for light gradients', () => {
    expect(readableGradient('#ffffff','#ffffff','#eeeeee')).toEqual({ text:'#000000', overlay:'transparent' })
  })
  it('protects text when opposite endpoints have no common readable foreground', () => {
    expect(readableGradient('#777777','#000000','#ffffff')).toEqual({ text:'#ffffff', overlay:'rgba(0, 0, 0, 0.6)' })
  })
  it('detects an interior that is darker than both endpoints', () => {
    expect(ratio('#000000',rgb('#ff0000'))).toBeGreaterThan(4.5)
    expect(ratio('#000000',rgb('#00aa00'))).toBeGreaterThan(4.5)
    expect(readableGradient('#ffffff','#ff0000','#00aa00').overlay).not.toBe('transparent')
  })
  it.each([
    ['#03080e','#1d4f8c'], ['#ffffff','#eeeeee'], ['#000000','#ffffff'], ['#ff0000','#00aa00'],
    ['#17392f','#416951'], ['#12171c','#716a64'], ['#ffff00','#ffffff'], ['#767676','#777777'],
    ['#ff0000','#0000ff'], ['#eeeeee','#123456'], ['#00ffff','#ff00ff'],
  ])('keeps text readable across the rendered %s to %s gradient', (start,end) => {
    const result=readableGradient('#ffffff',start,end)
    const from=rgb(start), to=rgb(end)
    for(let step=0;step<=200;step++) {
      const background=from.map((value,index) => Math.round(value + (to[index]! - value) * step / 200))
      const rendered=result.overlay === 'transparent' ? background : background.map(value => Math.round(value * .4))
      expect(ratio(result.text,rendered)).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('mixColors', () => {
  it('mixes opaque theme colors for muted text and badge surfaces', () => {
    expect(mixColors('#000000','#ffffff',.25)).toBe('#bfbfbf')
    expect(mixColors('#000000','#ffffff',0)).toBe('#ffffff')
    expect(mixColors('#000000','#ffffff',1)).toBe('#000000')
  })
  it('bounds the mix amount safely', () => {
    expect(mixColors('#000000','#ffffff',-1)).toBe('#ffffff')
    expect(mixColors('#000000','#ffffff',2)).toBe('#000000')
    expect(mixColors('#000000','#ffffff',NaN)).toBe('#ffffff')
  })
})
