---
name: LearnPath DSA
description: The native dark LearnPath dashboard and video-first course player.
colors:
  page: '#141715'
  surface: '#1c211e'
  sidebar: '#191d1a'
  primary: '#98b58a'
  primary-hover: '#aec69f'
  primary-ink: '#162014'
  text: '#e4e7e2'
  muted: '#a3ada0'
  supporting: '#a1ad98'
  border: '#303730'
  interactive-hover: '#2b342a'
  hover-text: '#e1eadb'
  secondary-text: '#dce2d7'
  quiet-text: '#a7b19f'
  navigation-text: '#a9b1a3'
  navigation-active: '#2c3828'
  navigation-current-text: '#c7ddba'
  link: '#b2cc9e'
  field: '#151b16'
  field-border: '#414c38'
  field-text: '#e0e9d8'
  search: '#171c18'
  search-border: '#3b4536'
  placeholder: '#85927b'
  focus: '#60886b'
  search-focus: '#81967b'
  count: '#2b3426'
  count-border: '#3b4535'
  count-text: '#bbcdb0'
  tab-current: '#c5ddb3'
  tab-line: '#98b780'
  lesson-current: '#2c3926'
  lesson-current-line: '#a1bc87'
  lesson-hover: '#263021'
  section: '#232b21'
  video: '#111612'
  play: '#c9d9bc'
  play-ink: '#25361c'
  play-hover: '#e1edd7'
  progress-track: '#333c32'
  progress-fill: '#99b687'
  completed: '#2c3a27'
  completed-text: '#b3ce9f'
  art: '#29372b'
  art-ink: '#a0b789'
  error: '#3b2a23'
  error-text: '#e6b29e'
  error-border: '#65483c'
typography:
  headline:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.035em
  lesson-title:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.035em
  course-title:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.035em
  body:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  description:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.85
  control:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 12px
    fontWeight: 550
    lineHeight: 1.4
  label:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif'
    fontSize: 10px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.13em
rounded:
  control: 6px
  count: 3px
  video-card: 9px
  progress: 8px
  panel: 10px
  focus-note: 5px
  pill: 50%
spacing:
  step-4: 4px
  step-8: 8px
  step-12: 12px
  step-16: 16px
  step-20: 20px
  step-24: 24px
  step-28: 28px
  step-38: 38px
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.primary-ink}'
    rounded: '{rounded.control}'
    padding: 10px 15px
    typography: '{typography.control}'
  button-primary-hover:
    backgroundColor: '{colors.primary-hover}'
  button-secondary:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.secondary-text}'
    rounded: '{rounded.control}'
    padding: 10px 15px
    typography: '{typography.control}'
  button-secondary-hover:
    backgroundColor: '{colors.interactive-hover}'
    textColor: '{colors.hover-text}'
  button-ghost:
    backgroundColor: transparent
    textColor: '{colors.quiet-text}'
    rounded: '{rounded.control}'
    padding: 10px 15px
    typography: '{typography.control}'
  button-ghost-hover:
    backgroundColor: '{colors.interactive-hover}'
    textColor: '{colors.hover-text}'
  button-completed:
    backgroundColor: '{colors.completed}'
    textColor: '{colors.completed-text}'
    rounded: '{rounded.control}'
    padding: 10px 15px
    typography: '{typography.control}'
  search:
    backgroundColor: '{colors.search}'
    textColor: '{colors.text}'
    rounded: '{rounded.control}'
    padding: 8px 11px
  navigation:
    textColor: '{colors.navigation-text}'
    rounded: '{rounded.control}'
    padding: 12px 13px
  navigation-current:
    backgroundColor: '{colors.navigation-active}'
    textColor: '{colors.navigation-current-text}'
  count:
    backgroundColor: '{colors.count}'
    textColor: '{colors.count-text}'
    rounded: '{rounded.focus-note}'
    height: 22px
  course-card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    rounded: '{rounded.video-card}'
  lesson-tabs:
    textColor: '{colors.supporting}'
    padding: 0 1px 12px
  video-poster:
    backgroundColor: '{colors.video}'
    rounded: '{rounded.video-card}'
  focus-note:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.muted}'
    rounded: '{rounded.focus-note}'
    padding: 14px 16px
---

# Design System: LearnPath DSA

## Overview

**Creative North Star: "The Native Learning Workspace"**

LearnPath DSA uses the existing LearnPath dark workspace: a course dashboard leads into a video-first player, with the curriculum beside the video and lesson resources below. Charcoal surfaces, pale sage actions and compact DM Sans typography keep the experience familiar and focused on watching, reading the original source and attempting assigned exercises.

The DSA edition uses the shared application components rather than a separate lesson-page identity. Creator video thumbnails and the existing course artwork provide imagery; source links, short focus notes and ordinary completion controls support the lesson. Progress is local and self-reported. The visual language does not imply verified external submissions.

