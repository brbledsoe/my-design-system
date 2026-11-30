# Adapt Box columns to the available width

The author can describe a gallery’s two columns as three shares on the left and one on the right. The library chooses the CSS layout mechanism. When the container becomes too narrow to sustain the split, the columns stack. Opening a sidebar can trigger that change even while the browser window stays the same size.

A plain Box stacks its children vertically. It uses the ERIQ spacing token `--eq-space-8` for the gap between neighboring children (`0.5rem` at the default scale, or 8px at a 16px root font size). The gap adds no outer padding.

The API should let the parent describe its columns and the child express a sizing exception. A span counts columns, so spanning two columns in a three-to-one split occupies the whole row. A fractional width can describe how much of the assigned space the child fills, so two-thirds of a 600px column is 400px. Which layouts expose these options, the exact prop names, and how child requests behave when combined or stacked remain open.
