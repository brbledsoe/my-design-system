# Start here to resume the Vue component-library design interview

**Current checkpoint, 7 December 2026.** Resume at [Foundation v3 white-label feedback and type sketch](foundation-v3/README.md). Brandon agreed to base-theme action presets with curated brand overrides. The next question is whether `colors.selected` reads naturally for a selected row, option, or tile. The entries below preserve the earlier discussion.

**White-label foundation, 7 December 2026.** Brandon wants the design-system author to curate several distinct looks across color, shape and spacing. Page authors should choose from the finished options. A secondary action can have a light brand fill in one theme and a neutral fill in another. A ghost action is a complete peer of primary and secondary. The three-dot action usually has visible neutral ink and a clear resting background, with a background appearing on hover. The exact selector name is open. Brandon is considering `flavor` and `theme` and wants alternatives.

**Vocabulary and ownership.** Brandon likes `ink` for text color and `background` or `bg` for fill. He wants to explore `canvas`, `panel`, `well` and short names for ink used on a colored background. Space steps, shape roles and whether to group geometry under `BoxModel` are open. A future change from a uniform radius to individual corners should have one shared migration path. The [Vue props standard](../standards/vue/component-props.md) records the newer preference for design concepts in shared type files and local `Props` and defaults in each Vue file.

