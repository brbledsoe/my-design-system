# Build Vue Button on Box’s shared styling rules

Button will use Box as its foundation for basic styling. The design system defines the spacing presets, Box applies them, and Button adds choices specific to a button, such as whether it submits a form.

Button’s author chooses which Box settings to use internally and which to expose to callers. When Button exposes a setting such as padding, it passes the caller’s choice to Box so the same rule applies in both places.

Sharing the preset values alone would still leave each component responsible for applying them. Putting that responsibility in Box lets a change to how a preset works reach the components that use it in one edit.
