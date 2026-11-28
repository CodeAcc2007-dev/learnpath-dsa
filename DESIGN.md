---
name: LearnPath DSA
description: A focused course workspace for reading, practice and locally recorded progress.
colors:
  page: "#f5f7fa"
  surface: "#fff"
  navigation: "#edf1f5"
  text: "#202c3b"
  muted: "#526174"
  border: "#d8dfe7"
  primary: "#254f42"
  selected: "#e5eee8"
  primary-hover: "#183d31"
  focus: "#3a7965"
  field-border: "#b5c1ce"
  secondary-border: "#adbbc8"
  review: "#905221"
  error: "#983e36"
  notice: "#edf5ef"
  notice-border: "#b6c8bf"
  warning: "#fff1e7"
  warning-border: "#dbc4ae"
  warning-text: "#74411d"
typography:
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "clamp(27px, 3.1vw, 38px)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-1.1px"
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "22px"
    fontWeight: 650
    lineHeight: 1.35
    letterSpacing: "-0.45px"
  subheading:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "17px"
    fontWeight: 650
    lineHeight: 1.45
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  reading:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "13px"
    fontWeight: 550
    lineHeight: 1.6
  small:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  compact: "4px"
  control: "5px"
  callout: "6px"
spacing:
  step-4: "4px"
  step-8: "8px"
  step-12: "12px"
  step-16: "16px"
  step-24: "24px"
  step-32: "32px"
  step-48: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "7px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.navigation}"
  button-quiet:
    textColor: "{colors.muted}"
    padding: "5px 0"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "9px 11px"
  navigation:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
  navigation-current:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.primary}"
  prerequisite-chip:
    backgroundColor: "{colors.navigation}"
    textColor: "{colors.primary}"
    rounded: "{rounded.compact}"
    padding: "3px 8px"
  start-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.callout}"
    padding: "25px 28px"
  problem-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
  table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
---

# Design System: LearnPath DSA

## Overview

**Creative North Star: "The Course Workspace"**

LearnPath DSA extends the familiar course-navigation world into a standalone place to read, attempt and revisit C++ patterns. Cool white and slate surfaces, precise system typography and restrained green keep the curriculum legible. Operate mode supports navigation, filtering and progress entry; Read mode gives explanations more line height and a bounded measure.

The interface is functional and moderately dense. Borders, alignment and clear text labels carry hierarchy. Source links and attempt records belong beside the relevant lesson; decorative imagery and marketing compositions do not belong in this course workspace.

**Key Characteristics:**
- Cool, flat surfaces with quiet green selection and action cues.
- System sans-serif typography with a distinct reading measure.
- Persistent desktop navigation and an explicit mobile course menu.
- Standard controls, visible keyboard focus and text-labelled progress.

Evidence: `src/dsa/dsa.css` defines the values below; `src/dsa/DsaCourse.tsx` supplies their actual navigation, lesson, form and disclosure usage; `src/reset.css` supplies the minimum page width. `PRODUCT.md` defines the standalone course context. This is a source-based capture, not a claim of browser or physical-device verification.

## Colors

The palette pairs cool slate neutrals with one dark green accent; warm tones are reserved for review and validation feedback. Frontmatter owns exact color values. Sidecar tonal strips are synthesized preview metadata; use the listed palette primitives for implementation.

### Primary

- **Course Green** (`primary`): primary actions, inline links, independent-attempt status and studied-pattern dots.
- **Deep Course Green** (`primary-hover`): primary-action hover.
- **Pale Green Selection** (`selected`): current navigation and explanation blockquotes.
- **Focus Green** (`focus`): visible keyboard outline and upload focus-within.

### Neutral

- **Cool Page** (`page`): workspace background.
- **White Surface** (`surface`): toolbar, controls, problem disclosures and tables.
- **Navigation Slate** (`navigation`): sidebar, table headings, filters and quiet callouts.
- **Ink Slate** (`text`): headings and primary content.
- **Muted Slate** (`muted`): supporting descriptions, metadata and secondary navigation.
- **Divider Slate** (`border`): section rules, containers and table rows.
- **Field Stroke** (`field-border`) and **Secondary Stroke** (`secondary-border`): editable fields and outlined actions respectively.

Warm Review (`review`) marks helped/revisit outcomes. Error Red (`error`) labels invalid submission input. Notice Green (`notice`, `notice-border`) supports status feedback. Warning Peach (`warning`, `warning-border`, `warning-text`) supports storage alerts. These are semantic feedback colors, not additional brand accents.

**The Meaningful Green Rule.** Use green for navigation state, actions, links and recorded study state; keep surrounding surfaces neutral. Pair progress color with readable status text.

## Typography

**Body and heading font:** the platform system sans-serif stack in frontmatter. No webfont, separate display face or distinct monospace family is installed for this interface. Icons use Lucide; they do not replace textual field or progress labels.

**Character:** practical and readable, with moderately tight headings and relaxed explanation text. The hierarchy comes from size, weight, measure and spacing.

### Hierarchy

- **Headline:** page h1; the fluid frontmatter size is capped at 24ch. At widths up to 800px it becomes 30px with −0.7px tracking; up to 400px it becomes 27px.
- **Title:** section h2; the start-action card uses a smaller local title (19px, then 18px on mobile).
- **Subheading:** h3 for lesson subsections and resource groups.
- **Body:** navigation-adjacent interface text and standard content. Problem bodies and resource descriptions commonly use 14px.
- **Reading:** concept and explanatory passages; maximum width 74ch, line height 1.8. At widths up to 800px the reading size becomes 15px.
- **Label / Small:** form labels, metadata, source notes and progress summaries. Progress numerals use tabular figures where alignment matters.

