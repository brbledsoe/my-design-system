type Span = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
type Tier = 'xs' | 'phone' | 'md' | 'tablet' | 'narrow' | 'roomy'
type Flag<Keys extends string> = { [K in Keys]?: boolean | '' }

/** Boolean layout attributes fall through to the root for CSS to measure in its Row. */
export type RowItemProps = Flag<'col' | `col-${Span}` | `col-${Tier}-${Span}` | `width-${Tier}-content`>
export type ColumnShorthand = Flag<`${Tier}-${Span}`>
