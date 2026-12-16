import { createElement, type HTMLAttributes, type Ref } from 'react'
import { headingTag, type BusinessSiteHeadingTag, type BusinessSiteHeadingLevel } from '../utils/headingLevel'

interface BusinessSiteHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: BusinessSiteHeadingLevel | 'span' | undefined
  fallback?: BusinessSiteHeadingTag
  /** Table cells already own their semantics; preserve their existing label span. */
  allowSpan?: boolean
  headingRef?: Ref<HTMLHeadingElement>
}

/** One stable renderer: semantic elements never select typography or create a new component. */
export function BusinessSiteHeading({ level, fallback = 'h3', allowSpan = false, headingRef, ...attributes }: BusinessSiteHeadingProps) {
  const element = allowSpan && level === 'span' ? 'span'
    : headingTag(level, fallback)
  return createElement(element, { ...attributes, ref: headingRef })
}
