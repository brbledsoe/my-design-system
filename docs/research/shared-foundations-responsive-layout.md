# Shared foundations for responsive layout

**Status** — Research

**Reviewed 4 December 2026.** Start with REI Cedar for the Vue component model, Braid for the shared root, and GitHub Primer for what a default width actually does. For the board and inspector, the closest pair is Quasar’s docked drawer and Cedar’s container-responsive layout. Each solves one observable part of the interaction. [Cedar Surface](https://cedar.rei.com/components/surface) · [Braid Box](https://seek-oss.github.io/braid-design-system/components/Box/) · [Primer PageLayout](https://primer.style/product/components/page-layout/) · [Quasar Drawer](https://quasar.dev/layout/drawer/) · [Cedar Layout](https://cedar.rei.com/components/layout)

## The closest fit in Vue is REI Cedar

Cedar tells component authors to start with `CdrSurface` when building cards, tiles and interactive surfaces. It gives consumers named components for selection and navigation, each with its own states. A page author can reach for a plain surface for a small visual element. That division fits the two uses of Box in our [glossary](../../GLOSSARY.md). [Cedar Surface and its variants](https://cedar.rei.com/components/surface)

Cedar’s layout component arranges ordinary children. The following uses Cedar’s actual Vue API with two application fields. Assume their workspace establishes an inline-size query container. The fields stack at the smallest Cedar breakpoint and take two shares to one at the larger sizes. Moving this same template into a narrow inspector changes the arrangement. Neither field needs to know which panel contains it. [Cedar Layout examples and requirements](https://cedar.rei.com/components/layout) · [CSS container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)

```vue
<CdrLayout :columns="{ xs: 1, sm: [2, 1], md: [2, 1], lg: [2, 1] }">
  <OwnerField />
  <DueDateField />
</CdrLayout>
```

Cedar defaults to container queries and offers `queryType="media"` for viewport rules. It also lets a component author put layout and surface styling on the same element. For our Vue API, the part to borrow is that capability. The interview favors keeping element selection internal. The repeated breakpoint entries above also show the cost of putting the entire responsive rule on every screen. A named pair of fields could own it once. [Cedar Layout](https://cedar.rei.com/components/layout) · [Vue interview notes](vue-interview-handoff.md)

## Braid chooses an inset for each component

In Braid 34.11.1 for React, `Card` renders a `Box` with `padding="gutter"`. `Alert` renders a `Box` with `paddingX="gutter"` and `paddingY="medium"`. Their horizontal edges line up, and Alert can use a different vertical rhythm. The Button label also uses `gutter` for horizontal padding, except for small or transparent buttons. Changing `gutter` to tighten cards would therefore change some buttons too. [Layout foundation](https://seek-oss.github.io/braid-design-system/foundations/layout/) · [Card root](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/Card/Card.tsx#L45-L56) · [Alert root](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/Alert/Alert.tsx#L64-L74) · [Button label](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/Button/Button.tsx#L309-L333)

`<ContentBlock width="small">` sets a maximum. It renders `<Box width="full" maxWidth={width}>`, defaults the cap to `medium`, and centers the block. A narrow parent can still make it smaller. `PageBlock` adds a separate responsive rule for the space at the edge of a page. Its horizontal padding is `small` on mobile and `gutter` from tablet upwards, including when the caller asks for `width="full"`. [ContentBlock](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/ContentBlock/ContentBlock.tsx#L11-L29) · [PageBlock](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/PageBlock/PageBlock.tsx#L32-L55) · [PageBlock gutters](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/PageBlock/pageBlockGutters.ts)

## Mantine sets defaults for named components

In Mantine 9.8.3 for React, `Card` renders `Paper`, which renders `Box`. `Button` also reaches `Box`, through `UnstyledButton`. Card’s `--card-padding` defaults to the theme’s medium spacing and also sets the negative margins that let `Card.Section` reach its edges. Button derives its horizontal padding from its own size. [Card](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Card/Card.tsx#L95-L121) · [Paper](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Paper/Paper.tsx#L68-L83) · [Card and section styles](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Card/Card.module.css#L1-L51) · [Button](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Button/Button.tsx#L126-L145) · [Button root](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Button/Button.tsx#L197-L218) · [UnstyledButton root](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/UnstyledButton/UnstyledButton.tsx#L55-L63)

An application can give cards and modals a shared mobile inset by setting their `padding` defaults on a theme passed to `MantineProvider`. Here `--app-surface-inset` belongs to the application. Define it as `var(--mantine-spacing-sm)` on `:root` and switch it to `var(--mantine-spacing-md)` at the chosen viewport breakpoint. An individual `<Card padding="xl">` still wins. [Default props](https://mantine.dev/theming/default-props/) · [Card padding](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/Card/Card.tsx#L32-L36) · [Modal padding](https://github.com/mantinedev/mantine/blob/9.8.3/packages/@mantine/core/src/components/ModalBase/ModalBase.tsx#L79-L84) · [Responsive styles](https://mantine.dev/styles/responsive/)

```tsx
const surfaceDefaults = { padding: 'var(--app-surface-inset)' }

const theme = createTheme({
  components: {
    Card: Card.extend({ defaultProps: surfaceDefaults }),
    Modal: Modal.extend({ defaultProps: surfaceDefaults }),
  },
})
```

## How one mobile padding edit would reach our Vue surfaces

Adobe Spectrum documents a useful boundary for density. On containers such as cards, density changes the inset on both axes. On a collection it usually changes the gap between items. Basic buttons and text fields have their own sizing rules. That gives a precise meaning to “most box-like things” and leaves room for different component families to share the same primitive. [Spectrum component spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing)

**Proposed rule.** A standard panel, card body or settings surface uses one shared inset by default. A component author selects that rule on the component’s actual root or body. The choice of mobile value lives at the theme level. A caller can still ask for an edge-to-edge region. The selectors and cutoff in this sketch are illustrative. [Braid Card](https://github.com/seek-oss/braid-design-system/blob/braid-design-system@34.11.1/packages/braid-design-system/src/lib/components/Card/Card.tsx#L45-L56) · [CSS custom property inheritance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)

```css
:root {
  --mds-surface-inset: var(--mds-space-large);
}

@media (max-width: 599px) {
  :root {
    --mds-surface-inset: var(--mds-space-medium);
  }
}

.mds-surface {
  padding: var(--mds-surface-inset);
}
```

After those surfaces adopt the rule, tightening their phone inset means changing the mobile assignment once. The scale and the rule that applies it have different owners. Our [token source](../../packages/tokens/src/common.json) already supplies 8, 16 and 24px spacing aliases. The existing [Vue stylesheet](../../packages/vue/src/styles.css) uses the same aliases for button padding and switch gaps, so changing the underlying scale would reach those controls too. Our [Box decision](../decisions/0001-build-vue-button-on-box.md) calls for sharing the application of a preset. Today the [Box implementation](../../packages/vue/src/primitives/Box.vue) maps individual padding props and the [Button implementation](../../packages/vue/src/Button.vue) renders a native button with its own class. Creating the shared rule would be implementation work.

**A Vue alternative already in use.** Nuxt UI exposes theme settings for named parts of a component. A `UDashboardPanel` body supplies scrolling and padding. Its default slot also permits edge-to-edge content. An app can configure `ui.dashboardPanel.slots.body` globally, including in a plain Vue app using the Vite plugin. That is handy when the desired change applies specifically to dashboard panels. A shared surface inset expresses the broader policy across several component types. [DashboardPanel](https://ui.nuxt.com/docs/components/dashboard-panel) · [Nuxt UI global configuration](https://ui.nuxt.com/docs/getting-started/theme/components#global-config)

## What reacts when an inspector opens

Three things can change independently. Quasar’s drawer changes the space assigned to the workspace. A field group can choose its arrangement from that workspace’s width. A gallery can lay out as many usable cards as fit. Each choice has a different owner. [Quasar Drawer](https://quasar.dev/layout/drawer/#desktop-and-mobile-behavior) · [Cedar Layout](https://cedar.rei.com/components/layout) · [Mantine SimpleGrid](https://mantine.dev/core/simple-grid/)

| What changes | Precedent | What to borrow |
| --- | --- | --- |
| A docked inspector takes space. An overlay covers the workspace. | A desktop Quasar `QDrawer` reserves space unless overlay mode is selected. Its mobile presentation overlays. The layout breakpoint reads the window for a normal shell or the layout container for a containerized shell. [QDrawer](https://quasar.dev/layout/drawer/#desktop-and-mobile-behavior) · [QPageContainer source](https://github.com/quasarframework/quasar/blob/dev/ui/src/components/page/QPageContainer.js) | Let the shell own docking. Individual cards need no inspector-open flag. |
| The entire field pair changes arrangement when its panel narrows. | Naive UI’s Vue `NGrid` defaults to `responsive="self"`. With `cols="1 600:2"`, 600px of grid width is enough for two columns. Its `screen` option explicitly selects viewport width. The API expects grid-item children. Cedar offers the same kind of local response with ordinary children. [Naive UI responsive demo](https://github.com/tusen-ai/naive-ui/blob/main/src/grid/demos/enUS/responsive.demo.vue) · [Grid API](https://github.com/tusen-ai/naive-ui/blob/main/src/grid/demos/enUS/index.demo-entry.md) · [Cedar Layout](https://cedar.rei.com/components/layout) | Give reusable groups a well-defined width to respond to. Use viewport names such as `mobile` only for rules that actually follow the viewport. |
| The number of cards changes as soon as another card fits. | Mantine’s `SimpleGrid minColWidth="15rem"` delegates column count to CSS Grid. Every Layout’s Sidebar and Switcher let sibling groups adapt to their own space. W3C’s design system publishes a Switcher whose children all stack at a container threshold. [Mantine SimpleGrid](https://mantine.dev/core/simple-grid/) · [Every Layout Sidebar](https://every-layout.dev/layouts/sidebar/) · [Switcher](https://every-layout.dev/layouts/switcher/) · [W3C Switcher](https://design-system.w3.org/layouts/switcher.html) | Give a repeated card a useful minimum. For a form pair, switch both fields together. A tag row can wrap one tag at a time. |
| A control changes its interaction, such as opening filters in a sheet. | Nuxt UI’s `USidebar` accepts one `v-model:open` and a mobile `mode` such as `drawer` or `slideover`. Desktop uses an inline sidebar. A `UDashboardSidebar` also exposes collapsed state to its slot, so navigation can switch to icons. [Sidebar](https://ui.nuxt.com/docs/components/sidebar) · [DashboardSidebar](https://ui.nuxt.com/docs/components/dashboard-sidebar) | Let the component that owns the interaction handle the trigger and presentation. Expose state to descendants that need it for behavior. |

The earlier interview already examined Every Layout, Mantine and Shopify Polaris. All three can explain parts of the remembered sidebar effect. The record supports the behavior more clearly than the identity of the original demo. Shopify’s App Home components are especially explicit: `s-query-container` lets descendants use its measured width in responsive props and supports named query containers. Its public strings put the condition in the template. Our library could give repeated conditions names. [Previous Vue comparison](vue-layout-api-comparison.md) · [Earlier Mantine example](layout-primitive-examples.md) · [Polaris query container](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/query-container)

### Fixed-viewport browser check

I measured a standalone CSS fixture in Edge 158 with Playwright. The board established an inline-size query container. Two fields shared a 2:1 grid above the cutoff and stacked below 900px. Four cards used a 240px minimum with a 16px gap inside a padded surface. The shell could reserve 360px for the inspector or present it as a fixed overlay. The table records measured widths, distinct field rows and computed grid tracks. This exercises the browser mechanisms used in the comparison. The vendor examples above were checked against documentation and source. [CSS container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) · [Mantine minimum column width](https://mantine.dev/core/simple-grid/)

| Scenario | Viewport | Board | Field rows | Card columns |
| --- | ---: | ---: | ---: | ---: |
| Inspector closed | 1200px | 1200px | 1 | 4 |
| Inspector docked | 1200px | 840px | 2 | 3 |
| Inspector shown as a sheet | 1200px | 1200px | 1 | 4 |
| Board constrained within a smaller panel | 1200px | 520px | 2 | 1 |
| Phone | 390px | 390px | 2 | 1 |

At 390px, I changed the mobile surface inset from 16px to 12px in one declaration. Both sample surfaces changed to 12px. The button still measured 16px of horizontal padding. The 900px layout cutoff and token values were inputs to this experiment.

## Give default width a specific job

| Meaning of “default width” | A real API | Visible result |
| --- | --- | --- |
| The standard maximum for reading or page content | Braid’s `ContentBlock` defaults to the `medium` cap. Cedar’s standard `CdrContainer` grows up to 1232px and its fluid variant drops the cap. [Braid ContentBlock](https://seek-oss.github.io/braid-design-system/components/ContentBlock/) · [Cedar Container](https://cedar.rei.com/components/container) | A narrow parent can make the content smaller. A wide monitor does not stretch a reading block indefinitely. |
| The starting width of a resizable inspector | GitHub Primer’s `PageLayout.Pane` accepts `width={{ min: '256px', default: '320px', max: '480px' }}`. The pane’s controlled current width and its reset width have distinct roles. [Primer PageLayout](https://primer.style/product/components/page-layout/) | With these example values the user starts at 320px, can drag up to 480px, and can reset to the default. A saved width can take precedence on a later visit. |

For Vue, keep the preference that omitting width should produce a sensible result. Give the component that owns the decision a default appropriate to its job. A reading block, an inspector and a button can then have different defaults. A numeric column share describes a place in a row. The unqualified word `fill` on a field previously introduced a second interpretation. [Interview feedback](vue-interview-handoff.md)

## Newer work worth borrowing

- **Vuetify0 reached 1.0 on 22 July 2026.** Its Vue primitives offer a route to owning the visual language while reusing behavior. The headless Splitter has nested panels, percentage-based default and minimum sizes, keyboard handles and a collapsed-state model. That is a concrete place where dotted names earn their keep: `Splitter.Panel` and `Splitter.Handle` have meaning inside the split view. App screens can still use plain product components inside either panel. [Release calendar](https://0.vuetifyjs.com/roadmap) · [Vuetify0 approach](https://0.vuetifyjs.com/introduction/why-vuetify0) · [Splitter](https://0.vuetifyjs.com/components/semantic/splitter)
- **Nuxt UI 4.11 shipped on 21 August 2026.** Its splitter has named slots, draggable handles and size bounds. The same release brought movement onto one easing token and added reduced-motion treatment to overlays. A motion system can have a single point of control just as a spacing system can. [Nuxt UI release](https://ui.nuxt.com/docs/releases/v4.11.0) · [Theme motion](https://ui.nuxt.com/docs/getting-started/theme/design-system#motion)
- **Shopify’s Polaris Web Components 2.0 reached its stable CDN channel on 22 October 2026.** The embedded App Home library is a precedent for updating product-wide appearance behind stable component calls. Study the responsive query API in the context of its Shopify host. [Stable release](https://shopify.dev/changelog/posts/polaris-cdn-2-0-is-now-stable) · [App Home query container](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/query-container)
- **Animate UI shipped its Vue edition on 23 October 2026.** It layers Motion for Vue on Reka UI primitives. Its drawer follows a finger during a swipe and supports snap points. With reduced motion, it fades in place except when following a swipe dismissal. Its accordion can reverse direction midway and optionally keep closed content mounted and inert. These are good references for a settings sheet and an expandable panel with unsaved input. [Changelog](https://animate-ui.com/docs/changelog) · [Vue drawer](https://animate-ui.com/docs/vue/primitives/reka-ui/drawer) · [Vue accordion](https://animate-ui.com/docs/vue/primitives/reka-ui/accordion)

**What to animate.** A settings sheet entering, a card expanding or a selected item moving into a detail view each has a clear cause. Motion for Vue’s `layout` follows layout changes triggered by a Vue render. A shared `layoutId` can connect two visual elements. A CSS container query can reflow the board without triggering that render. For the board, I would let dragging a divider follow the pointer directly and use motion for opening, closing or changing presentation. Vue still owns the form state and the component that opens a dialog owns focus. [Motion layout animations](https://motion.dev/docs/vue-layout-animations) · [Motion reduced-motion policy](https://motion.dev/docs/vue-motion-config) · [Reka Dialog](https://reka-ui.com/docs/components/dialog)

**One browser capability to watch.** Element-scoped View Transitions shipped in Chrome 147. They can animate a chosen change in one pane while the rest of the page remains interactive. Browser support varies, so the same update should work immediately when the API is unavailable or the user requests reduced motion. [Chrome 147](https://developer.chrome.com/release-notes/147) · [Scoped transitions](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scoped-component-transitions) · [Browser compatibility](https://developer.mozilla.org/en-US/docs/Web/API/Element/startViewTransition)

## Tamagui lets a surface respond to its container

Tamagui Core v3 for React and React Native lets an application define a component with `styled(View, …)` and extend it with `styled(Surface, …)`. In this example both names are application components. With `sm` configured as a minimum width, Panel uses spacing token `2` in a narrow container and `4` when that container reaches `sm`. A neighboring `View` gets the rule only if its styles ask for it. [Styled components](https://tamagui.dev/docs/core/styled) · [Tokens](https://tamagui.dev/docs/core/tokens) · [Container queries](https://tamagui.dev/docs/intro/styles#container-queries)

```tsx
const Surface = styled(View, { padding: '2 @sm:4' })
const Panel = styled(Surface, { borderWidth: 1 })

function SettingsPanel() {
  return (
    <View group container>
      <Panel><Text>Account settings</Text></Panel>
    </View>
  )
}
```

On the web the group emits a CSS container query. On native the default first render precedes measurement, and the condition applies after the container’s first `onLayout`. This matters for a panel placed in a sidebar on a wide screen. [Tamagui container queries](https://tamagui.dev/docs/intro/styles#container-queries)

## What the page author would read

One real Vue call site illustrates the proposed division of work. `USidebar` below is Nuxt UI’s component. `BoardFilters` stands for application content. An expanded desktop sidebar consumes width, while opening the mobile drawer presents the same controls over the page. The viewport-aware open model and mobile mode belong to the sidebar. A gallery elsewhere in the workspace can respond to the resulting space. [Nuxt UI Sidebar](https://ui.nuxt.com/docs/components/sidebar)

```vue
<USidebar v-model:open="filtersOpen" mode="drawer" title="Board filters">
  <BoardFilters v-model="filters" />
</USidebar>
```

For this project, I would borrow the shared surface rule first, use ordinary children for a parent-owned arrangement, and give a resizable inspector its own default width. Keep the responsive numeric `col` example as a candidate for fields that need different shares. Those choices can be evaluated independently. A reviewer reading the board should see the filter, results and inspector. Someone opening their implementations should find the same inset rule and the same conventions for local layout. [Component API standard](../standards/shared/component-api-design.md) · [Vue interview notes](vue-interview-handoff.md)
