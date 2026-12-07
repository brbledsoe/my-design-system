# Put the Vue foundation to work in the pilot
Label: wayfinder:map

## Destination

Brandon can open the Vue pilot, read the consuming templates and inspect a working UiBase, Page, Row and Col at different widths. Use those examples to judge which shared options earn a place in the public API.

## Notes

This effort includes building the first usable implementation. Start in the existing checkout on `codex/component-library-interview`. The [interview checkpoint](../../docs/research/vue-interview-handoff.md) records the contracts. Use the [Vue architecture](../../docs/architecture/vue.md), [catalog and verification instructions](../../README.md) and [API design standard](../../docs/standards/shared/component-api-design.md).

Demonstrate UiBase used directly and through a named component. Show its default stack and gap, shared and overridden padding, and relevant surface and interaction styles. Exercise an edit form at wide and narrow widths, a capped Page, a full-width board with gutters, an edge-to-edge region and a field row beside a content-sized action. Make the actual Vue markup easy to find beside the rendered examples.

Keep existing Box consumers working as UiBase is introduced. Prioritize the foundation and layout before optional tabs. Bring any unresolved public API choices back with a working example.

## Decisions so far

The [interview checkpoint](../../docs/research/vue-interview-handoff.md) supplies the starting decisions.

## Not yet specified

Which additional shared options will a second consuming component need after the pilot demonstrates the first set?

## Out of scope

Publishing, a React Native port, and changes to the ERIQ reference snapshot.
