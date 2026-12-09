# Issue tracker: Local Markdown

- Feature spec: `.scratch/<feature-slug>/spec.md`.
- Implementation tickets: `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, one file per ticket, numbered from `01`.
- Triage metadata: `Category: bug` or `Category: enhancement`, and `Status:` using the state strings in [triage-labels.md](triage-labels.md).
- Append comments under `## Comments` in the issue file.

To publish, create the corresponding file and its parent directory if needed. To fetch, read the referenced file; resolve a bare issue number within the current feature. If the feature is ambiguous, ask for the path.

## Wayfinding

- Map: `.scratch/<effort>/map.md`. Child tickets: `.scratch/<effort>/issues/<NN>-<slug>.md`.
- Each child has a `Type:` (`research`, `prototype`, `grilling`, or `task`) and may list dependencies as `Blocked by: NN, NN`.
- Take the lowest-numbered open, unclaimed child whose dependencies are `resolved`. Save `Status: claimed` before starting.
- To resolve, append `## Answer`, set `Status: resolved`, and add the gist and a link to the map's Decisions-so-far.