**Key Characteristics:**
- Charcoal surfaces with restrained sage selection, links and actions.
- DM Sans typography with compact controls and readable lesson descriptions.
- Video first, persistent desktop curriculum, stacked mobile player.
- Original dashboard cards, source-linked resources and ordinary completion controls.

Evidence: current `PRODUCT.md` and `README.md` establish the DSA-only native-player direction. Values come from `src/index.css`, including its final default-dark overrides; implemented usage comes from `src/App.tsx`, `src/components/UdemyCoursePlayer.tsx`, `src/components/VideoPlayerFacade.tsx` and their shared dashboard/resource components. The font is imported by CSS; availability of the remote font was not tested in this documentation pass. This is a source capture, not browser or physical-device acceptance.

## Colors

Charcoal and green-tinted dark neutrals support a pale sage accent. Frontmatter holds the effective values after the default-dark cascade, not the earlier light base declarations. Sidecar tonal ramps are synthesized preview metadata, not an application palette replacement.

### Primary

- **Sage Action** (`primary`, `primary-hover`): filled actions and their hover state, paired with dark action ink.
- **Sage Link** (`link`): resource links, course calls to action and progress numerals.
- **Current State** (`navigation-active`, `navigation-current-text`, `lesson-current`, `lesson-current-line`, `tab-current`, `tab-line`): related green treatments for the actual navigation, curriculum and tab components.
- **Completion Sage** (`completed`, `completed-text`, `progress-fill`): ordinary recorded completion and progress bars.

### Neutral

- **Deep Workspace** (`page`) and **Sidebar Charcoal** (`sidebar`): page and application navigation.
- **Raised Charcoal** (`surface`): cards, player header, curriculum and modal surfaces.
- **Section Charcoal** (`section`) and **Video Black** (`video`): curriculum toggles, transcript and player frame.
- **Soft Ink** (`text`), **Muted Sage Gray** (`muted`) and **Supporting Sage Gray** (`supporting`): primary text, token-based supporting text and the explicit supporting-text overrides respectively.
- **Structural Stroke** (`border`): dividers and containers; fields and search use their separately captured strokes.

Search and editable fields retain their own dark surfaces, placeholder treatment and focus colors. Warm error tokens support actionable errors. The DSA card uses the green artwork treatment; the shared artwork component also retains clay and sand variants, which do not define a new DSA palette.

**The Native Player Rule.** Extend the shared LearnPath player and dashboard instead of adding a second visual identity for DSA.

## Typography

**Font:** DM Sans, then system-ui, -apple-system and sans-serif. The CSS imports weights 400, 450, 500, 550, 600, 650 and 700. Do not replace this with the previous standalone system-only stack. There is no separate display or monospace font in the shared course interface.

### Hierarchy

- **Headline:** dashboard h1 uses the frontmatter role; it becomes 29px at 850px and 28px at 640px.
- **Lesson title:** 22px with line height 1.4, becoming 20px at 1100px and 21px at 640px. The player header course title is a separate compact 17px, then 15px at 850px.
- **Course title:** cards use 19px after the readability override, becoming 21px at 640px. Generic h2 remains 21px/1.3; generic h3 is 16px.
- **Body / Description:** body is 14px/1.5, becoming 13px at 640px. Lesson descriptions are 14px/1.85 after the readability override. Resource descriptions are 12px and resource links are 13px.
- **Control / Label:** buttons use 12px, weight 550 and line height 1.4. Fields use 12px, while curriculum lesson titles are 12px/1.65 and their metadata is 10px.
- **Eyebrow:** uppercase contextual labels use the captured tracking, with local 8px player-header and 9px lesson-heading variants. These are part of the incumbent UI; preserve their specific contexts rather than inventing additional labels.

**The Video First Rule.** Keep the lesson video before the supporting focus note, lesson controls and resource tabs.

## Layout

Dashboard uses a two-column shell with a 218px sticky full-height sidebar. Main pages are centered, capped at 1400px and padded 36px 38px 24px; the topbar is 65px tall. Dashboard top content pairs the continue card and study activity; course cards use three columns and 20px gaps. The DSA edition supplies one catalog course without changing those shared layouts.

The player removes the application sidebar and uses its own header. Its centered layout caps at 1560px, with 28px padding/gap and a flexible lesson column plus 340px curriculum. The curriculum is sticky at 20px, scrolls internally and has maximum height calc(100vh - 40px). The video is 16:9 with a 200px minimum height. Tabs below it scroll horizontally when needed.

At 1100px, dashboard sidebar becomes 190px and player curriculum becomes 290px with 20px padding/gap. At 850px, sidebar becomes 170px, course cards use two columns, dashboard top content stacks and player curriculum becomes 270px with 17px padding/gap. At 640px, dashboard navigation becomes a horizontal row above content, secondary sidebar regions hide, and course cards use one column. The player stacks its lesson column before the curriculum, uses 16px padding and 22px gap; curriculum becomes relative with a 600px maximum height. Its header uses a compact grid. At 360px navigation text/padding tightens further. Minimum body width is 320px.

