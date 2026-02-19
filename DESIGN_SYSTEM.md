# KodNest Premium Build System

## Design Philosophy

**Calm, Intentional, Coherent, Confident**

This design system embodies a serious B2C product company aesthetic. It is:
- ✅ Calm and professional
- ✅ Intentional in every decision
- ✅ Coherent across all components
- ✅ Confident without being flashy

It is NOT:
- ❌ Flashy or attention-seeking
- ❌ Loud or playful
- ❌ Hackathon-style or experimental
- ❌ Using gradients, glassmorphism, neon colors, or animation noise

## Color System

Maximum 4 colors across the entire system:

- **Background**: `#F7F6F3` (off-white)
- **Primary Text**: `#111111` (near black)
- **Accent**: `#8B0000` (deep red)
- **Success**: `#4A6741` (muted green)
- **Warning**: `#B8860B` (muted amber)

## Typography

### Headings
- **Font**: Serif font family
- **Size**: Large, confident
- **Spacing**: Generous spacing between elements
- **Weight**: Bold for emphasis

### Body Text
- **Font**: Clean sans-serif font family
- **Size**: 16–18px base
- **Line Height**: 1.6–1.8
- **Max Width**: 720px for text blocks
- **No decorative fonts or random sizes**

## Spacing System

Consistent scale based on 8px:
- `8px` (0.5rem)
- `16px` (1rem)
- `24px` (1.5rem)
- `40px` (2.5rem)
- `64px` (4rem)

**Never use random spacing** like 13px, 27px, etc. Whitespace is an intentional part of the design.

## Global Layout Structure

Every page follows this structure:

```
[Top Bar]
  ↓
[Context Header]
  ↓
[Primary Workspace + Secondary Panel]
  ↓
[Proof Footer]
```

### Top Bar
- **Left**: Project name
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose
- No hype language

### Primary Workspace (70% width)
- Main product interaction area
- Clean cards
- Predictable components
- No crowding

### Secondary Panel (30% width)
- Step explanation (short)
- Copyable prompt box
- Action buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- Calm styling

### Proof Footer (persistent bottom section)
Checklist style:
- □ UI Built
- □ Logic Working
- □ Test Passed
- □ Deployed

Each checkbox requires user proof input.

## Component Rules

### Buttons
- **Primary**: Solid deep red (`#8B0000`)
- **Secondary**: Outlined style
- **Hover**: Consistent effect across all buttons
- **Border Radius**: Same value everywhere

### Inputs
- Clean borders
- No heavy shadows
- Clear focus state

### Cards
- Subtle border
- No drop shadows
- Balanced padding

## Interaction Rules

- **Transitions**: 150–200ms
- **Easing**: ease-in-out
- **No bounce effects**
- **No parallax**

## Error & Empty States

### Errors
- Explain what went wrong
- Provide how to fix it
- Never blame the user

### Empty States
- Provide next action
- Never feel dead or abandoned

## Consistency Principle

**Everything must feel like one mind designed it. No visual drift.**
