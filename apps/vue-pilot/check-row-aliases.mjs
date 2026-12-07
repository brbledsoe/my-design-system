import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse } from 'vue/compiler-sfc'

// Inspect component templates before Vue normalizes attributes. A conflict is an
// authoring error whichever spelling appears first, including on an unvisited screen.
function check(node, file) {
  if (node.type === 1) {
    const spans = new Map()
    for (const prop of node.props) {
      const name = prop.type === 6 ? prop.name : prop.name === 'bind' && prop.arg?.isStatic ? prop.arg.content : undefined
      if (!name || (!name.startsWith('col-') && node.tag !== 'Col')) continue
      const match = /^(?:col-)?(?:(xs|phone|md|tablet|narrow|roomy)-)?(1[0-2]|[1-9])$/.exec(name)
      if (!match) continue
      const tier = { phone: 'xs', tablet: 'md' }[match[1]] ?? match[1] ?? 'xs'
      const previous = spans.get(tier)
      if (previous && previous.span !== match[2]) {
        throw new Error(`${file}:${prop.loc.start.line}: conflicting widths ${previous.name} and ${name}`)
      }
      spans.set(tier, { span: match[2], name })
    }
  }
  for (const child of node.children ?? []) check(child, file)
}

for (const path of await readdir('src', { recursive: true })) {
  if (!path.endsWith('.vue')) continue
  const file = join('src', path)
  const { descriptor } = parse(await readFile(file, 'utf8'), { filename: file })
  if (descriptor.template?.ast) check(descriptor.template.ast, file)
}
