<script setup lang="ts">
import { foundationBindings, type UiBaseProps } from './primitives/foundation'
import type { RowItemProps } from './primitives/row-sizing'

interface Props extends /* @vue-ignore */ RowItemProps {
  paddingX?: UiBaseProps['paddingX']
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const {
  paddingX = 'medium',
  disabled,
  type = 'button',
} = defineProps<Props>()

defineSlots<{
  default?(): any
}>()
</script>

<template>
  <button
    class="mds-button"
    v-bind="foundationBindings({ paddingX, paddingY: 'small', background: 'action', shape: 'control', interactive: true })"
    :type
    :disabled
  >
    <slot />
  </button>
</template>
