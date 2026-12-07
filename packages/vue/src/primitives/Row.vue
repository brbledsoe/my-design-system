<script setup lang="ts">
import { foundationBindings, type UiBaseProps } from './foundation'

interface Props extends UiBaseProps {
  wrap?: boolean
}
const props = withDefaults(defineProps<Props>(), { wrap: true })
defineSlots<{ default?(): any }>()
</script>

<template>
  <div class="mds-row" :class="{ 'mds-row--nowrap': !props.wrap }" :data-gap="props.gap"
    v-bind="foundationBindings(props)">
    <slot />
  </div>
</template>
