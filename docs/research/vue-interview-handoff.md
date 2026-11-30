# Start here to resume the Vue component-library design interview

**Checkpoint, 30 November 2026.** Continue on `codex/component-library-interview`. Brandon has confirmed how a plain Box behaves. The question now is which layout concepts an app developer should see when reading a whole Vue screen. The last round showed eight scenarios. Brandon requested clearer, code-first comparisons and has **yet to choose between the API families**. Resume the design interview here. Implementation follows a shared decision.

## Open the next conversation with one screen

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

**Suggested opening question:** “Reading those two templates, which would you rather find in a pull request? Can you tell which group stacks when this panel narrows?” The previous interviewer favored B because the tag names make the two behaviors easy to find. Brandon is open to a second primitive when it earns its place. Ask for his read before treating B as a decision. A useful third option *if the footer itself repeats* is a `FormActions` component that owns grouping and narrow behavior across forms.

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
