<script setup lang="ts">
import { UiBase, type UiBaseProps } from '@my-design-system/vue'
import { cardDefaults } from './cardDefaults'

interface Props extends UiBaseProps {
  title: string
}
const { title, paddingX = cardDefaults.paddingX, paddingY = 'medium', ...base } = defineProps<Props>()
defineSlots<{ default?(): any }>()
</script>

<template>
  <UiBase v-bind="base" :padding-x="paddingX" :padding-y="paddingY">
    <h3>{{ title }}</h3>
    <slot />
  </UiBase>
</template>
