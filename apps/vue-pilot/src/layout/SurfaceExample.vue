<script setup lang="ts">
import { ref } from 'vue'
import { Button, Page, UiBase } from '@my-design-system/vue'
import CardSection from './CardSection.vue'

const following = ref(false)
</script>

<template>
  <Page>
    <UiBase>
      <h2>Release notes</h2>
      <p>A plain UiBase stacks these two lines with an 8px gap.</p>
    </UiBase>
    <UiBase background="surface" border shape="panel" :gap="0">
      <CardSection title="Library updates">
        <p>Each section shares the card’s horizontal padding.</p>
      </CardSection>
      <CardSection title="Delivery" background="canvas" :padding-x="0">
        <p>This section sets its own horizontal padding to zero.</p>
      </CardSection>
      <CardSection title="Subscription">
        <div>
          <Button :aria-pressed="following" @click="following = !following">
            Follow updates
          </Button>
          <span role="status">{{ following ? ' Following' : '' }}</span>
        </div>
      </CardSection>
    </UiBase>
  </Page>
</template>
