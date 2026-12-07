# Foundation v3 white-label checkpoint

On 7 December 2026, Brandon agreed that the base theme owns the action presets. A brand can override a preset and inherit the rest. The design-system author curates each complete look, including spacing, typography, borders, and shape. A page author chooses an action with `variant`. The whole brand look is a `theme`.

**Resume here.** Brandon had just seen the TypeScript sketch below. The unanswered question was “Does `colors.selected` read naturally to you alongside `colors.default` and `colors.muted`?” A selected row, option, or tile could use the same pair. Continue the design conversation from his reaction. The sketch, color values, percentages, and local Button default are proposals.

## Feedback that shaped the sketch

- Brandon likes `ink`, `default`, and `muted`. He likes the idea of a recommended ink for a fill. A bright green brand may need dark ink and a deep purple may need white. Choosing the brand fill should bring its matching ink along.
- Keep component names such as card and panel out of color roles. Brandon also ruled out sunken and raised. Names such as “on primary hovered in dark mode” expose decisions he wants the theme and shared styles to handle.
- Primary, secondary, and ghost are peer choices. A three-dot More action stays visible at rest. When the action sits inside a selected table row, its hover fill should adapt to the row automatically. The person building the table should only have to choose ghost.
- Earlier open topics include the spacing vocabulary, whether several consumers need a shared `BoxModel`, and how one radius can evolve into individual corners. A sheet with rounded top corners and square bottom corners is the example to revisit.

## The proposed Foundation types

```ts
export type ActionVariant = 'primary' | 'secondary' | 'ghost'

export interface ColorPair {
  bg: string
  ink: string
}

export interface ThemeColors {
  default: ColorPair
  muted: ColorPair
  selected: ColorPair
  brand: ColorPair
  brandSubtle: ColorPair
}

export interface ActionPreset {
  // 'clear' keeps the surrounding background visible and inherits its ink.
  bg: keyof ThemeColors | 'clear'
  border: 'none' | 'subtle'
}

export type Space = 'sm' | 'md' | 'lg'
export type Radius = 'sm' | 'md' | 'round'

export interface Theme {
  colors: ThemeColors
  actions: Record<ActionVariant, ActionPreset>
  space: Record<Space, string>
  radius: Record<Radius, string>
  typography: {
    fontFamily: string
    actionWeight: number
  }
  border: {
    subtle: string
  }
}

export const baseTheme: Theme = {
  colors: {
    default:     { bg: '#ffffff', ink: '#24242b' },
    muted:       { bg: '#f3f3f6', ink: '#454550' },
    selected:    { bg: '#e2e2e9', ink: '#262631' },
    brand:       { bg: '#542694', ink: '#ffffff' },
    brandSubtle: { bg: '#eee7f8', ink: '#48217c' },
  },

  actions: {
    primary:   { bg: 'brand', border: 'none' },
    secondary: { bg: 'brandSubtle', border: 'none' },
    ghost:     { bg: 'clear', border: 'none' },
  },

  space: { sm: '0.25rem', md: '0.5rem', lg: '1rem' },
  radius: { sm: '0.25rem', md: '0.5rem', round: '9999px' },
  typography: { fontFamily: 'system-ui, sans-serif', actionWeight: 600 },
  border: { subtle: '1px solid #c9c9d2' },
}

export const greenTheme: Theme = {
  ...baseTheme,

  colors: {
    ...baseTheme.colors,
    brand:       { bg: '#81e636', ink: '#142509' },
    brandSubtle: { bg: '#e2f7d5', ink: '#244315' },
  },

  actions: {
    ...baseTheme.actions,
    secondary: { bg: 'muted', border: 'subtle' },
  },

  radius: { ...baseTheme.radius, md: '0.25rem' },
}
```

“Where did we preset secondary?” Start at `baseTheme.actions.secondary`. Preview has a light brand fill there. The green theme changes Preview to a neutral fill with a subtle border. Save inherits the primary preset and gets the green brand's dark ink from the pair.

## More on a selected row

The row applies both the background and foreground from `colors.default` or `colors.selected`. The icon paints with `currentColor`. These shared action styles show how the whole button picks up a hover fill while the row's background still shows through.

```css
.action-clear {
  color: inherit;
  background-color: transparent;
}

.action-clear:hover {
  background-color: color-mix(in srgb, currentColor 10%, transparent);
}

.action-clear:active {
  background-color: color-mix(in srgb, currentColor 16%, transparent);
}

.action-clear:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

## The Vue side of the proposal

```vue
<!-- Button.vue -->
<script setup lang="ts">
import type { ActionVariant } from './primitives/foundation-v3'

interface Props {
  variant?: ActionVariant
}

withDefaults(defineProps<Props>(), {
  variant: 'secondary',
})
</script>
```

```vue
<Button variant="primary">Save</Button>
<Button variant="secondary">Preview</Button>
<Button variant="ghost" aria-label="More actions">
  <MoreIcon />
</Button>
```

## Material to open after pulling

- [Original white-label feedback](white-label-feedback.txt) preserves Brandon's wording.
- [Architecture and color comparison](architecture-review.html) compares thirteen systems, three theme strategies, spacing, and the corner migration.
- [Interactive action specimen](action-presets.html) shows Save, Preview, and More across two earlier looks. Open the HTML file locally and switch themes. The initial “Crisp · neutral” selection was a preview default.
- [Earlier interview](../vue-interview-handoff.md) covers UiBase, Card, layout, and how Brandon prefers to review design proposals.
- [Current pilot foundation](../../../packages/vue/src/primitives/foundation.ts), [legacy vocabulary](../../../packages/vue/src/primitives/foundation-from-old-eq-code.ts), and [v3 placeholder](../../../packages/vue/src/primitives/foundation-v3.ts) identify the code as of this checkpoint. Implementation and wiring are a later step.
