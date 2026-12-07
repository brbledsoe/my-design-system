<script setup lang="ts">
import { ref } from 'vue'
import { Button, Col, Page, Row } from '@my-design-system/vue'
import ProfileField from './ProfileField.vue'

const saved = ref(false)
</script>

<template>
  <Page>
    <h2>Contact details</h2>
    <form @submit.prevent="saved = true" @input="saved = false">
      <Row>
        <Col><ProfileField label="First name" /></Col>
        <Col><ProfileField label="Last name" /></Col>
        <ProfileField col label="Email" type="email" />
        <Button type="submit">Save</Button>
      </Row>
    </form>
    <p role="status">{{ saved ? 'Contact saved.' : '' }}</p>
  </Page>
</template>
