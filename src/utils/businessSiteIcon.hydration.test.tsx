import { act, type ReactElement } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { businessSiteIcon } from './businessSiteIcon'

describe('business icon hydration with an accessibility font scanner', () => {
  it('server-renders the user icon synchronously without a pending icon span', () => {
    const html = renderToStaticMarkup(<>{businessSiteIcon('user')}</>)
    expect(html).toContain('lucide-user')
    expect(html).not.toContain('<span')
  })

  it('hydrates a lazy icon placeholder without font bookkeeping attributes being injected', async () => {
    const icon = businessSiteIcon('file-search') as ReactElement<{ fallback: ReactElement }>
    const placeholder = icon.props.fallback
    const holder = document.createElement('div')
    holder.innerHTML = renderToString(placeholder)
    document.body.append(holder)
    // CookieYes records original font sizes on text/container elements before
    // delayed client boundaries hydrate. Decorative SVGs are outside its scan.
    holder.querySelectorAll('h1,h2,h3,h4,h5,h6,p,a,dl,dt,li,ol,th,td,span,blockquote,.cya11y-text,div,button')
      .forEach(element => element.setAttribute('data-cya11y-org-font-size', '16'))
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    const recover = vi.fn()
    let root: ReturnType<typeof hydrateRoot> | undefined
    try {
      await act(async () => { root = hydrateRoot(holder, placeholder, { onRecoverableError: recover }) })
      expect(recover).not.toHaveBeenCalled()
      expect(errors.mock.calls.map(args => String(args[0])).join('\n')).not.toMatch(/hydrated|hydration/i)
      const svg = holder.querySelector('svg')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
      expect(svg).toHaveAttribute('focusable', 'false')
      expect(svg).toHaveAttribute('width', '17')
      expect(svg).toHaveAttribute('height', '17')
      expect(holder.querySelector('[data-cya11y-org-font-size]')).toBeNull()
    } finally {
      await act(async () => { root?.unmount() })
      holder.remove()
      errors.mockRestore()
    }
  })
})
