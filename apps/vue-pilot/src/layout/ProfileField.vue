<script setup lang="ts">
import type { RowItemProps } from '@my-design-system/vue'

interface Props extends /* @vue-ignore */ RowItemProps {
  label: string
  type?: 'text' | 'email'
}
const { label, type = 'text' } = defineProps<Props>()
const value = defineModel<string>()
</script>

<template>
  <label class="profile-field">
    <span>{{ label }}</span>
    <input v-model="value" :type />
  </label>
</template>

<style scoped>
.profile-field { display: flex; flex-direction: column; gap: 4px; font-size: .875rem; }
input {
  /* The preferred field width participates in the enclosing Col's intrinsic minimum. */
  box-sizing: border-box;
  inline-size: 15rem;
  min-inline-size: 100%;
  max-inline-size: 100%;
  padding: .65rem .75rem;
  border: 1px solid var(--mds-color-border);
  border-radius: 6px;
  color: var(--mds-color-text);
  background: var(--mds-color-surface);
  font: inherit;
}
</style>
