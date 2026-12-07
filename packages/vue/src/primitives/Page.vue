<script setup lang="ts">
import UiBase from './UiBase.vue'
import type { UiBaseProps } from './foundation'

interface Props extends UiBaseProps {
  /** Full removes the shared cap while keeping the page gutters. */
  width?: 'full'
}
const { width, ...base } = defineProps<Props>()
defineSlots<{ default?(): any }>()
</script>

<template>
  <UiBase v-bind="base" class="mds-page" :class="{ 'mds-page--full': width === 'full' }">
    <slot />
  </UiBase>
</template>

<style>
.mds-page {
  box-sizing: border-box;
  inline-size: 100%;
  max-inline-size: 72rem;
  margin-inline: auto;
  padding-inline: var(--mds-space-medium);
}
@media (min-width: 768px) {
  .mds-page { padding-inline: var(--mds-space-x-large); }
}
.mds-page--full { max-inline-size: none; }
</style>
