# Surface and layout primitives in Vue and React libraries

**Status** — Research

The first three examples use the same settings panel. The toolbar and project card then explore sizing and nesting. The markup and breakpoint choices are illustrative.

## Vuetify · Sheet, Row and Col

~~~vue
<v-sheet border rounded class="pa-4">
  <h2>Notification schedule</h2>
  <v-row>
    <v-col cols="12" md="6">
      <v-select label="Frequency" :items="['Daily', 'Weekly']" />
    </v-col>
    <v-col cols="12" md="6">
      <v-text-field label="Delivery time" type="time" />
    </v-col>
  </v-row>
</v-sheet>
~~~

`v-sheet` provides a surface with one content slot. Its default elevation is zero. The example requests a border, rounded corners and padding on that surface. [Vuetify Sheet](https://vuetifyjs.com/en/components/sheets/) · [Sheet implementation](https://raw.githubusercontent.com/vuetifyjs/vuetify/master/packages/vuetify/src/components/VSheet/VSheet.tsx)

`v-row` arranges its direct `v-col` children on a 12-part flex grid. Unconfigured columns share the available row width. Here each column explicitly takes a full row below the `md` viewport breakpoint and half a row from `md` upwards. If the panel moves into a narrow sidebar on a wide screen, the half-width setting still applies. [Vuetify Grid](https://vuetifyjs.com/en/components/grids/)

## Element Plus · Card, Row and Col

~~~vue
<el-card shadow="never">
  <template #header><h2>Notification schedule</h2></template>
  <el-row :gutter="16">
    <el-col :sm="12">
      <label>Frequency <select><option>Daily</option><option>Weekly</option></select></label>
    </el-col>
    <el-col :sm="12">
      <label>Delivery time <input type="time" /></label>
    </el-col>
  </el-row>
</el-card>
~~~

`el-card` has body content plus optional header and footer slots. Its default shadow is always visible. The example turns the shadow off and puts the heading in the header slot. [Element Plus Card](https://element-plus.org/en-US/component/card.html)

`el-col` defaults to all 24 parts of a row, so each field starts on its own line. At a viewport width of 768px, `:sm="12"` gives each field half of the row. The row's default gutter is zero. For a group of naturally sized controls, `<el-space wrap>` is another option. Space defaults to a horizontal direction, small spacing and wrapping turned off. Adding `wrap` lets individual controls move to the next line as space runs out. [Element Plus Layout](https://element-plus.org/en-US/component/layout.html) · [Element Plus Space](https://element-plus.org/en-US/component/space.html)

## Mantine · Paper, Stack and SimpleGrid

~~~tsx
import { Paper, Select, SimpleGrid, Stack, TextInput, Title } from '@mantine/core'

export function NotificationSchedule() {
  return (
    <Paper withBorder p="md">
      <Stack>
        <Title order={2}>Notification schedule</Title>
        <SimpleGrid type="container" cols={{ base: 1, '32em': 2 }}>
          <Select label="Frequency" data={['Daily', 'Weekly']} />
          <TextInput label="Delivery time" type="time" />
        </SimpleGrid>
      </Stack>
    </Paper>
  )
}
~~~

`Paper` supplies a background that follows the color scheme. The example requests a border and padding. `Stack` gives the heading and fields a vertical arrangement, stretches its children across the available width, and supplies the theme's medium gap. For a horizontal action row, `Group` uses the same default gap and wraps its children by default. [Mantine Paper](https://mantine.dev/core/paper/) · [Stack styles](https://raw.githubusercontent.com/mantinedev/mantine/master/packages/@mantine/core/src/components/Stack/Stack.module.css) · [Group styles](https://raw.githubusercontent.com/mantinedev/mantine/master/packages/@mantine/core/src/components/Group/Group.module.css)

`SimpleGrid` puts the column rule on the parent. Its responsive values normally follow viewport breakpoints. In container mode, the grid above has one column below 32em of available width and two from 32em upwards, even inside a sidebar. For a collection with an unknown number of cards, `<SimpleGrid minColWidth="16rem">` lets the grid derive the count from the available space and a minimum track width. [Mantine SimpleGrid](https://mantine.dev/core/simple-grid/)

For the Vue design interview, two choices can be tried independently. A named surface could supply the panel's appearance, while a named Grid could give both fields a shared width rule. To tell which responsive rule an example uses, put the same panel on a full page and in a sidebar at the same viewport width. See the [existing Vue layout comparison](vue-layout-api-comparison.md).

## Braid gives wrapping and stacking distinct behaviors

For tag-like items, `Inline` wraps siblings individually. For a search toolbar, `Columns` can size the action to its content, let the input occupy the available width, and stack the pair below a named viewport breakpoint. Braid calls a vertical group a `Stack` and reserves `Column` for a child in a horizontal layout. [Inline](https://seek-oss.github.io/braid-design-system/components/Inline/) · [Columns](https://seek-oss.github.io/braid-design-system/components/Columns/) · [Stack](https://seek-oss.github.io/braid-design-system/components/Stack/)

```tsx
<Columns space="small" collapseBelow="tablet">
  <Column>
    <ProjectSearchField />
  </Column>
  <Column width="content">
    <SearchButton />
  </Column>
</Columns>
```

The search controls are application components. The surrounding layout uses Braid's public API. In our sidebar example, a viewport breakpoint represents the screen size. A panel-width threshold would express a different requirement.

## Chakra UI names both stack directions

```tsx
<Box borderWidth="1px" borderRadius="md" p="4">
  <VStack align="stretch">
    <ProjectSummary />
    <HStack justify="space-between">
      <ProjectStatus />
      <OpenProjectButton />
    </HStack>
  </VStack>
</Box>
```

The outer Box supplies the edge and inset. Chakra's Stack defaults to a vertical arrangement with an 8px gap. Its HStack implementation calls Stack with a row direction and defaults to centered cross-axis alignment. The named layouts can share implementation while letting the direction stand out in a template. [Box](https://chakra-ui.com/docs/components/box) · [Stack](https://chakra-ui.com/docs/components/stack) · [HStack source](https://github.com/chakra-ui/chakra-ui/blob/main/packages/react/src/components/stack/h-stack.tsx)
