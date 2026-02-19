# KodNest Premium Build System

A premium SaaS design system built with calm, intentional, and coherent design principles.

## Design Philosophy

**Calm, Intentional, Coherent, Confident**

This design system embodies a serious B2C product company aesthetic—professional, purposeful, and unified.

## Quick Start

1. Include the main stylesheet in your HTML:
```html
<link rel="stylesheet" href="styles/main.css">
```

2. Use the layout structure:
```html
<header class="top-bar">...</header>
<section class="context-header">...</section>
<main class="workspace">...</main>
<footer class="proof-footer">...</footer>
```

3. Apply component classes:
```html
<button class="btn btn--primary">Primary</button>
<div class="card">...</div>
<input class="input" type="text">
```

## File Structure

```
styles/
  ├── design-tokens.css  # CSS variables and design tokens
  ├── base.css           # Reset, typography, base elements
  ├── layout.css         # Global layout structure
  ├── components.css     # Reusable components
  └── main.css           # Main import file

DESIGN_SYSTEM.md         # Complete design system documentation
example.html             # Example implementation
README.md                # This file
```

## Key Features

- **Consistent Color System**: Maximum 4 colors across entire system
- **Typography Scale**: Serif headings, clean sans-serif body text
- **Spacing System**: Consistent 8px scale (8, 16, 24, 40, 64px)
- **Layout Structure**: Top Bar → Context Header → Workspace → Proof Footer
- **Component Library**: Buttons, inputs, cards, badges, and more
- **No Visual Drift**: Everything feels like one mind designed it

## View Example

Open `example.html` in your browser to see the design system in action.

## Documentation

See `DESIGN_SYSTEM.md` for complete design system specifications.
