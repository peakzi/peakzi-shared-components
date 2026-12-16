/** Shared Storybook controls: semantics change independently of title styling. */
export const headingControl = {
  control: 'select' as const,
  options: ['h2', 'h3', 'h4', 'h5', 'h6'],
  description: 'Semantic heading element. Typography stays unchanged; numeric levels 2–6 also work.',
}