The 1600px enhancement and compact-height sidebar adjustment are recorded in sidecar breakpoint metadata. Spacing primitives are recurring source values, not an exclusive scale; keep component-specific values where the shared CSS establishes them.

## Elevation & Depth

Dark surfaces, outlines and spacing establish most structure. Cards gain a small shadow and a brighter border on hover. The play affordance has a restrained local shadow; menus and dialogs have stronger shadows because they overlay content. Do not restore the previous white workspace's no-shadow rule.

### Shadow Vocabulary

- **Card hover:** `0 4px 16px #00000015`.
- **Play affordance:** `0 5px 25px #0002`.
- **Menu overlay:** `0 8px 24px #0005`.
- **Modal overlay:** `0 25px 70px #0006`.

**The Quiet Depth Rule.** Use tonal surfaces and borders for structure; reserve the existing stronger shadows for menus and modal overlays.

## Shapes

Controls use 6px corners; course cards, video frames and curriculum containers use 9px. Count badges have contextual 3px tab-count or 5px section-count corners; navigation counts use 4px. Panels use 10px corners, progress bars 8px, and the DSA focus note 5px with a 3px primary left stroke. Circular play and check icons retain their existing silhouettes. Course artwork clips into the card cover's top corners. The system uses ordinary thin borders, not oversized pills or decorative geometry around lesson text.

## Components

### Buttons

Primary, secondary and ghost actions share the frontmatter padding and 6px shape. Primary is sage with dark ink and a lighter sage hover; secondary is a dark surface with border; ghost is transparent with quiet sage text. Secondary and ghost hover use the shared dark hover fill and bright text. Completed actions use the captured completion colors. The continue-card light action uses its incumbent pale-sage fill (#b6cba7), dark ink (#1e2d18) and lighter hover (#cee0c1).

Buttons transition background/color over 0.15s. Disabled controls use opacity 0.5 and a not-allowed cursor. General focus-visible is a 2px outline with 4px offset. Do not invent a universal minimum button height: source derives size from type, padding and context.

### Inputs / Fields

Fields are dark, bordered and rounded with padding 10px 12px. Labels form vertical groups with 7px gaps; textareas resize vertically and have a 75px minimum height. Search uses a separately styled flex container with 8px 11px padding, icon, border and a transparent input. Search focus-within uses a 2px outline with 2px offset; its input suppresses the inner outline. Native checkboxes retain the source sage accent.

### Navigation

Dashboard navigation uses compact 13px links with 11px icon gaps and current-page fill/weight. Mobile places those links in a horizontal row and hides icons at 640px. The player curriculum uses collapsible section controls, a current-lesson green fill and 3px left stroke, separate completion controls, and readable title/duration metadata. Selection and completion remain separate operations.

### Tabs and count badges

Resource tabs have a bottom divider, text labels and a 2px underline on the active trigger. The player uses Overview, Reading material, Transcript, Practice and Playlists as implemented. Count badges provide compact contextual totals. Radix supplies tab keyboard and ARIA behavior in `src/components/ui/tabs.tsx`; sidecar snippets illustrate appearance without reproducing the framework runtime.

### Cards and progress

Course cards combine the existing SVG artwork, status, course title, metadata, slim progress and a text action. Their bodies use 15px 17px 0 padding by default. Hover changes border/shadow; artwork scales 1.04 on cover hover over 0.25s. Ordinary progress is 5px high, with 4px variants in cards and curriculum. Its neutral track and sage fill are explicitly styled for WebKit and Firefox.

### Video and source resources

The poster uses the creator thumbnail contained in a dark 16:9 frame, a subtle shade, a centered circular play affordance and caption. Activating it replaces the poster with the YouTube player. Loading/error status and Retry video/Open on YouTube actions remain available. Suggested focus appears below the player in the original surface language; its checkbox chooses suggested segments or the full video. Reading rows use icons, original source links and publisher metadata. Practice uses ordinary completion checks; no generated lesson article or shared-progress comparison is introduced.

Motion is limited to state feedback: button colors, card border/shadow, artwork/play hover, progress fill, curriculum chevron and loading indicators. Reduced motion disables animations, transitions and animated scrolling globally.

## Do's and Don'ts

### Do:
- **Do** reuse the shared dark LearnPath tokens and components.
- **Do** keep the creator video first and preserve original resource links below it.
- **Do** preserve curriculum selection, source-linked readings and labelled self-reported completion.
- **Do** retain visible keyboard focus, scrollable resource tabs and reduced-motion behavior.
- **Do** use the existing dashboard artwork and creator thumbnails where those components already place them.

### Don't:
- **Don't** reintroduce a light DSA shell or separate generated teaching pages.
- **Don't** add friend, cohort or snapshot-comparison interfaces.
- **Don't** invent a new font, decorative gradients or a marketing hero for the course.
- **Don't** present checkmarks as verified LeetCode or GFG submissions.
- **Don't** add AI course construction or unsupported player controls to the visual specification.
