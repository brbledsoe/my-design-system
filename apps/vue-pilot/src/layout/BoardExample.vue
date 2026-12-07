<script setup lang="ts">
import { Page, Row, UiBase } from '@my-design-system/vue'

const lanes = [
  { title: 'Queued', tasks: ['Update icons', 'Review field labels'] },
  { title: 'In progress', tasks: ['Build settings form'] },
  { title: 'Complete', tasks: ['Publish color tokens'] },
]
</script>

<template>
  <Page width="full" gap="large">
    <header><h2>Release board</h2><p>Component library</p></header>
    <Row class="board">
      <UiBase v-for="lane in lanes" :key="lane.title" col-phone-12 col-tablet-4
        background="canvas" padding="medium" shape="control">
        <h3>{{ lane.title }}</h3>
        <UiBase v-for="task in lane.tasks" :key="task" background="surface" padding="small" border>
          {{ task }}
        </UiBase>
      </UiBase>
    </Row>
  </Page>
</template>

<style scoped>
.board { align-items: stretch; }
</style>
