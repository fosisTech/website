---
title: "FOSIS design system"
source: "https://gaspar.framer.website/"
font-source: "https://fonts.google.com/specimen/Clarity+City?authuser=3&preview.script=Latn"
status: "Design standard, not an implementation audit"
colors:
  # FOSIS brand colors, as committed in src/app/globals.css (d572823).
  navy: "#1a4a7a"
  navy-mid: "#143a6b"
  mist: "#eef1f6"
  white: "#ffffff"
  ink: "#000000"
  # Dark ground and surface, from the previous FOSIS theme (docs/fosis-site/STRUCTURE.md).
  night: "#061526"
  night-surface: "#0a2240"
typography:
  # FOSIS overrides Gaspar's Inter. Mono is optional and limited to metadata.
  primary: '"Clarity City", system-ui, sans-serif'
  metadata: '"IBM Plex Mono", ui-monospace, monospace'
spacing:
  # Component-specific values observed in Gaspar's source.
  split-gap-desktop: "48px"
  grid-gap-compact: "24px"
  project-list-inset: "48px"
  project-list-top: "100px"
rounded:
  # Observed component radii, not a universal surface radius.
  feature-card: "24px"
  feature-media: "24px"
  project-arrow: "40px"
  project-label: "70px"
---

## Overview

Build an editorial site for Muslim students and Islamic societies. Gaspar's visual language comes from large, regular-weight type, deep surfaces, strong image crops and an open grid. Carry that contrast and scale into FOSIS, in FOSIS navy, black and white. Keep the first action clear: find an ISoc, explore support, browse events or read a resource.

Gaspar is the sole visual reference for layout, typography, shapes, components, cards and motion. This brief draws on the delivered HTML and CSS of Gaspar's [homepage](https://gaspar.framer.website/), [project index](https://gaspar.framer.website/projects) and [contact page](https://gaspar.framer.website/contact), plus a browser pass over the homepage at 1440px and 390px (8 December 2026). **Observed** describes those source patterns. **FOSIS direction** adapts them to our content and accessibility requirements. The brand palette and Clarity City are explicit FOSIS overrides. When Gaspar has no equivalent component, extend the nearest pattern in this document rather than borrowing from another visual system.

## Home composition

These patterns are the reference. Match the composition, not only the type and radii.

1. **Header:** the mark on the left and one group of borderless controls on the right.
2. **Hero:** full-bleed, with the copy at the lower edge. FOSIS uses the ISoc map.
3. **Featured grid:** four featured items in a 2x2 grid on a deep ground, a swipeable row on phones. News articles swipe the same way. Photo with 24px corners above, then a two-tone title, short copy and a labelled button. No sticky or stacking cards.
4. **Statement:** one centered two-tone sentence with small tiles scattered around it, moving at different speeds.
5. **Oversized list:** project names at display size, right aligned, with one at full strength beside a picture that follows it. On phones and touch screens every name is full strength.
6. **Closing field:** one continuous colour field with grouped links and the logo. No oversized wordmark.

Avoid the previous editorial-magazine habits: ruled rows that alternate text and photo, a thin rule above each section and underline-only form fields.

## Colors

The palette is navy blue, black and white. It replaces Gaspar's palette. Navy carries the identity. There is no warm accent color: do not add gold, yellow or pink.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| Navy | `#1a4a7a` | Brand color fields (including the closing field), solid buttons and links on light surfaces. | White text 9.11:1 |
| Navy mid | `#143a6b` | A second navy panel next to Navy. | White text 11.37:1 |
| Mist | `#eef1f6` | Alternate light surface. | Ink text 18.55:1 |
| White | `#ffffff` | Light page ground and text on navy. | |
| Ink | `#000000` | Text on light surfaces, and a panel color next to Navy. | |
| Night | `#061526` | Map hero, and the page ground in dark mode. | White text 18.37:1 |
| Night surface | `#0a2240` | Alternate surface in dark mode. | White text 15.96:1 |

### Light and dark

The site follows the device setting until a visitor picks a mode with the button in the footer. The browser remembers that choice.

