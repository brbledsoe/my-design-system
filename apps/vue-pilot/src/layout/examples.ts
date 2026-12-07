import Surface from './SurfaceExample.vue'
import Edit from './EditExample.vue'
import Board from './BoardExample.vue'
import Edge from './EdgeExample.vue'
import Wrap from './WrapExample.vue'
import Sizing from './SizingExample.vue'
import Panel from './PanelExample.vue'

const sources = import.meta.glob<string>('./*Example.vue', { query: '?raw', import: 'default', eager: true })

export const examples = [
  { id: 'surface', label: 'UiBase', title: 'Shared surfaces', component: Surface, file: 'Surface',
    description: 'Compare a plain stack with a card section that sets its own inset. Hover, focus and press Follow updates to try the shared action styles.' },
  { id: 'edit', label: 'Capped page', title: 'Profile editor', component: Edit, file: 'Edit',
    description: 'The centered Page caps at 72rem. The two field columns stack below 768px and split evenly from that width. Try saving an edited name.' },
  { id: 'board', label: 'Full-width page', title: 'Release board', component: Board, file: 'Board',
    description: 'The board uses the full viewport. Its heading and first lane share the usual Page gutter, even on a wide monitor.' },
  { id: 'edge', label: 'Zero gutters', title: 'Edge-to-edge plan', component: Edge, file: 'Edge',
    description: 'Setting horizontal padding to zero lets the floor plan meet both edges. The heading supplies its own inset.' },
  { id: 'wrap', label: 'Field wrapping', title: 'Intrinsic field widths', component: Wrap, file: 'Wrap',
    description: 'Each field asks for 240px when sharing a line. At 600px, Email shares the second line with Save. At 200px it fits on its own line.' },
  { id: 'sizing', label: 'Row shares', title: 'Fixed share or remaining space', component: Sizing, file: 'Sizing',
    description: 'At 768px, lengthen the action label. The first field reserves eight units and can push its action to the next line. The second field shares the remaining space.' },
  { id: 'panel', label: 'Container widths', title: 'A panel inside a page', component: Panel, file: 'Panel',
    description: 'At a 768px viewport, the first column uses eight units. Widen the panel to 640px and its roomy rule takes precedence, giving each summary half the row.' },
]

export function exampleSource(file: string) {
  return sources[`./${file}Example.vue`].trim()
}
