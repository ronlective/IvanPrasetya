# DESIGN.md: Ivan Prasetya Portfolio (Informatics Student & Software Engineer)

## Design Read
Reading this as: `Informatics Student & Software Engineering Portfolio` for `technical recruiters, academic collaborators, and engineering leads`, in an `Editorial Swiss Blue & White Architectural` style, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.

## Dials
- **ENERGY: 3 (Bold Editorial)**: Inspired by the user's reference layout. The hero uses oversized split display typography (`IVAN` in hollow architectural stroke, `PRASETYA` in solid royal blue) anchored by an overlapping interactive portrait and crisp indexed navigation.
- **RHYTHM: 3 (Varied Asymmetric Compositions)**: Every section uses a distinct structural layout tailored to its content:
  1. **Hero**: Full-bleed split display typography with central overlapping interactive portrait, bottom-left role manifesto, and bottom-right stacked social pills.
  2. **Selected Engineering Works (`#work`)**: 2-pane asymmetric split (5:7) with a sticky architectural system blueprint inspector on the left and a filterable, numbered case-study ledger on the right.
  3. **Interactive Informatics Lab (`#lab`)**: Full-width interactive algorithm and database execution workbench (Dijkstra Pathfinding Visualizer, QuickSort/MergeSort Complexity Analyzer, and Live Supabase SQL Query Inspector).
  4. **Academic & Experience Ledger (`#experience`)**: Asymmetric split pairing a domain-grouped Informatics Coursework & Stack Matrix with an expandable chronological academic and engineering table.
  5. **Guestbook & Direct Inquiry Studio (`#guestbook` & `#contact`)**: Dual-column interactive Supabase studio with real-time guestbook entries on the left and a structured project/internship inquiry form on the right.
- **MOTION: 2 (Purposeful Transitions & Interactive Feedback)**: Cursor-tracked blueprint spotlight reveal on the hero portrait, step-by-step algorithm execution frames in the Informatics Lab, and crisp active/focus state transitions. No endless loops or decorative floating animations.

## Color System (Strict Blue & White, Zero Glassmorphism)
- **Light Mode (Default: Paper White & Royal Blue)**
  - Primary Canvas: `#FFFFFF` (Paper White)
  - Secondary Architectural Surface: `#F3F7FC` (Ice Slate Blue)
  - Primary Ink: `#0A192F` (Deep Navy Ink, contrast 17.60:1 on `#FFFFFF`)
  - Secondary Technical Ink: `#334E68` (Slate Navy, contrast 8.64:1 on `#FFFFFF`, 8.03:1 on `#F3F7FC`)
  - Deliberate Accent: `#0048E5` (Royal Signal Blue, contrast 6.87:1 with `#FFFFFF` text)
  - Component Boundary / Hairline Border: `#627D98` for interactive controls (contrast 4.28:1 on `#FFFFFF`, 3.98:1 on `#F3F7FC`, passing WCAG 1.4.11 3:1 non-text contrast) and `#C5D5E8` for structural dividers.
  - Status Indicators: `#0E7A3E` (Active/Available Green, 5.42:1 on `#FFFFFF`) and `#B91C1C` (Error Red, 6.47:1 on `#FFFFFF`).
- **Dark Mode (Inverted Blueprint Navy & White)**
  - Primary Canvas: `#071120` (Deep Blueprint Navy)
  - Secondary Architectural Surface: `#0E1E38` (Elevated Navy Panel)
  - Primary Ink: `#FFFFFF` (Pure White, contrast 18.92:1 on `#071120`)
  - Secondary Technical Ink: `#B8CBE0` (Ice Blue Text, contrast 10.03:1 on `#0E1E38`)
  - Deliberate Accent: `#0048E5` with `#FFFFFF` text (6.87:1) and `#60A5FA` for high-contrast highlights on dark navy (8.42:1 on `#071120`).
  - Component Boundary: `#5C85D6` (contrast 4.58:1 on `#0E1E38`).

## One-Line Reasons for Major Decisions (R-31)
- **Why this color palette?** The user explicitly requested a blue and white palette with zero glassmorphism; pairing `#FFFFFF` and `#0A192F` with one deliberate `#0048E5` royal blue accent creates editorial clarity while meeting WCAG AAA/AA contrast.
- **Why zero glassmorphism?** The user explicitly dislikes glassmorphism, so every navbar, card, badge, and modal uses 100% solid opaque surfaces separated by crisp 1px-2px architectural borders.
- **Why this layout?** The hero follows the user's uploaded reference composition (indexed top nav, split stroke/solid display name, central portrait, bottom-left role + CTA, bottom-right social pills), while subsequent sections vary rhythm to showcase real computer science artifacts.
- **Why this typography?** `Plus Jakarta Sans` provides geometric editorial weight for the oversized display header and readable body text, while `JetBrains Mono` is reserved strictly for bracketed counts (`[04]`), algorithm metrics, and SQL/code inspection (`R-06`).
- **Why this border-radius hierarchy?** Pill radius (`9999px`) is used only on the hero status chip, primary jump CTAs, and hero social links to match the user's reference image, while engineering cards, inputs, code workbenches, and modals use structured `8px` and `12px` radii to distinguish containers from buttons (`R-11`).
- **Why selective elevation shadows?** Most containers sit flat on the grid with solid 1px borders; crisp offset structural shadows (`4px 4px 0px #0048E5` or `0 12px 24px rgba(10, 25, 47, 0.08)`) are reserved only for active modals and focused interactive cards to mark elevation (`R-12`).
- **Why directional arrows (`↗`) on select buttons?** The `↗` glyph appears only on primary jump/external navigation CTAs (`Let's Talk ↗`, `Let's collaborate ↗`, and external repository links) to signal leaving the current reading flow, matching the reference image (`R-08`).
- **Why the top-left status dot?** The solid green dot inside the availability badge indicates the real database-backed availability status (`is_available` boolean in Supabase) without glow or endless pulsing (`R-09`, `R-19`).
