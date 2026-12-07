<script setup lang="ts">
import { Page, UiBase } from '@my-design-system/vue'
</script>

<template>
  <Page width="full" :padding-x="0">
    <UiBase padding-x="medium">
      <h2>Studio floor plan</h2>
      <p>The plan extends to both edges of the page.</p>
    </UiBase>
    <div class="plan" aria-label="Rooms from west to east">
      <span>Workshop</span><span>Courtyard</span><span>Library</span>
    </div>
  </Page>
</template>

<style scoped>
.plan {
  display: grid;
  grid-template-columns: 3fr 2fr 2fr;
  min-height: 9rem;
  border-block: 3px solid #526851;
  background-color: #e7eade;
  background-image: linear-gradient(#52685120 1px, transparent 1px), linear-gradient(90deg, #52685120 1px, transparent 1px);
  background-size: 14px 14px;
}
.plan span { display: grid; place-items: center; font-size: .8rem; font-weight: 650; }
.plan span + span { border-inline-start: 3px solid #526851; }
.plan span:nth-child(2) { background: #8da58b55; }
</style>
