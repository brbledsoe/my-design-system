# Vue architecture

For component contracts and SFC organization, use the [Vue standards by task](../standards/vue/README.md). The controls below demonstrate package placement and existing behavior. Button, Box and Switch keep their local `Props` interfaces and defaults beside the public declarations. Button and Box also declare their default slots. The [props](../standards/vue/component-props.md), [defaults](../standards/vue/component-defaults.md) and [slots](../standards/vue/component-slots.md) standards explain these conventions.

## Source and exports

- Keep layout primitives in `packages/vue/src/primitives/`. Follow [Box](../../packages/vue/src/primitives/Box.vue) for a layout primitive and [Button](../../packages/vue/src/Button.vue) or [Switch](../../packages/vue/src/Switch.vue) for an interactive control.
- Export public components from the [Vue package entry point](../../packages/vue/src/index.ts). Import them from `@my-design-system/vue` in the [Vue pilot](../../apps/vue-pilot/), just as an app using the package would.

## Styles and tokens

- Keep styles for a new component in its `.vue` file when they only apply to that component. Put shared Vue rules in the [package stylesheet](../../packages/vue/src/styles.css), available to consumers as `@my-design-system/vue/styles.css`.
- Use the existing `--mds-*` CSS variables from the [shared tokens](../../packages/tokens/src/) for values the system already defines.

## Foundation and layout

- [UiBase](../../packages/vue/src/primitives/UiBase.vue) stacks its children with the small gap (8px). Its [typed options](../../packages/vue/src/primitives/foundation.ts) select token spacing, a background, border, shape and interactive appearance. Axis padding overrides all-side padding, including when the axis value is zero. Button applies the shared styles to its native element. The pilot’s [CardSection](../../apps/vue-pilot/src/layout/CardSection.vue) shows a component extending the same contract, with a family default and a caller override.
- [Page](../../packages/vue/src/primitives/Page.vue) centers a 72rem border box, including its gutters. Its gutters use the medium space token below 768px and the xLarge token from 768px. `width="full"` removes the cap. Use `:padding-x="0"` to reach the edges.
- [Row](../../packages/vue/src/primitives/Row.vue) wraps by default. Plain [Cols](../../packages/vue/src/primitives/Col.vue) and direct children with `col` divide each line’s remainder after content-sized items and gaps. A field’s intrinsic minimum determines when it wraps. The [field example](../../apps/vue-pilot/src/layout/ProfileField.vue) requests 15rem and can shrink on a line by itself.
- Use `col-md-8` on a component whose attributes reach its root, or `md-8` on Col, for eight of twelve units including the space between those units. A viewport-only `md` item starts on a full line below 768px. `phone` and `xs` start at zero, and `tablet` and `md` start at 768px. The pilot type check rejects conflicting explicit span attributes at the same tier.
- `narrow` applies at any Row width. `roomy` applies from a 640px Row. A matching container span takes precedence over a viewport span. The [panel example](../../apps/vue-pilot/src/layout/PanelExample.vue) changes the Row width independently of the viewport.

The [pilot gallery](../../apps/vue-pilot/layout.html) pairs each example with its source. The packed browser check opens every built standalone Vue screen mounted at `#app` and checks that its rendered content has a surrounding Page, including the individual gallery examples.

## Public behavior

- Use native HTML elements for interactive controls when they provide the needed semantics and keyboard behavior. Follow the existing controls for accessible names, focus, and disabled state.
- Preserve public props, events, slots, and accessibility behavior when editing a component unless the change explicitly updates its API or behavior.
