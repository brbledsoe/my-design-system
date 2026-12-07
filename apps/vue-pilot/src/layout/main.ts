import { createApp } from 'vue'
import '@my-design-system/vue/styles.css'
import './pilot.css'
import Gallery from './LayoutGallery.vue'
import { examples } from './examples'

const previewId = new URLSearchParams(location.search).get('preview')
const example = examples.find(example => example.id === previewId)
if (example) {
  document.body.classList.add('preview')
  document.title = example.title + ' | Layout foundations'
}
createApp(example?.component ?? Gallery).mount('#app')
