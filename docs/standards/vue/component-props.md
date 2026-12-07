# Component props

**Status** — Approved

**Scope** — Making explicitly declared component inputs discoverable.

## Standard

Declare a local interface named `Props` near the top of the SFC. In shared TypeScript files, name reusable types for the design concepts they describe, such as `Padding` and `Background`. The owning `.vue` file composes those concepts into its own `Props`, chooses which inputs to expose, and declares their defaults directly below.

```ts
interface Props {
  field: string
  /** Decimal places shown in the UI. The stored value retains its precision. */
  precision?: number
  disabled?: boolean
}
const { field, precision = 2, disabled } = defineProps<Props>()
```

Group larger contracts by intent, such as data, presentation, interaction and feedback. A local `Props` can extend a small shared group when every member applies. An imported whole-component interface or a chain of `Pick`, `Partial` and intersections can force several jumps just to list the inputs. Generated components, runtime validators and interoperability requirements can justify another declaration form.

Explicit props cover only one part of the API. Models have their own declarations. HTML attributes and listeners may fall through or be forwarded to an element. Document their destination when wrapper behavior matters.

A component author chooses the element that supplies the component's semantics. Exclude element-selection props such as `as` and `as-child` from new public Vue APIs. For example, Button can apply the shared styling rules to its native button. The existing pilot [Box](../../../packages/vue/src/primitives/Box.vue) exposes a limited `as` prop.

See [API design](../shared/component-api-design.md), [defaults](component-defaults.md), [types](component-types.md) and [attribute forwarding](component-options-and-exposure.md).
