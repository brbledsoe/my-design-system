import type { RowItemProps } from './row-sizing'

export type Space = 0 | 'small' | 'medium' | 'large' | 'xLarge'

/** Spacing applies to the root. Axis-specific padding overrides padding. */
export interface UiBaseProps extends /* @vue-ignore */ RowItemProps {
  padding?: Space
  paddingX?: Space
  paddingY?: Space
  gap?: Space
  background?: 'surface' | 'canvas' | 'action'
  border?: boolean
  shape?: 'control' | 'panel'
  /** Enables hover, focus-visible and pressed styles on the element owning interaction. */
  interactive?: boolean
}

function length(value?: Space) {
  if (value === undefined) return undefined
  if (value === 0) return '0px'
  return 'var(--mds-space-' + (value === 'xLarge' ? 'x-large' : value) + ')'
}

/** Apply foundation styling to the component's own element, including native controls. */
export function foundationBindings(props: UiBaseProps) {
  return {
    class: [
      props.background && 'mds-bg-' + props.background,
      props.shape && 'mds-shape-' + props.shape,
      { 'mds-bordered': props.border, 'mds-interactive': props.interactive },
    ],
    style: {
      paddingInline: length(props.paddingX ?? props.padding),
      paddingBlock: length(props.paddingY ?? props.padding),
      '--mds-gap': length(props.gap),
    },
  }
}
