<script setup lang="ts">
import { foundationBindings, type UiBaseProps } from './foundation'

interface Props extends UiBaseProps {}
const props = defineProps<Props>()

defineSlots<{ default?(): any }>()
</script>

<template>
  <div class="mds-stack" v-bind="foundationBindings(props)"><slot /></div>
</template>