| Role | Light | Dark |
| --- | --- | --- |
| Page | White | Night |
| Alternate surface | Mist | Night surface |
| Text | Ink | White |
| Secondary text | `#4f5a68` | `#a9b8cc` |
| Solid button | Navy with White text | White with Ink text |
| Brand field | Navy | Navy |
| Contrast panel | Ink with White text | Ink with White text |
| Map hero | Night, White markers, light blue arcs | Night, White markers, light blue arcs |

Use opacity for scrims and decorative layers, not as a default for metadata or disabled-looking body copy. Check contrast where text meets a photo, especially when the crop changes at smaller widths. Keep existing FOSIS marks intact.

## Typography

Use [Clarity City](https://fonts.google.com/specimen/Clarity+City?authuser=3&preview.script=Latn) for Latin-script display, body, navigation and controls. Let size and placement establish hierarchy. Use regular-weight display type and reserve medium or semibold for controls and emphasis. Give Arabic content an Arabic-capable face. Preserve native script direction, spacing and line height.

Gaspar's source pairs Inter with IBM Plex Mono. These are **observed source styles**, not pixel-perfect requirements for Clarity City:

| Role | Source treatment | FOSIS direction |
| --- | --- | --- |
| Display statement | Inter 400, 120px desktop and 36px in compact variants, 1.0 line height, `-0.08em` to `-0.07em` tracking. A separate display preset reaches 180px. | Use the largest size once per page when the title warrants it. Start around 36px on narrow screens. Adjust width and tracking to Clarity City. Never clip a title to mimic the reference. |
| Section or feature heading | Inter 400, one preset steps through 64px, 40px and 36px, with 1.0 line height and `-0.07em` tracking. | Keep headings in sentence case; allow natural wraps. Use a smaller scale on functional pages. |
| Supporting copy | Inter 400 at 16px to 28px in sampled paragraph presets, with 1.2 line height and `-0.04em` tracking. | Keep 16px as the normal floor for body text. Give long-form copy about 1.5 to 1.65 line height and near-normal tracking. Reserve tighter leading for short introductions. |
| Controls | IBM Plex Mono 600, 12px, uppercase, in nav and action pills. | Clarity City 600 uppercase: 14px in the header, 11px to 12px in buttons. |
| Metadata | IBM Plex Mono 600, 10px to 12px, uppercase, with 1.2 line height. | Optional for dates, issue numbers and filters where a compact label helps. Use at least 12px and keep the contrast high. Never use it for a kicker above a heading. |

Fit the scale to real FOSIS names and titles before introducing fixed line breaks. Large Latin display treatments must not dictate Arabic typography.

## Layout

**Observed:** Gaspar's homepage declares desktop, tablet and phone variants, switching at 1200px and 810px. The corresponding source artboards are 1200px, 810px and 390px wide. Selected sections use a 12-column grid. The services composition declares an 1104px frame, and a desktop project row has 48px text insets and a text/media split. These are individual source layouts, not universal container widths.

**FOSIS direction:** Use a fluid centered frame for editorial content. Align headings, text and image edges to a shared grid. Use 48px gaps for wide splits and 24px gaps for tighter layouts where they fit. Keep prose narrower than the editorial frame. Full-bleed hero media and closing bands can break out of the frame deliberately.

Space major sections farther apart than items within a section. Gaspar's project list starts after 100px of top spacing. Its client grid varies from 200px desktop to 120px tablet and 60px phone. Borrow the rhythm, not the largest inset for every route. On phones, stack related text and media in reading order and use the full available width without horizontal overflow. Break a split as soon as either column stops reading comfortably.

## Elevation & Depth

Use big image crops, contrasting fields and occasional overlap to establish depth. The source hero declares a transparent-to-dark gradient over the bottom 40% of its media frame. Borrow that local scrim when it makes overlaid text legible; put text on a solid surface instead when the crop cannot support it.

Gaspar's homepage project cards declare a soft `0 1px 20px` shadow. Keep this treatment optional and confined to large featured cards when the panel needs separation from the page. Keep ordinary lists and inline controls flat. Menus and dialogs may use elevation to distinguish an interactive layer from the page beneath it.

## Shapes

Keep page sections open and full width. Inside them, round what can be picked up: 24px on cards, focal images and form panels, 16px on form fields, tiles and menus, and 12px on buttons, header links, arrow controls and map chips. Do not round the sections themselves or plain list rows.

## Components

### Header and navigation

**Observed:** A fixed header sits above the hero, with separate left and right groups. A desktop link variant uses a 1px outline in a 36px-high control. The phone header has its own borderless link variant.

**FOSIS direction:** The mark sits on the left and one group of borderless uppercase controls sits on the right. Controls get no fill on hover. Dropdowns are white with black text in both themes. "Support Us" is the one filled control at rest. Below 1200px, show the mark and a single three-line menu button that opens the full menu. When media sits under the header, give navigation a reliable contrast layer. Preserve keyboard access and visible focus. Expand the hit area beyond the visual label where necessary.

### Hero

Gaspar's source frames the desktop hero at 1200 × 800 with media and lower-edge information over a dark fade. Use one strong FOSIS photo or video when it helps tell the story. Put a real page heading and primary action in the first viewport. Use a poster and readable static layout if the video is unavailable or motion is reduced. On mobile, place type beside or below the media if overlay text would obscure the subject or reduce legibility.

### Featured cards

**Observed:** The homepage project card is a single linked panel with a 24px radius and project-specific background. At desktop it places a text-and-action column beside a large media column, with 48px outer padding. Its stacked variant uses 24px outer padding. The card combines a large title, a short description, outlined pill metadata and an arrow action. The project index uses a separate image-led treatment: 24px media corners with a 64px circular arrow wrapper.

**FOSIS direction:** The home page uses the featured grid described above. Use the split card for featured events, campaigns, services and stories elsewhere. Choose a contrasting panel from the FOSIS palette instead of importing Gaspar's project colors. Put the title, concise summary, optional useful metadata and arrow in one text block, and give the image equal visual weight. Stack the same content and media on narrow screens, with the text first. Use the image-led variant when imagery is the primary way to browse. Keep the whole card one link, with one visible focus state; do not make its arrow a second stop or hide the destination behind hover.

### Buttons, links and labels

Borrow Gaspar's control hierarchy with 12px corners: buttons with a small uppercase label and no arrow icon, and small outlined pills for non-interactive metadata. Arrows stay on text links and on previous/next controls. Use the documented solid button colors when a task needs a clear primary action. Keep metadata pills non-interactive unless they actually filter or navigate. Use a visible focus treatment and an equivalent keyboard and touch path for any hover treatment.

### Lists, forms and directories

**Observed:** Gaspar's services section puts a sticky floating image beside a list. The sampled pages do not establish a form-state or directory system.

**FOSIS direction:** Use that list-and-image pairing for a short set of related services. Keep the list usable without the image, hover or scroll effects. On phones, show straightforward rows. Use the same open frame and alignment for directories and resource indexes rather than making every entry a featured card. Build FOSIS-specific forms and map controls in this visual language, with visible labels, clear validation and feedback. Do not imitate portfolio interactions that make these tasks harder.

### Closing section and footer

Gaspar closes on one colour field: a very large invitation, grouped location and social links, then the wordmark across the full width. For FOSIS, a one-line newsletter signup and the footer form one Navy field that ends in the logo and legal line, with no oversized wordmark. Use the contact band for a real call to action, not a repeated slogan.

### Motion and imagery

Gaspar's motion is scroll driven: cards that stack, thumbnails that drift and a list that lights one word at a time. FOSIS keeps the drifting thumbnails and the lit list. As the map hero scrolls away, the map moves at 85% of scroll speed and its headline about 3.5% faster. Featured cards only rise into view once. The ISoc tiles cross the national statement section like a DVD screensaver: straight diagonals, bouncing off the edges and showing a new ISoc at each bounce. They pass behind the words, where a soft night wash dims them. Hover holds them, and reduced motion leaves them still. Do not add more. Honor reduced-motion preferences and keep content readable before scripts load. Use FOSIS-owned or licensed photography of students, societies and events, with crops that preserve faces and context.

## Do's and Don'ts

- **Do** lead with one clear headline, use flat contrast and align type and media to the same grid.
- **Do** check real titles, mobile wrapping, contrast, focus order and reduced motion before shipping a page.
- **Don't** add eyebrows or put tiny uppercase labels above headings. Use metadata only where it helps a visitor make a decision.
- **Don't** turn every list into rounded cards, add scroll effects beyond those listed above, or use the reference's images, wordmark, copy or code.
- **Don't** sacrifice navigation, reading comfort or task completion to match a portfolio composition.