**The Readable Measure Rule.** Keep lesson explanations bounded rather than stretching them to fill wide displays; operate controls can use the wider workspace.

## Layout

Desktop uses a fixed left sidebar (278px) with independently scrollable course groups. The workspace offsets by the same width. Its toolbar has a minimum height of 70px; the main area is centered, full width and capped at 1120px, with padding of 43px 48px 64px. Sections use top borders, 29px top padding and 32px top margin. The spacing primitives are frequently reused steps, not an exclusive grid: component-specific values such as 9px, 17px and 22px are present in source.

At widths up to 1150px the sidebar/offset becomes 246px, main padding becomes 34px 30px 48px, library filters become two columns and toolbar action text hides while accessible names remain. At widths up to 800px a sticky 60px header exposes the explicit menu button. The opened fixed navigation fills the viewport below it; the content offset disappears. Main padding becomes 30px 24px 45px; reading and forms stack, while wide tables retain horizontal scrolling. At widths up to 400px the main side padding becomes 18px. The reset preserves a 320px minimum body width.

At widths of 1600px and above, main top padding becomes 52px and toolbar side padding becomes 52px. Keep the layout driven by available reading and control space; the breakpoint values are captured in the sidecar.

## Elevation & Depth

The implemented course interface has no box shadows. White, slate and selected-green surfaces, thin borders and section rules establish depth. Mobile navigation uses fixed positioning and stacking order, not a floating shadow. Preserve the flat hierarchy when extending the workspace.

**The Flat Surface Rule.** Separate course regions with tone, spacing or a border; do not add decorative elevation to ordinary controls and lesson rows.

## Shapes

Most fields, buttons, problem disclosures and table wrappers use gently rounded control corners. Compact navigation links and prerequisite chips use the smaller radius; start-action and empty-state containers use the larger one. Exact radius primitives live in frontmatter. Borders are generally 1px; the start card and explanation blockquote carry a 3px green left rule. Study dots remain circular. Tables and problem bodies clip to their containing shape; source videos retain a 16:9 aspect ratio.

## Components

### Buttons

Primary actions use green with white text, weight 550, 14px text, a 9px icon gap, minimum height 44px and line height 1.4. Hover deepens the green. Secondary actions use a white surface, visible stroke, weight 550, 13px text, an 8px gap and minimum height 39px; hover uses navigation slate. Quiet toolbar actions use muted 13px text with a 7px gap and no filled container. Controls inherit the system font. Button disabled state changes the pointer cursor to default; source does not supply opacity or a separate disabled palette.

All focus-visible elements receive a 3px focus-green outline with 3px offset. Upload labels use the same treatment through focus-within. There is no animated hover transform or general transition token in the source.

### Chips

Prerequisite links use navigation slate, green link text, 12px type and compact corners. Their regular link hover adds an underline offset by 3px. They are navigation links rather than invented badges or achievement markers.

### Cards / Containers

The start-action container has a white surface, thin border and green left rule. It lays out copy beside a primary action on desktop and stacks at mobile width. The quieter lesson callout uses navigation slate with a thin border. Ordinary sections use dividers instead of becoming a grid of cards.

### Inputs / Fields

Inputs, selects and textareas use white, ink text, a field stroke and the common control radius. Padding is in frontmatter; textareas allow vertical resizing and have a 90px minimum height. Form labels are block elements with a 6px label-to-field gap. Native checkboxes are 17px square with the green accent. Search in the toolbar deliberately drops the field border and has narrower padding. Invalid submission URLs receive readable error text and `aria-invalid`; do not imply a red field border that source does not implement.

### Navigation

Main navigation rows pair 18px icons with 15px labels and an 11px gap. Current-page links use pale-green fill, green text and weight 650, with `aria-current="page"`. Main row padding is in frontmatter. Pattern links use 13px text, smaller corners and a study-state dot. Level groups are native disclosures. On mobile the menu is explicitly toggled, presents navigation below the header and closes when the route changes. Links retain their regular underline hover; there is no source-defined hover-fill animation.

### Problem disclosures

Native details/summary rows combine the problem identifier, title, approach context and text status. Summary height is at least 66px on desktop with 16px padding. Opening a row rotates its chevron 90 degrees and reveals the bordered form body. On mobile summary contents wrap and body padding becomes 17px. Progress and session completion remain separate labelled controls; visual state must not suggest verified LeetCode results.

### Tables and notices

Tables use white bodies, slate headings, thin row rules and a scrollable rounded wrapper. Cells use 12px 16px padding on desktop and 10px 12px on mobile. Notices use green-tinted feedback surfaces; storage alerts use peach and include a textual action. Meaning is carried by text and semantic status/alert roles.

## Do's and Don'ts

### Do:

- **Do** reuse the system font and frontmatter tokens for new course screens.
- **Do** preserve readable lesson measure, flat dividers and quiet supporting metadata.
- **Do** use a textual status alongside color and keep keyboard focus visible.
- **Do** retain explicit mobile navigation and horizontally scrollable wide tables.
- **Do** show source links and self-reported progress in their relevant lesson context.

### Don't:

- **Don't** introduce marketing imagery, gradients or celebratory achievement visuals into the course workspace.
- **Don't** turn every section into a metric card or add decorative shadows.
- **Don't** invent a display font or a universal control height absent from the implemented system.
- **Don't** make the green accent a substitute for readable labels or imply externally verified solves.
- **Don't** add decorative motion; preserve the reduced-motion override for transitions and scroll behavior.
