<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { Page } from '@my-design-system/vue'
import { examples, exampleSource } from './examples'
import cardSection from './CardSection.vue?raw'
import cardDefaults from './cardDefaults.ts?raw'
import fieldSource from './ProfileField.vue?raw'

const selected = ref(location.hash.slice(1))
const active = computed(() => examples.find(example => example.id === selected.value) ?? examples[0])
const width = ref<number | 'Fit'>('Fit')
const widths = [200, 600, 768, 'Fit'] as const
const frame = useTemplateRef('frame')
const frameHeight = ref(320)
let observer: ResizeObserver | undefined

function fitHeight() {
  observer?.disconnect()
  const content = frame.value?.contentDocument?.body
  if (!content) return
  observer = new ResizeObserver(() => { frameHeight.value = Math.ceil(content.getBoundingClientRect().height) })
  observer.observe(content)
}
function readHash() { selected.value = location.hash.slice(1) }
onMounted(() => window.addEventListener('hashchange', readHash))
onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('hashchange', readHash)
})
</script>

<template>
  <Page class="gallery">
    <main>
      <a class="back" href="./">← Vue catalog</a>
      <h1>Layout foundations</h1>
      <nav class="examples" aria-label="Layout examples">
        <a v-for="example in examples" :key="example.id" :href="'#' + example.id"
          :aria-current="active.id === example.id ? 'page' : undefined">{{ example.label }}</a>
      </nav>
      <section :aria-label="active.title">
        <header class="intro">
          <h2>{{ active.title }}</h2>
          <p>{{ active.description }}</p>
        </header>
        <div class="workbench">
          <div class="toolbar">
            <div role="group" aria-label="Preview viewport width">
              <button v-for="size in widths" :key="size" type="button"
                :aria-pressed="size === width" @click="width = size">
                {{ typeof size === 'number' ? size + 'px' : size }}
              </button>
            </div>
            <a :href="'?preview=' + active.id">Open example ↗</a>
          </div>
          <div class="stage">
            <iframe ref="frame" :src="'?preview=' + active.id" :title="active.title"
              :style="{ width: width === 'Fit' ? '100%' : width + 'px', height: frameHeight + 'px' }"
              @load="fitHeight"></iframe>
          </div>
        </div>
        <details open>
          <summary>{{ active.file }}Example.vue</summary>
          <pre><code>{{ exampleSource(active.file) }}</code></pre>
        </details>
        <template v-if="active.id === 'surface'">
          <details><summary>CardSection.vue</summary><pre><code>{{ cardSection.trim() }}</code></pre></details>
          <details><summary>cardDefaults.ts</summary><pre><code>{{ cardDefaults.trim() }}</code></pre></details>
        </template>
        <details v-if="['edit', 'wrap', 'sizing'].includes(active.id)">
          <summary>ProfileField.vue</summary><pre><code>{{ fieldSource.trim() }}</code></pre>
        </details>
        <p class="import-note">Import the package styles once in the app entry.</p>
        <pre><code>import '@my-design-system/vue/styles.css'</code></pre>
      </section>
    </main>
  </Page>
</template>
