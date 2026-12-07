<script setup lang="ts">
import { ref } from 'vue'
import { Button, Col, Page, Row, UiBase } from '@my-design-system/vue'
import ProfileField from './ProfileField.vue'

const first = ref('Mara')
const last = ref('Ellis')
const saved = ref('')
</script>

<template>
  <Page gap="large">
    <header>
      <h2>Edit profile</h2>
      <p>Personal details</p>
    </header>
    <form @submit.prevent="saved = [first, last].join(' ')" @input="saved = ''">
      <UiBase background="surface" padding="medium" border shape="control" gap="medium">
        <Row>
          <Col xs-12 md-6><ProfileField v-model="first" label="First name" /></Col>
          <Col phone-12 tablet-6><ProfileField v-model="last" label="Last name" /></Col>
        </Row>
        <Row>
          <Button type="submit">Save profile</Button>
          <span role="status">{{ saved && 'Saved ' + saved }}</span>
        </Row>
      </UiBase>
    </form>
  </Page>
</template>