**Implementation handoff, 5 December 2026.** Begin with runnable UiBase and layout examples in the existing Vue pilot on `codex/component-library-interview`. See the [Wayfinder map](../../.scratch/vue-foundation/map.md). Brandon chose `UiBase`, without a dot, as the [foundation's design name](../../GLOSSARY.md). Earlier decisions and the pilot export use `Box`. `UiBase` can be used directly as well as underneath a named component. A shared `UiBaseProps` contract extended by a component's locally declared inputs reads well to him.

**Confirmed ownership.** UiBase defines how a choice such as horizontal padding applies. Card owns the default value for the family. A page author may explicitly override it on a part, for example to make a map reach the section edges. Brandon likes a discoverable `cardDefaults` definition and also wants authors to be able to express the values directly on a shared UiBase instance. He wants the usual hover, focus and press appearances predefined in CSS and selectable through UiBase props. A component's color can supply a coordinated set of state styles when appropriate to its interaction.

**Card composition.** Use the shallow `Card.Title` name. One body owns the shared scroll region in a constrained card. It can contain rows, sections, or arbitrary content. A `Card.Section` can also sit alongside an explicit `Card.Body`. Sections are optional. Brandon wants `Card.Header closable` to work on its own, with an optional close notification. A divider takes the width available where the author places it. Extending a nested divider to the card edges remains a possible feature.

**Default Card scrolling.** With `Card.Body` omitted, Card groups the ordinary direct children between its header and footer in one body. The body scrolls when its content exceeds the height available to it. With an explicit `Card.Body`, its children form the scroll region. For a search bar that stays visible, place the search row between the header and that explicit body. A standalone `Scrollable` and a docked section with placement options were ideas for future cases.

**Close behavior.** The header's `closable` option dismisses its owning card without a listener or a required binding. A page can attach `@close` to `Card` for follow-up work. Brandon likes DevExtreme's distinction between methods an owner can call and events it can subscribe to. `open()` and `close()` are candidates for components with an open state. DevExtreme's Vue Popup uses `show()` and `hide()` with optional `shown` and `hidden` events. [Popup guide](https://js.devexpress.com/Vue/Documentation/Guide/UI_Components/Popup/Show_and_Hide_the_Popup/)

**Responsive vocabulary.** Brandon reads `phone` and `tablet` as window widths, and `narrow` and `roomy` as the width available in a container. He likes both `xs-12 md-4` and `phone-12 tablet-4` on `Col`, including the explicit `xs`. He endorsed the examples with `col-md-8` on a field and `width-md-content` on a button. The prefixes say whether the author is assigning a row share or sizing the control. Both measurement sources may be used on the same component. He sees little need for a `respond-to` prop and rejects `base` as a screen-size name. `tablet` and `md` are exact viewport aliases starting at 768px. Other breakpoint values, alias mappings and conflict handling are open.

**Row sizing.** An ordinary `Row` lays its children out inline and wraps when they no longer fit. Authors can omit `wrap`. At `md`, `md-8` reserves eight of the whole row's twelve units. A content-sized button needing three units fits beside it with one unit free. A button needing five starts the next line. With `width="remaining"` on the field's column, the button gets its content width and the field takes the available remainder. Plain `Col`s share the remainder evenly. On a line with First name, Last name and Save, the button takes its content width and each field's column gets half the space left after gaps. Adding Email as a third plain `Col` gives each column one third. Horizontal scrolling was raised as a possible explicit exception. The overflow API spelling remains open.

**Viewport aliases.** `phone` and `xs` are synonymous and start at the smallest viewport width. Conflicting widths for the same alias pair, such as `col-md-8 col-tablet-6`, should fail a project check regardless of prop order.

**Row and Col reference, 5 December.** Follow Bootstrap 5 for ordinary grid behavior wherever it applies, together with the Vue API and field-wrapping decisions recorded here. On Brandon’s components, `col-md-8` alone identifies a column. With `<UserSummary col-md-8 />` beside `<ActivitySummary col />`, the summaries stack below `md` and use an 8/4 split from `md` when both fit. Both Bootstrap 4 and 5 use `.col-8` for an eight-unit base width. The Vue API also accepts explicit `xs` and `phone` spellings for that tier. Use the reference for routine grid details. Precedence between viewport and container rules is a system-specific question to revisit if a concrete use case needs it. [Bootstrap 5 grid](https://getbootstrap.com/docs/5.3/layout/grid/#grid-options) · [Bootstrap 4 grid](https://getbootstrap.com/docs/4.6/layout/grid/#grid-options)

**Field-driven wrapping.** A field supplies its minimum usable width for sharing a line. A plain `Col` uses that width when the Row determines which children fit together. If First name and Last name fit together and Email wraps, Email takes the space left beside Save on the second line. Once a field has a line to itself, it can shrink to the available width. For example, Email with a 240px wrapping threshold fits a 200px panel, with Save on the next line. The page author can leave breakpoints out of this layout.

**Column sizing on Brandon’s components.** Any of Brandon’s own components placed directly in a `Row` can use `col` to take part in column sizing and wrapping as if it were in a plain `Col`. For third-party components, the default is an explicit wrapper such as `<Col><VendorDatePicker /></Col>`. Beside `<UserSummary col />` and a content-sized Save button, the picker’s column and the summary share the remaining space evenly.

**Page layout.** A plain `Page` supplies the side gutters, centers its content and caps it at the shared maximum width. The heading and form align on a normal desktop and stay aligned on a wide monitor. Brandon expects width overrides to be rare. On `<Page width="full">`, the cap is removed and the usual side gutters still apply. A board can use the extra room while its first column stays aligned with the heading. When Brandon said “bleed” here, he meant the usual inset on either side.

**Page gutter override.** A page author can override the usual gutters directly on `Page` using the shared horizontal padding option. For an edge-to-edge map, `<Page width="full" :padding-x="0">` removes the width cap and sets the inset on both sides to zero.

**Routed screens and tab panels.** The project check must fail if a standalone screen such as `/permissions` can render without a surrounding `Page`. A tab route inside Edit User satisfies the requirement through that screen’s Page. `PermissionsForm` can be used in either place. How the project detects a missing Page remains open.

**Local tab layout, 5 December.** Brandon endorsed the widget structure. An outer `Tabs` owns selection across the widget. The author places the compact tab list in `Card.Header`, the matching views in `Card.Section`, and shared actions in `Card.Footer`. Switching between Chart and Table changes the section’s view and leaves Export in the footer. `Tabs.List`, `Tab` and `Tabs.View` are working names. Quasar shows independent placement for its bar and panels. Cedar and Element Plus show the alternative of declaring a label and content together. [Quasar tab panels](https://quasar.dev/vue-components/tab-panels/) · [Cedar tab](https://cedar.rei.com/components/tab) · [Element Plus tabs](https://element-plus.org/en-US/component/tabs)

**Tab labels and matching.** Pair `<Tab id="returns">` with `<Tabs.View for-id="returns">`. The label can be a string, an object with optional fields such as text, icon and count, or a composed `Tab.Label`. The object and composed forms are both appropriate for an icon and count. For styling, the recommendation is to resolve equivalent UiBase options against the same label element and defaults in either form. Initial selection and draft preservation remain open.

**Tab reordering.** `<Tabs.List reorderable>` enables dragging tabs to change their order in the strip. The tab is the item being moved. Its label describes what the user sees.

**Further layout topics.** Named layout components sharing UiBase's options remain a candidate for a later round.

## Previous round on Card parts and responsive rows

Brandon reviewed the nine foundation and twelve layout options. The example he wants to read on a page is a `Card` with meaningful parts. He leans toward `Card.Header`, a shallow `Card.Title`, repeatable content sections and an optional `Card.Footer`. He also leans toward expressing the settings title as a child component. A header can carry a close action, a footer can carry form actions, and the content between them can scroll together. At that stage the scroll boundary was open. The same naming test interests him for `Page`, tabs and their views.

**Foundation.** At the top of a feature or component he wants to read named components. Inside a part, native HTML, readable utility classes and explicit foundation props all make sense. Independent background, border, shape and padding read well. He rejected a generic `Box preset="panel"` and the element substitution in `as` and `as-child`. The latter is recorded in the [Vue props standard](../standards/vue/component-props.md). `useBox` remains a possible implementation, with a preference for seeing the important props where they apply. Named style parts such as `ui.header` interest him. `Surface` suggests a color or material to him. A density provider and a specialized selection surface drew little interest.

**A mobile padding change.** He wants to open the Card family and find one horizontal padding default shared by the participating parts. A widget can select a different default. His preference is for stable shared CSS and readable classes that are also usable directly on HTML. A small shared set of typed props on many components appeals to him. Which props have a sufficiently clear target on each component is open. He proposed several foundation names, including UI root, base, block, settings and recipe. Box was the working name during this comparison.

**Layout.** For a twelve-part form row he favors width on the child, either directly on a field or on an explicit `Col` wrapper. Both placements could express the same rule. He wants to see what adding a third child does. A parent track array with ordinary field children made this hard to predict. The earlier [gallery decision](../decisions/0002-let-box-own-fixed-column-layouts.md) describes a specific proportional arrangement. In a form row he expects the parent to own the available space, gutters and wrapping. He also raised bleed. Bare breakpoint attributes such as `col-md-2` on a `Col` are a candidate alongside a responsive object. Width syntax, the default for an unmarked child, and whether both field and wrapper forms should ship are open.

**Other reactions.** `Layout.Stack` and `Layout.Inline` read well until their direction changes. Brandon dislikes changing a named stack's axis through a utility class in a consuming template. Responsive wrapping appeals to him. He would pass on Switcher and minimum-item-width Grid as public APIs for now. He reserved judgment on the inspector's starting width. For capped content he finds `Page` an interesting place to explore structure.

**Vue checks.** In the checkout's Vue 3.5.46 compiler, `padding-x` on the SFC's outer `<template>` produced a plain section. On a rendered component it appeared in the generated props. A server-rendered `<Col col-xs-4 col-md-2 />` passed two true values to declared Boolean props. Sharing an imported props interface gives callers a typed contract. A helper or composable can apply those values to the intended element. [SFC template](https://vuejs.org/api/sfc-spec.html#template) · [Shared prop types](https://vuejs.org/guide/typescript/composition-api.html#typing-component-props) · [Boolean casting](https://vuejs.org/guide/components/props.html#boolean-casting)

**Questions from that round.** Which name reads best on the local element that applies shared rules? Is a card-family default easy to find from a part, while a widget can choose its own? Does one scrollable body around several sections match his model? For layout, compare the same child widths directly on fields and on wrappers, including a third item. Keep the search row's two width choices explicit while explaining what happens when the button label gets longer. The breakpoint owner and the element that carries the width declaration can be chosen independently. [Naive UI responsive grid items](https://github.com/tusen-ai/naive-ui/blob/main/src/grid/demos/enUS/responsive-item.demo.vue) · [Bootstrap grid](https://getbootstrap.com/docs/5.3/layout/grid/)

## Earlier checkpoint

Brandon ruled out `Columns` as a public component name. `Row` and singular `Column` are acceptable component names. For a `layout` prop he prefers values such as `stack` and `inline` over `column` and `row`. `Stack.X` / `Stack.Y` look simple to him, and `Layout.Stack` / `Layout.Inline` read especially clearly. His open question is what either name promises when the arrangement changes with the viewport, the panel width, or the content.

Brandon expects Box to appear rarely in application templates. Its roles are captured in the [glossary](../../GLOSSARY.md). The [component API standard](../standards/shared/component-api-design.md) captures his broader criterion that a reader can tell why each element is there.

Brandon finds the responsive `Group` example easy to read. His concern is a page full of `Group` wrappers whose names say little about why they exist. Compare that example with `Row` and child `Col` elements whose widths change across screen sizes. Show where naming a column adds information, especially when siblings receive different widths. For alternate presentations such as a filter bar and a sheet, he prefers the option of a responsive prop at the call site. Explicit Vue conditionals remain available. Component names, width notation and breakpoint scope are still open.

Brandon reads `Row` as covering the available width with twelve column units. Bare `col` identifies a row child as a column. Seeing a bare `col` on SearchField beside an unmarked Button leaves both widths unclear (2/5). The version with responsive `col` values directly on each field and the `Grid.Col` version each scored about 3.5–4/5. He particularly liked reading the responsive widths on the fields. `Grid.Col` made control explicit but added nesting. He would try `width` on the wrapper because `span` evokes the HTML element. Explore explicit widths for a search field and a content-sized button. The bare default, whether each row child needs a marker, and the public API remain open.

Brandon confirmed that bare `col` identifies a column while its width is a separate question. He rejected `col="content"` because content sizing reads as a width. Pairing bare `col` and `width="fill"` on the same field also reads as competing instructions. The responsive numeric `col` example remains a useful reference.

Brandon wants the system to supply a sensible default width when a component has a sizing decision to make. The spelling and value are open. The [shared foundations research](shared-foundations-responsive-layout.md) distinguishes a resizable pane’s starting width from a reading container’s maximum. Resume from the concrete examples of a site-wide mobile surface inset and a board reflowing as its inspector docks. Layout naming can wait until those responsibilities are clear.

**Earlier preferences.** Continue on `codex/component-library-interview`. Brandon liked reading named `Grid` and `Row` components in a pull request. For these examples, use the default element for generic layout, native HTML for a semantic wrapper, or a named component when it represents a meaningful pattern. Brandon dislikes exposing `as` at the call site. `Box` currently exposes it, and removing it is outside the scope of this interview round.

## Earlier discussion of surface and arrangement

Brandon observed that the two settings panel examples were identical. The comparisons had started to treat Box as a generic wrapper at the call site, which obscured its role as a shared foundation for component authors. He wants to identify the common shapes and states first, including padding, outlines, how the surface adapts on mobile, and how it looks on hover, when active, or during a drag. A component built on Box can expose a subset of those choices. This builds on the Button decision.

**Layout component** is the working term for pieces such as Row and Grid that arrange sibling content and sit between Box and a complete component such as Popover. Use an action row, wrapping chips, and a grid as examples of this responsibility. The names, defaults, and supported settings are still being discussed.

Brandon preferred `shape` over `corners` and liked `useBox` as a way to apply Box rules to a component's own root element. The revised sketches separate background color from optional shadow. Brandon liked the idea of a `state` prop and questioned what `interaction` would do. Explore browser-driven hover, press, focus, and disabled styling alongside explicit visual states such as selection. Dragging is one example of the distinction between appearance and behavior.

Brandon also found the internal `<Box class="row">` example awkward. Show the public `<Row wrap>` call and explore how Row can share Box defaults through `useBox` while owning horizontal arrangement. Whether Box itself should offer layout settings is still open.

Brandon prefers `Col` over `Column`, likes the readability of sibling `Row` groups, and likes compact spacing names such as `pa`. Try a row with ordinary children and an optional `col` sizing prop directly on a field or collection. Compare how it reads when one child or two children request the spare width. The exact sizing contract and spacing scale are open. Preserve the earlier distinction between how much room a child takes and how it arranges its own contents.

## Opening comparison from the previous round

Use notification preferences, a task that already exists in the pilot. Show a small text picture and two complete, readable Vue snippets under separate headings. Hold content, semantics, nesting, and wide/narrow outcomes constant so Brandon can judge the vocabulary. The example below is a sketch for that conversation. It combines the existing weekly-digest control and Save action with a proposed frequency and delivery-time pair to exercise responsive columns.

```text
Roomy                                Tight panel on the same screen
Notifications                        Notifications
[✓] Weekly digest                    [✓] Weekly digest
[ Frequency ] [ Delivery time ]      [ Frequency     ]
                                     [ Delivery time ]
[ Back ]               [ Save ]      [ Back ] [ Save ]
```

**A · One layout primitive**

```vue
<Box as="section">
  <Heading>Notifications</Heading>
  <Switch label="Weekly digest" />
  <Box :columns="2">
    <FrequencyField />
    <DeliveryTimeField />
  </Box>
  <Box direction="row" justify="between">
    <Button>Back</Button>
    <Button>Save</Button>
  </Box>
</Box>
```

**B · Name the row and the grid**

```vue
<Box as="section">
  <Heading>Notifications</Heading>
  <Switch label="Weekly digest" />
  <Grid :columns="2">
    <FrequencyField />
    <DeliveryTimeField />
  </Grid>
  <Row justify="between">
    <Button>Back</Button>
    <Button>Save</Button>
  </Row>
</Box>
```

The two versions have the same three layout elements. The actions stay at opposite ends of their row. The two fields stack together when their own container narrows. The component names and props illustrate a choice. The [existing pattern](../patterns/notification-preferences.md) describes what the pilot actually does.

Brandon preferred B and objected to `as="section"` in both snippets. The examples above preserve the original comparison. `FormActions` remains a possible product pattern if the footer itself repeats across forms.

## The design intent and decisions so far

- **Build for this system.** The library should absorb recurring choices so an application-wide change takes few edits. Brandon values Vue markup he can understand at a glance, familiar behavior with precedents, and few wrapper elements. Push back when a prop makes callers reconstruct layout rules or a new primitive merely renames one prop. Vue is the immediate target. React and React Native are later considerations.
- **Start from intent.** “Auto magic” is the library choosing details from intent, content, and available space. A narrower card can change how tags fit even when the browser stays the same width. [Glossary](../../GLOSSARY.md) · [Approved component API standard](../standards/shared/component-api-design.md)
- **Button uses Box’s styling rules.** Button decides which choices to expose and owns button-specific behavior. A caller should be able to use a Button directly. The current pilot still renders a native button, and its Box currently supports element selection and padding. These sources show the implementation baseline for a later change. [Button decision](../decisions/0001-build-vue-button-on-box.md) · [Button source](../../packages/vue/src/Button.vue) · [Box source](../../packages/vue/src/primitives/Box.vue)
- **Plain Box stacks vertically.** Neighboring children have an ERIQ `--eq-space-8` gap, equivalent to 0.5rem at default scale or 8px at a 16px root. Padding is independent. A described column split stacks when its container gets too narrow. Brandon confirmed the default and asked to move on from tuning the number. [Box decision](../decisions/0002-let-box-own-fixed-column-layouts.md)
- **Parent and child both get a say.** An earlier round assigned too much authority to the parent. With 600px and 200px tracks and an 8px gap, a two-thirds-width photo in the first track is 400px wide. The right track remains available. A full-width photo spanning both tracks uses 808px and the next item moves down. Brandon accepted these meanings. The exact names, where to expose them, and precedence are open. The older decision filename mentions fixed columns for link continuity. Its body carries the revised decision.

## What the last comparison actually covered

These eight cases were presented as pictures and paired Vue examples. Use the relevant one when Brandon asks what a proposed primitive buys. His last feedback concerned how to present them. A preference for code samples over tables is separate from a preference for either API.

1. **Settings panel.** Both versions use plain `<Box>` for heading, description, and switch. Padding creates the panel inset. The gap separates siblings.
2. **Actions and toolbars.** Compare `<Box direction="row" justify="between">` with `<Row justify="between">`. Back/Save sit at opposite ends. For actions grouped together, omit the spread. Spreading a vertical Box distributes children along its height when space is available. A product toolbar can own its horizontal arrangement.
3. **Wrapping filters.** Compare `<Box direction="row" wrap>` with `<Row wrap>`. Chips keep their natural widths and wrap individually. A search field with a Go button is a related case where one child grows and the other keeps its width.
4. **Paired fields.** Two equal tracks become two full-width fields together. Compare `<Box :columns="2">` with `<Grid :columns="2">`. This is one half of the opening screen above.
5. **Card collection.** Four cards across become three, two, then one as space changes. Compare `<Box layout="grid" item-size="card">` with `<Grid item-size="card">`. A hypothetical card preset lets the system choose the count from a useful minimum width.
6. **Featured photo.** Compare a three-to-one Box and a three-to-one Grid with a photo spanning two tracks above Details and Related. The narrow sketch shows Photo, Details, Related in template order. How a two-track request resolves in one column still needs agreement.
7. **Results and filters.** A proportional split can leave filters too narrow. A page-level filters slot could own a useful sidebar width and narrow placement. In the last sketch the generic split put filters on the left while the page pattern showed them on the right. Match wide placement and narrow reading order before asking Brandon to compare APIs again.
8. **Reading page.** Compare `<Box as="article" max-width="reading" centered>` for a local constraint with `<ReadingPage>` when many articles share gutters and a reading width. A product name earns its cost when a repeated layout decision can change in one place.

## Evidence and artifacts on this branch

- The [Vue layout research](vue-layout-api-comparison.md) records primary sources and local implications. Every Layout distinguishes wrapping from switching a whole group. Shopify Polaris shows a product-specific stack, grid, and page vocabulary. Radix separates width and grid placement. Bootstrap provides the parent default plus a child exception, using a twelve-part row for its usual numbered column widths. GOV.UK provided another precedent for publishing a few house layouts. [GOV.UK layout guidance](https://design-system.service.gov.uk/styles/layout/)
- The [ERIQ example](../../references/vue/eriq.toolkit.design-system/example.vue) is Brandon’s intended visual and authoring reference. Read [EqGroup](../../references/vue/eriq.toolkit.design-system/src/components/EqGroup.vue) for implemented grouping and [primComponent.ts](../../references/vue/eriq.toolkit.design-system/src/primComponent.ts) for exploratory types. Treat the snapshot as read-only. The [Box catalog example](../../apps/vue-pilot/src/BoxExample.vue) belongs to the current library.
- Keep agreed language in the glossary, consequential design choices in the two linked decision records, and evidence or alternative APIs in research. The [documentation map](../README.md) and [research index](README.md) route to these artifacts. Update this handoff’s checkpoint and next question after the next substantive round.

## How to conduct the remaining interview

Use `grill-with-docs` where installed. It combines `grilling` with `domain-modeling`. The working method travels with this file: start with visible outcomes, compare genuine alternatives, offer a recommendation with a reason, and let Brandon decide. Ask together only questions that can already be answered independently. Look up facts in the checkout and primary sources. Record terms as they settle and distinguish accepted decisions from candidate syntax. This checkpoint needs only the branch and these relative links.

After the screen comparison, follow what changes Brandon’s preference. Relevant open questions include which component owns columns, when a pattern like a toolbar or sidebar deserves a name, how an unconfigured parent interprets a child size, and what combined width/span requests do after stacking. Return to an edge case when it affects a visible outcome. Brandon explicitly asked to zoom out when the discussion became too atomic.

Later branches of the interview cover text and heading roles, collections and reordering, and when a secondary primitive earns a public API. Descriptive names like `DateOnly`, `TimeOnly`, `DateRange`, and `RelativeTimestamp` illustrate how a component can absorb formatting choices. `SmallButton` versus a size prop and text/icon props versus slots are still open. Existing pilots supply history. Cleanup was discussed tentatively and has no agreed scope.
