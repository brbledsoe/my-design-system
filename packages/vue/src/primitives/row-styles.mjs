// Compile the finite bare-attribute vocabulary into ordinary CSS at package build time.
const rules = []
const responsiveItems = []
const tiers = [
  { names: ['xs', 'phone'], tier: 'xs' },
  { names: ['md', 'tablet'], tier: 'md', query: '@media (min-width: 768px)' },
  { names: ['narrow'], tier: 'narrow' },
  { names: ['roomy'], tier: 'roomy', query: '@container mds-row (min-width: 640px)' },
]
const flag = name => `[${name}=""], [${name}="true"]`
const item = selectors => `.mds-row > :where(${selectors.join(', ')})`
for (const { names, tier, query } of tiers) {
  const responsive = []
  for (let span = 1; span <= 12; span++) {
    const selectors = names.flatMap(name => [
      flag(`col-${name}-${span}`),
      `.mds-col:is(${flag(`${name}-${span}`)})`,
    ])
    if (tier === 'xs') selectors.push(flag(`col-${span}`))
    responsiveItems.push(...selectors)
    responsive.push(`${item(selectors)} { --mds-basis: max(0px, calc(${span} * var(--mds-track) - var(--mds-track-gap))); }`)
  }
  const content = names.map(name => flag(`width-${name}-content`))
  responsiveItems.push(...content)
  responsive.push(`${item(content)} { --mds-basis: auto; --mds-grow: 0; }`)
  rules.push(query ? `${query} {\n${responsive.join('\n')}\n}` : responsive.join('\n'))
}
// A responsive-only item stacks until its first matching rule.
export const rowStyles = [`${item(responsiveItems)} { --mds-basis: 100%; --mds-grow: 0; }`, ...rules].join('\n')
