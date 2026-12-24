# @algoux/standard-ranklist-renderer-component-svelte

## 0.8.1

### Patch Changes

- 541de6f: Use SRK and Utils 0.4.1 to support total-time tie breaks in score ranklists. Equal scores still tie by default.
- Updated dependencies [541de6f]
  - @algoux/standard-ranklist-renderer-component-core@0.8.1

## 0.8.0

### Minor Changes

- 6fb45b6: Support SRK 0.4.0 ICPC tie criteria, signed clock strings and tuple durations through nanoseconds. Fill missing status details from submission history using the configured penalty rules.

### Patch Changes

- Updated dependencies [6fb45b6]
  - @algoux/standard-ranklist-renderer-component-core@0.8.0

## 0.7.4

### Patch Changes

- 0f8a75b: Add controlled row windows across all framework adapters, retaining real participant identity text for native browser Find. Share SSR-safe fixed-column layout, optional uniform row heights, stable identity nodes and custom-user-cell fallback.
- Updated dependencies [0f8a75b]
  - @algoux/standard-ranklist-renderer-component-core@0.7.3
  - @algoux/standard-ranklist-renderer-component-styles@0.7.1

## 0.7.3

### Patch Changes

- 1be0bb2: Add optional ProgressBar timeMachine and live content slots. Demonstrate the timeMachine slot with a CCPC26 switch beside the centered label in all framework previews.

## 0.7.2

### Patch Changes

- d264031: Require standard-ranklist-utils 0.3.5 for linear-time ICPC series membership checks.
- Updated dependencies [d264031]
  - @algoux/standard-ranklist-renderer-component-core@0.7.2

## 0.7.1

### Patch Changes

- e0e20af: Accept a precomputed `ccpc26ProblemLayout` so display-only row filters preserve reveal decisions from the complete contest slice across all frameworks.
- Updated dependencies [e0e20af]
  - @algoux/standard-ranklist-renderer-component-core@0.7.1

## 0.7.0

### Minor Changes

- aed1f47: - Supported srk@0.3.14.
  - Supported `CCPC26` mode.
  - Updated `@algoux/standard-ranklist-utils` to `^0.3.4`.

### Patch Changes

- Updated dependencies [aed1f47]
  - @algoux/standard-ranklist-renderer-component-core@0.7.0
  - @algoux/standard-ranklist-renderer-component-styles@0.7.0

## 0.6.5

### Patch Changes

- d43c539: Improve score status rendering, partial score styling, and unstyled problem-header backgrounds across framework renderers.
- Updated dependencies [d43c539]
  - @algoux/standard-ranklist-renderer-component-core@0.6.4
  - @algoux/standard-ranklist-renderer-component-styles@0.6.2

## 0.6.4

### Patch Changes

- 94e5978: Add custom problem-header click payloads across framework packages.
- Updated dependencies [94e5978]
  - @algoux/standard-ranklist-renderer-component-core@0.6.3

## 0.6.3

### Patch Changes

- 198304e: Support explicit language resolution across renderers, rename problem statistics tried fields to attempted, reuse shared core helpers in Angular, and show team member roles in default user modals.
- Updated dependencies [198304e]
  - @algoux/standard-ranklist-renderer-component-core@0.6.2

## 0.6.2

### Patch Changes

- 95d472d: Remove `borderedRows` prop and rename `stripedRows` prop to `rowStriped`

## 0.6.1

### Patch Changes

- 5814fe8: Republish packages with built distribution artifacts.
- Updated dependencies [5814fe8]
  - @algoux/standard-ranklist-renderer-component-core@0.6.1
  - @algoux/standard-ranklist-renderer-component-styles@0.6.1

## 0.6.0

### Minor Changes

- fd3a873: Add some new Ranklist custom props

### Patch Changes

- Updated dependencies [fd3a873]
  - @algoux/standard-ranklist-renderer-component-core@0.6.0
  - @algoux/standard-ranklist-renderer-component-styles@0.6.0

## 0.5.1

### Patch Changes

- 3b3aba1: Declare the MIT license in each package manifest so npm displays the package license correctly.
- Updated dependencies [3b3aba1]
  - @algoux/standard-ranklist-renderer-component-core@0.5.1
  - @algoux/standard-ranklist-renderer-component-styles@0.5.1

## 0.5.0

### Minor Changes

- b287e8f: Add framework-specific components for Angular, React, Solid, Svelte, and Vue.

### Patch Changes

- Updated dependencies [b287e8f]
  - @algoux/standard-ranklist-renderer-component-core@0.5.0
  - @algoux/standard-ranklist-renderer-component-styles@0.5.0
