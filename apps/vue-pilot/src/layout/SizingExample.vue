<script setup lang="ts">
import { ref } from 'vue'
import { Button, Col, Page, Row, UiBase } from '@my-design-system/vue'
import ProfileField from './ProfileField.vue'

const actionLabel = ref('Find')
const result = ref('')
</script>

<template>
  <Page gap="large">
    <h2>Field and action widths</h2>
    <label>Action label <input v-model="actionLabel" /></label>
    <UiBase>
      <h3>Eight of twelve units</h3>
      <Row>
        <ProfileField col-md-8 label="Search projects" />
        <Button width-md-content @click="result = 'Project search complete.'">{{ actionLabel || 'Find' }}</Button>
      </Row>
    </UiBase>
    <UiBase>
      <h3>Remaining width</h3>
      <Row>
        <Col width="remaining"><ProfileField label="Search people" /></Col>
        <Button @click="result = 'People search complete.'">{{ actionLabel || 'Find' }}</Button>
      </Row>
    </UiBase>
    <p role="status">{{ result }}</p>
  </Page>
</template>
