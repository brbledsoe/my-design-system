<script setup lang="ts">
import { ref } from 'vue'
import { Page, Row, UiBase } from '@my-design-system/vue'

const panelWidth = ref(720)
</script>

<template>
  <Page>
    <h2>Project overview</h2>
    <label>
      Panel width · {{ panelWidth }}px
      <input v-model.number="panelWidth" type="range" min="200" max="900" step="10" />
    </label>
    <Row :style="{ width: panelWidth + 'px', maxWidth: '100%' }">
      <UiBase col-md-8 col-roomy-6 background="canvas" padding="medium">
        <h3>Maintainers</h3><p>Design systems team</p>
      </UiBase>
      <UiBase col background="surface" border padding="medium">
        <h3>Activity</h3><p>Updated today</p>
      </UiBase>
    </Row>
  </Page>
</template>
