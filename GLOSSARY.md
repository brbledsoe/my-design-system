# My Design System

Reusable design choices and controls for personal projects across web and native apps.

## Language

**auto magic**

The component library’s practice of making detailed design and interaction choices from the developer’s intent, the content, and the space available. For example, tags can tighten their spacing when a card narrows and return to their usual spacing when it widens.

**UiBase**

The shared styling and layout foundation for a component, a component part, or a region used directly on a page. A plain UiBase stacks its children vertically with a gap, and component families can give its spacing and visual states their own defaults.

**Page**

The layout that gives a screen’s heading and content common left and right edges. By default, it supplies a gutter (the usual inset on each side) and centers the content up to a shared maximum width. Routed tab panels within a screen share its **Page**.

**Card.Body**

The region of a card whose contents scroll together when they exceed the available height. Card groups its ordinary content into this body by default, and an explicit body identifies exactly which children belong to it.

**Card.Section**

A repeatable grouping of related content in a card. A section can sit directly under the card or inside its body.

**Row**

A horizontal arrangement of children that wraps onto another line when their requested sizes exceed the available space.

**Col**

A child's allocation within a **Row**. Plain Cols on the same line divide that line's remaining space evenly after gaps and other children are accounted for. A numbered Col takes a share of the row's twelve units.

**Catalog entry**

A named item in the system's index. A finished entry points to the reference that shows how to use it and identifies the behavior future implementations should preserve.

**Pattern**

A reusable solution to a user task that combines design-system pieces. Notification preferences is the first pattern.
