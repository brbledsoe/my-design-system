<script setup lang="ts">
import UiBase from './UiBase.vue'
import type { UiBaseProps } from './foundation'
import type { ColumnShorthand } from './row-sizing'

interface Props extends UiBaseProps, /* @vue-ignore */ ColumnShorthand {
  /** Plain columns divide the remaining space on their own line equally. */
  width?: 'remaining' | 'content'
}
const { width = 'remaining', ...base } = defineProps<Props>()
defineSlots<{ default?(): any }>()
</script>

<template>
  <UiBase v-bind="base" class="mds-col" :class="{ 'mds-width-content': width === 'content' }">
    <slot />
  </UiBase>
</template>
