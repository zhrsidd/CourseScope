# Beyond the AI-Generated Look
## A practical UI/UX design standard for modern websites and web applications

**Edition:** 1.0 · 1 December 2026  
**Audience:** Designers, frontend developers, product teams, and AI coding agents (Codex, Claude Code, Cursor, and similar tools).  
**Scope:** Marketing websites, portfolios, editorial sites, dashboards, SaaS applications, commerce, educational products, and transactional services.

> **The objective is not to conceal AI involvement. It is to produce websites whose design decisions are specific, coherent, usable, accessible, and demonstrably appropriate for the people using them.**

This is a research-informed design playbook and a reusable engineering review standard. It does not claim that a typeface, colour, component, or sentence proves that AI made a website. All the patterns described here can occur in human-made designs. Equally, a website built with AI can exhibit excellent design judgment. Treat visual tells as signals to investigate, not an authorship classifier.

## Contents

- [1. The problem and the evidence](#1-the-problem-and-the-evidence)
- [2. Visual anti-pattern catalogue](#2-visual-anti-pattern-catalogue)
- [3. Establishing art direction](#3-establishing-art-direction)
- [4. Layout, hierarchy and density](#4-layout-hierarchy-and-density)
- [5. Typography and content design](#5-typography-and-content-design)
- [6. Colour, surfaces, imagery and iconography](#6-colour-surfaces-imagery-and-iconography)
- [7. Component design and interaction craft](#7-component-design-and-interaction-craft)
- [8. UX research and information architecture](#8-ux-research-and-information-architecture)
- [9. Journeys, navigation and workflow design](#9-journeys-navigation-and-workflow-design)
- [10. State design and real-world behaviour](#10-state-design-and-real-world-behaviour)
- [11. Forms, authentication and trust](#11-forms-authentication-and-trust)
- [12. Responsive design and accessibility](#12-responsive-design-and-accessibility)
- [13. Performance and perceived quality](#13-performance-and-perceived-quality)
- [14. Design systems and implementation](#14-design-systems-and-implementation)
- [15. Patterns by website category](#15-patterns-by-website-category)
- [16. Worked redesign examples](#16-worked-redesign-examples)
- [17. The AI-assisted design workflow](#17-the-ai-assisted-design-workflow)
- [18. Repository-ready design instructions](#18-repository-ready-design-instructions)
- [19. Evaluation rubric and release checklist](#19-evaluation-rubric-and-release-checklist)
- [20. Research and references](#20-research-and-references)

---

## 1. The problem and the evidence

### 1.1 What people mean by generic AI design

An interface can be technically correct, attractive in isolation, and still feel like a template. The problem is not a single visual feature. It is the combination of familiar, unexamined defaults across typography, colour, layout, composition, copy and interaction. A website begins to feel interchangeable when the same design could sell an accounting tool, a conference platform, a fitness product or a physics learning application merely by changing the logo and headline.

The same phenomenon occurs below the surface: pages that look complete but have no meaningful empty states, confusing workflows, fictional content, inactive controls, incomplete data handling or weak accessibility. A polished screenshot is an extremely incomplete representation of a usable product.

| Dimension | Generic output | Skilled design |
|---|---|---|
| Intent | Fill a page with conventional sections | Make the right task or message unmistakable |
| Visual language | Pick attractive defaults | Develop a consistent, product-specific vocabulary |
| Layout | Repeat cards and prebuilt blocks | Shape the layout around the relationship between information |
| Content | Generic benefits and invented examples | Concrete language and truthful domain content |
| Interaction | Add buttons and animation | Support predictable actions and clear outcomes |
| System | Style pages independently | Establish reusable roles, tokens, components and patterns |
| Validation | Judge a desktop screenshot | Test real tasks, devices, states and assistive technologies |

### 1.2 Why default output converges

Anthropic's 2025 account of frontend generation describes a recurring tendency toward familiar typefaces, colour schemes and layouts, and demonstrates that specific design instructions can change the results [1]. This is useful evidence about observed model behaviour, not a controlled prevalence study across all tools. Nielsen Norman Group's review of AI prototyping documents weaknesses in grouping, visual priorities and contextual detail [3]. Its subsequent work argues for giving AI curated knowledge about users, tasks and constraints [4–5].

Plausible contributors include common examples in training material, conventional library defaults, prompts that reward a quickly recognizable solution, and evaluation centred on screenshots rather than journeys. These mechanisms are explanations, not proof of any particular model's internal sampling or training composition. Avoid claiming that every tool has the same learned preference or that changing one framework automatically solves the problem.

A prompt such as `Build a beautiful, modern, premium SaaS dashboard` gives very little decision-making context. A generator can satisfy it by using familiar dashboard motifs. The prompt never asks which metrics matter, whether the user needs to investigate exceptions, how data is filtered, what permissions exist, or what happens during a failed update.

### 1.3 Different classes of guidance

- **Standards:** Normative accessibility criteria such as WCAG 2.2 [7]. These have specific requirements, exceptions and scope.
- **Measured benchmarks:** Core Web Vitals thresholds [10], task completion, error rates, and other measurements. These do not substitute for user research.
- **Research-backed practices:** Findings from usability studies, including the importance of contextual prototyping, task testing and checkout form design [3–6, 11–13]. Findings need to be applied in context.
- **Professional heuristics:** Visual hierarchy, typographic restraint, clear alignment, consistent affordances and information density. These are judgment tools rather than universally quantified rules.
- **Aesthetic warning signs:** Purple washes, generic icon cards, novelty cursors, overused typography combinations and similar motifs. Their presence is not inherently a defect. The failure is unmotivated repetition or poor execution.

Practitioner critiques from 2026 describe recurring generic patterns and newer replacements for older defaults [2]. They provide useful hypotheses for a visual audit, but not reliable statistical evidence of which sites were built using AI.

### 1.4 Priority order

When criteria conflict, prioritize:

1. Truthfulness, safety, privacy and integrity of the underlying operation.
2. User task success and accessibility.
3. Clarity of content and information architecture.
4. Reliability, speed and responsive behaviour.
5. Brand expression, distinctive art direction and visual refinement.
6. Decorative novelty.

All six can coexist. Do not sacrifice the first five to make the sixth more visible.

---

## 2. Visual anti-pattern catalogue

The following are **review triggers**, not unconditional bans. If a pattern supports a clear product requirement, is coherently executed and passes usability checks, retain it. Do not replace a common visual pattern with an equally unmotivated counter-trend.

### 2.1 Composition and visual identity

| Review trigger | Why it often feels generic | Better response |
|---|---|---|
| Centred hero, pill, headline, subtitle, two CTAs | Identical rhythm regardless of subject | Compose the hero around a real proposition, product, story or action; centre only when it helps |
| Purple-to-blue gradient behind white text | Recognizable starter-kit treatment; possible contrast issues | Derive a palette from the identity and use gradient only to express a material, depth, transition or meaningful emphasis |
| Gradient-filled headline | Decorative emphasis without semantic purpose | Use weight, scale, composition or an accent with adequate contrast |
| Oversized empty hero consuming a viewport | Makes useful content hard to discover | Size hero to message, artifact and device; surface meaningful content early |
| Three equal benefit cards in every section | Assigns identical weight to unequal ideas | Use editorial sequencing, comparison, demonstration, rows, or grouped sections |
| Bento grid used everywhere | Converts hierarchy into interchangeable boxes | Use asymmetric cells only when content and relationships justify them |
| All elements centred | Weak alignment and reading flow for long content | Establish reading edges; centre short standalone statements deliberately |
| Every section starts with a pill eyebrow | Creates a repetitive visual signature with little information | Use headings, numbers, rules or labels where they convey structure |
| Rounded rectangle around every content block | Makes the layout a collection of boxes | Group with whitespace, dividers, shared alignment and restrained surfaces |
| Huge blank margins in a productivity app | Marketing-page spacing in a work surface | Fit density to task frequency and information needs |
| Identical corner radius and shadow everywhere | Flattens levels of importance | Define shape and elevation by component role |
| A dozen competing decorative layers | Attention goes to the background | Remove layers that do not aid identity or communication |
| Floating orbs, grid backgrounds, blurred blobs | Abstract texture unrelated to the domain | Use an original photograph, diagram, map, typographic motif or no decoration |
| Fake browser frame with floating mock widgets | Shows aesthetics instead of actual capabilities | Show a real workflow or an explicitly labelled illustrative prototype |
| Generic stock photos and abstract 3D objects | Weak connection to the product's audience | Art-direct real subjects, details and usage contexts |
| Repetitive icon tiles above every heading | Treats arbitrary decoration as hierarchy | Use icons for recognition, actions, or meaningful categories |
| Oversized whitespace solely to appear premium | Reduces useful information without improving comprehension | Apply spacing to separate and associate content, not to fill a style quota |
| Gratuitous dark mode with neon borders | Replaces the violet-on-white cliché with a new one | Choose a theme suitable for the environment and user needs |
| Beige backgrounds, orange accent, serif heading by default | A counter-trend becomes another default | Choose a visual identity that follows from the brand rather than avoiding a previous cliché |
| Huge technical monospace labels on a nontechnical service | Borrowed aesthetic contradicts audience needs | Use technical conventions only where users benefit from them |

### 2.2 Component-level tells

| Review trigger | Better response |
|---|---|
| Everything is a card, including navigation and page titles | Use a clear app shell, list, toolbar, document or table |
| Nested cards inside cards with double borders | Reduce surfaces to meaningful containment levels |
| Identical dashboard KPIs across all products | Start from decisions users need to make, and give units, scope and time context |
| Sparklines as decorative squiggles | Plot actual data with interpretable scales and accessible alternatives |
| Badges for ordinary titles, every menu item or every status | Reserve badges for useful distinctions; use plain text for routine metadata |
| Large coloured icon background on every row | Reserve emphasis; align icons with their functional role |
| All buttons pill-shaped, including compact editing tools | Define appropriate shape, hit area and hierarchy for each control role |
| Every hovered card lifts and glows | Provide hover affordance only on interactive surfaces; support focus and touch |
| Invisible, icon-only critical actions | Use familiar, labelled controls; accessible names and tooltips where useful |
| Buttons with the same emphasis everywhere | Make the most important action easy to find in its local context |
| Empty sidebar categories and nonfunctional filters | Only show supported capabilities; clearly communicate any restrictions |
| Tiny grey text on grey backgrounds | Meet contrast requirements and give supporting content sufficient legibility |
| Generic spinner for every wait | Use an appropriate loading state; preserve layout and user context |
| A toast as the only result of an important operation | Put meaningful state changes or receipts where they remain discoverable |
| Modal for every task | Use page navigation, inline editing or a disclosure when appropriate |
| Every row opens a complex drawer | Choose a detail view based on task depth, screen size and navigability |
| Default component-library styles left untouched | Keep accessible primitives, adapt tokens and patterns to the product |
| A custom reinvented select or date picker for style alone | Prefer native or proven accessible patterns; custom only for a justified need |
| Excessive dividers around every element | Use spacing or grouping instead; preserve rules that help scan structured data |
| Disabled controls without explanation | Explain prerequisites or permissions in context |

### 2.3 Writing and content tells

| Generic content | Why it fails | Example improvement (illustrative) |
|---|---|---|
| Unlock your potential | Unclear proposition | Practise one Olympiad-style physics problem each week |
| Seamlessly streamline your workflow | No concrete task | Approve delegate changes without editing the registration spreadsheet |
| Your all-in-one solution | Claim without differentiation | Manage committee assignments, attendance and awards in one workspace |
| Get started everywhere | Unclear next step | Create a conference / Browse practice problems / Start a return |
| Revolutionary, next-generation, AI-powered | Technology or enthusiasm replaces benefit | Describe the actual capability and its limitations |
| Trusted by 10,000+ teams | Unverifiable when invented | Remove the number, or show a verified adoption figure with scope |
| Testimonial from fictional people | False social proof | Use consented, genuine quotes or remove the section |
| Lorem ipsum and generic names everywhere | Does not stress realistic layouts | Use clearly labelled synthetic data covering real variation and edge cases |
| Something went wrong | No recovery path | Couldn't save your changes. Your draft is still here. Try again. |
| Are you sure? | No consequence or object | Delete this workshop? Its schedule entry will be removed. |
| Excessive emojis, dashes or mechanically balanced taglines | A repeated editorial rhythm, often out of place | Write in the brand's voice and vary sentence length naturally |

Em dashes, emojis, short sentences and three-part structures are not proof of AI authorship. A useful interface can use any of them. Evaluate clarity, tone, accuracy and appropriateness rather than policing punctuation.

### 2.4 Second-order anti-pattern: forcing uniqueness

Overcorrecting is just as damaging. An agent told to avoid generic design may choose difficult typography, brutalist borders, excessive texture, a custom cursor, broken grids, every title in uppercase, or an unusual navigation system. None inherently improves a product. Visual originality should be concentrated where it matters: brand, content, composition, illustration, and thoughtful details. Reuse familiar interaction conventions to keep the cost of learning low.

---

## 3. Establishing art direction

### 3.1 Start with a brief, not adjectives

Before implementation, write down the audience, the high-value task, the emotional impression, the content, the operating environment and the limitations. A useful brief gives the designer reasons to say no to otherwise attractive choices.

Example for an educational physics web app (hypothetical):

| Brief field | Decision |
|---|---|
| Audience | A-level and early undergraduate students practising independently |
| Primary action | Resume or start the next problem |
| Secondary actions | Review a mistake, search a topic, inspect progress |
| Character | Precise, curious, academically serious but inviting |
| Content signature | Mathematical notation, diagrams, problem statements and solution steps |
| Density | Reading space in the problem view; compact lists for browsing |
| Distinction | Scientific annotation and carefully typeset mathematics, not decorative technology icons |
| Avoid | Gamification that obscures learning, decorative dashboards, exaggerated claims |
| Constraints | Accessible equations, keyboard use, small-screen reading, saved attempt recovery |

An event operations platform would require a different brief: urgency, high-frequency navigation, unambiguous statuses, role permissions, fast search and bulk actions. It does not need the same hero, display typography or spacing as the public educational site.

### 3.2 Create a visual thesis

Write a one-sentence thesis describing the experience in concrete terms, for example: *An editorial field notebook for learning physics, pairing readable scientific typography with precise diagrams and restrained annotation.*

Then identify its consequences:

- Typography distinguishes explanations, mathematical expressions and utility labels.
- A narrow reading column sits within a wider workspace only when supporting context is needed.
- Colour represents states, selection and occasional conceptual emphasis rather than decorative gradients.
- Illustration is grounded in physics concepts rather than generic abstract graphics.
- Motion communicates transitions or feedback, not an artificial sense of sophistication.

If a visual choice cannot be connected to the thesis or to a usability need, challenge it. A thesis is a decision-making tool, not marketing copy to display on the page.

### 3.3 Develop and compare alternative directions

Before building an entirely new interface, produce two or three materially different concepts. Do not present variants that only change the accent colour. Compare:

- A task-first utilitarian composition with immediate access to work.
- An editorial composition built around content and typographic hierarchy.
- A brand-led composition with a stronger visual subject or product demonstration.

Evaluate each on clarity, content fit, differentiation, implementation cost, accessibility and long-term scalability. Choose one direction and articulate the trade-offs. Do not combine all three indiscriminately.

### 3.4 Use references analytically

Reference design systems and products for specific strengths. Linear's published redesign explains the effort spent on navigation, hierarchy, density and alignment [17]. GOV.UK offers well-documented service patterns [11–12]. Apple's HIG provides platform-oriented guidance on hierarchy and readable typography [14]. None should become an automatic skin for unrelated websites.

Create a reference inventory with the following fields:

| Reference | Borrow the principle | Do not blindly copy |
|---|---|---|
| Linear | Compact work surfaces and hierarchy between regions | Its exact grey palette, sidebar or keyboard model |
| GOV.UK | Clear task structure, labels, error recovery | Government typography or visual identity for an unrelated luxury brand |
| USWDS | Accessible, consistent public-service patterns | Government branding when the product is private |
| Apple HIG | Legibility and intentional visual levels | Platform-specific effects or controls inappropriate for the web |
| A relevant domain competitor | User vocabulary and recognized tasks | Branding, proprietary imagery or layout without analysis |

References should be diverse enough that the resulting product does not mimic one famous site. Use original or appropriately licensed assets. Keep a record of what was borrowed conceptually and why.

### 3.5 Design for time, not just a launch screenshot

A design system must survive new feature pages, long names, changed branding, missing data and uneven image quality. Define which elements carry the identity even when the hero is absent. Typography, spacing, navigation, information structure and writing should remain recognizable across the product.

---

## 4. Layout, hierarchy and density

### 4.1 Hierarchy is an answer to a question

At any given point, users should be able to identify where they are, what matters, what they can do and how the current information relates to the rest of the page. The hierarchy should not emerge accidentally from whichever component is biggest.

Define a primary objective and a secondary objective for each screen. For a work queue, the primary object is the queue, not a welcome message or a metric ribbon. For a book page, the title, author and actual book matter more than decorative badges. For a checkout, the order and the next required action matter more than promotional cross-sells.

Use multiple reinforcing signals: position, size, grouping, typographic weight, contrast and consistent alignment. Avoid using colour alone to communicate importance or status.

### 4.2 Group related content perceptually

Proximity, similarity and common alignment can establish relationships without surrounding every group with a card. Spacing between a heading and its paragraph should normally be smaller than the spacing between independent sections. A label should read as belonging to its own field rather than the previous field.

A common AI layout issue is to apply `gap-6` uniformly at several nesting levels. This produces no meaningful distinction between intra-component and inter-section spacing. Design these relationships deliberately.

Example spacing scale (starting point, not universal):

| Token | Example | Intended role |
|---|---:|---|
| `space-1` | 4px | Icon/text details |
| `space-2` | 8px | Compact related elements |
| `space-3` | 12px | Control groups and dense content |
| `space-4` | 16px | Default component padding or group gap |
| `space-6` | 24px | Separate groups |
| `space-8` | 32px | Substantial regions |
| `space-12` | 48px | Major sections |
| `space-16` | 64px | Expansive editorial sections |

Use optical corrections where necessary, document exceptions and do not confuse a mathematical spacing system with good composition. Text baselines and icons often need small alignment adjustments.

### 4.3 Choose a suitable layout archetype

| User task | Suitable structural pattern |
|---|---|
| Learn about a product | Narrative sections, proof, real demonstrations, clear CTA |
| Read a long article | Reading column with optional outline and references |
| Compare items | Aligned table or comparable rows, consistent attributes |
| Manage many records | Table/list with filters, sorting, selection and pagination or virtualization |
| Inspect one record | Details with meaningful groups and appropriate actions |
| Edit an item while retaining context | Split pane or drawer when screen size and workflow permit |
| Complete a transaction | Focused steps, validation and confirmation |
| Explore visual artifacts | Image-led grid or gallery |
| Explore geographic information | Map plus accessible list or search |
| Compare trends | Chart with explanation, units, filters and underlying data |

Cards are appropriate for discrete, heterogeneous objects with independent links, previews or images. Tables are usually better for comparing the same attributes across many items. Simple text or a list is usually better for reading sequential information. Avoid placing a table inside a card merely because a component library supplies that wrapper.

### 4.4 Grids and alignment

A grid is a system of relationships, not a visible requirement for twelve columns. Establish consistent page gutters, content widths, alignment axes and sensible responsive behaviour. Use a narrow column for extended reading and a wider area for data comparison or media.

- Use left/start alignment for long prose in left-to-right languages; adapt logical alignment for right-to-left languages.
- Align repeated values and labels across rows. Numeric comparison often benefits from right-aligned tabular numerals.
- Align headings with the content below; avoid orphaned floating titles.
- Let natural content size influence grid tracks rather than forcing equal-height sections everywhere.
- Break the grid for a reason, such as a meaningful image extending beyond a reading column, not as a random asymmetrical flourish.

For reading, roughly 45–75 characters per line can be a useful heuristic, with considerable dependence on language, font, device and content. It is not a WCAG AA requirement. Mathematical content, code, tables and dense labels need their own treatment.

### 4.5 Density is a product decision

A landing page can afford generous space. A conference administrator processing dozens of delegates cannot afford a screen that shows only three records. Compact interfaces should remain legible and operable; do not shrink every target to gain density. Use alignment, shorter relevant copy, hierarchy, disclosure and appropriate row sizing first.

Support alternative density modes only if meaningful, and verify that each preserves functionality and accessibility. Do not require touch users to operate a desktop-sized tiny toolbar.

### 4.6 Above the fold

The first viewport does not need to contain every detail. It does need to establish orientation, usefulness and a credible next step. Do not design to one assumed viewport height. A laptop, phone and large desktop show different amounts of content. Avoid `min-height: 100vh` by default; mobile browser chrome and software keyboards complicate viewport sizing. If full-height composition is genuinely needed, test modern viewport units and fallbacks.

---

## 5. Typography and content design

### 5.1 Typography should carry identity and structure

Choosing a different font does not make a page professionally designed. Inter, system UI and other common sans-serif families can be excellent for dense operational work. A distinctive editorial display face can be useful for a brand-led website but distracting in tables or navigation.

Evaluate fonts for legibility, required scripts, numeral behaviour, weight range, availability, licensing, load cost and tone. For mathematical products, assess how prose, symbols, equations and code coexist. For multilingual products, test Arabic and Latin glyph coverage and metrics rather than assuming the same family supports everything.

A sensible baseline is one well-chosen text family and, if the design needs it, a complementary display or monospace family. More fonts are not automatically a sign of craft.

### 5.2 Type scale example

These are illustrative CSS pixel equivalents; prefer rem-based implementation and support user scaling. Select the actual scale for the product.

| Role | Editorial/marketing starting point | App starting point |
|---|---|---|
| Display headline | 44–72px, controlled wrapping | Usually unnecessary |
| Page title | 32–44px | 22–30px |
| Section heading | 24–32px | 18–22px |
| Subheading | 18–22px | 15–18px |
| Body | 16–19px | 14–16px where legible |
| Supporting text | 14–16px | 13–14px |
| Metadata | 12–14px with good contrast | 12–14px with good contrast |

These are not minimum accessibility thresholds; real readability depends on typeface, zoom, context, contrast and user settings. Avoid forcing every heading into the same oversized display style. Use responsive sizing where appropriate but do not let text become tiny on narrow screens.

### 5.3 Refine the details

- Give paragraphs comfortable line height, often around 1.4–1.7 depending on font and reading context; headings may be tighter without clipping.
- Avoid extreme negative tracking that compromises readability, especially at small sizes.
- Choose semantic heading levels independently from visual size. Use a clear page heading and a coherent section hierarchy.
- Avoid all-uppercase paragraphs; small uppercase labels can work for short categories when legible.
- Avoid automatic truncation of important information. If truncation is unavoidable, provide an accessible way to read the full value.
- Use real lists, quotations, tables and code blocks. Do not fake them with styled divs.
- Test text at long names, localization expansion, user text-spacing overrides and enlarged font sizes.
- Use tabular numerals where changing numeric widths would make tables or live values jitter.
- Use real math rendering, including accessible text or MathML where supported; avoid rasterized equations as the only representation.

### 5.4 Write from the user's vocabulary

A professional design has a content model. Define what an object is called and use the same term in navigation, empty states, actions and confirmations. Avoid naming the same concept a session, event, workshop and activity in different parts of an app unless those are genuinely separate entities.

Replace abstract marketing verbs with concrete actions. Buttons should describe what happens next. If an operation is reversible, explain how; if it cannot be reversed, state that plainly. Use progressive disclosure for genuine details, not to hide essential facts.

Example content hierarchy for a record:

```text
Delegate details                      [Edit details]
Amina Hassan
General Assembly 1 · School delegation

Assignment
Country           Japan
Committee         General Assembly 1
Status            Confirmed

Activity
Registration approved on 9 October
```

No eyebrow, gradient badge, welcome text or explanatory paragraph is necessary when the object is already clear. The example is fictional, intended to illustrate information structure.

### 5.5 Content quality checks

Remove claims that cannot be substantiated. Avoid fabricated customers, partner logos, star ratings, certifications, testimonials, statistics, prices, security assurances and compliance badges. If displaying prototype data, label it as demonstration data and prevent it from being confused with production. Design copy for the action's actual backend behaviour, not a desired future feature.

GOV.UK's writing guidance is useful for plain language and form questions [12]. Apply it to the product's own voice; not all marketing copy needs a government-service tone.

---

## 6. Colour, surfaces, imagery and iconography

### 6.1 Build semantic colour roles

A palette is not a list of favourite hex values. Define roles: canvas, surface, elevated surface, text, secondary text, muted text, divider, interactive accent, selected background, focus, success, warning, error and informational. Define paired foreground/background values rather than assuming one accent works everywhere.

Choose a base that supports the content and viewing environment, then a brand accent. Add secondary colours only if they serve a semantic or brand purpose. A simple palette can be expressive through disciplined use. Avoid applying accent colour to every icon, heading and border.

| Role | Typical use | Review question |
|---|---|---|
| Canvas | Overall background | Does it support reading and distinguish layers? |
| Surface | Functional region or component | Is containment useful here? |
| Text | Main information | Is contrast sufficient in all themes? |
| Muted text | Nonessential supporting context | Is it still readable? |
| Accent | Main action, links, selection | Does emphasis remain meaningful? |
| Focus | Keyboard location | Is it visible against adjacent surfaces? |
| Semantic status | Error, warning, success, information | Is there a textual or shape cue too? |

Do not generate a series of pastel status chips by rotating hue alone. For example, pending, confirmed and rejected should have text labels; a warning icon may reinforce meaning but cannot be the only indication. Check contrast in disabled, hover, focus, selected and error states.

### 6.2 Treat depth as information

Use borders to establish edges, shadows to distinguish overlapping or floating surfaces, and backgrounds to group content. Flat surfaces with careful alignment often look more intentional than nested panels with excessive elevation.

Distinguish a persistent app region, a selectable card, a popover and a modal. They need not share the same radius or shadow. For example, a compact tool could use 4px rounding on inputs, 6px on buttons, 10px on contained panels and a fully rounded status chip. These values are illustrative, not prescriptions. A sharp editorial brand or a playful consumer product may require an entirely different scale.

Glassmorphism works only when translucency communicates layering and text remains legible over changing backgrounds. Test reduced-transparency preferences where supported, high-contrast settings, low-power devices and fallback surfaces. Do not put long-form content on blur merely because the effect looks futuristic.

### 6.3 Use visual assets with purpose

Choose imagery based on what users need to understand or feel. A product photographer might rely on detailed, consistent product photography. A physics application might use annotated diagrams and graphs. A conference site might use actual event photos with appropriate consent. An internal administration tool might need almost no imagery.

Define aspect ratios, crop behaviour, art direction, image quality, loading strategy and fallback. Use responsive images (`srcset`, `sizes`, or `picture`) when relevant; reserve image dimensions to avoid layout shifts. Write useful alternative text for informative images and empty alternative text for genuinely decorative images. Complex diagrams need an equivalent description or data where the visual alone is insufficient.

Never substitute AI-generated imagery for documentary evidence, real product screenshots, customer identity or factual depictions without appropriate labelling. Inspect generated assets for visual artifacts, distorted text, invented UI and accessibility problems. Verify rights to imagery, fonts and icons.

### 6.4 Iconography

A single consistent icon family is usually preferable to mixed stroke weights, filled and outlined styles, emoji and unrelated illustrations. An open-source icon set is not inherently generic; its indiscriminate application is.

- Use common symbols for recognized actions and add visible labels when the meaning may be ambiguous.
- Match stroke weight, optical size, alignment and visual weight across controls.
- Keep decorative icons out of the accessibility tree; give interactive icon buttons accessible names.
- Do not rely on tooltips as the sole way touch users discover a critical action.
- Avoid sparkles for arbitrary features. If sparkles signify AI assistance, ensure the feature really uses AI and the meaning is consistent.
- Use custom pictograms or domain diagrams where they add recognition or explanatory value, not to replace established control conventions.

---

## 7. Component design and interaction craft

### 7.1 Design component roles before appearance

**Buttons:** A button performs an operation; a link navigates. Distinguish primary, secondary, tertiary and destructive actions. A primary button should be the strongest relevant action in its local task area, not necessarily the only primary button on a long page. Use clear labels and appropriate loading states. Preserve width during loading to avoid shifting adjacent content.

**Inputs:** Provide persistent labels, appropriate input types, autocomplete where relevant, and visible guidance before errors occur. Placeholder text is not a substitute for a label. Let users paste values, including authentication codes where supported.

**Tabs:** Use for related views within a coherent context, not as decoration or a substitute for global navigation. If views need URLs, refresh support and history, consider real navigation links styled appropriately. If implementing ARIA tabs, implement their keyboard model and focus behaviour [8].

**Menus and popovers:** Use for groups of secondary commands or compact choices. Avoid hiding essential actions without good reason. Distinguish navigation, disclosure and true ARIA menus, which have different semantic and keyboard expectations.

**Cards:** Each should represent a coherent object or content group. If a card has multiple actions, do not wrap nested buttons in a parent anchor. Make click targets predictable. Noninteractive cards should not mimic interactive hover behaviour.

**Tables:** Provide meaningful headings, column labels, sort indicators, row actions, empty states and accessible selection. Consider how many rows the user needs to see, how they compare values and whether horizontal scrolling is appropriate. A proper HTML table is often preferable to an ARIA grid unless cell-level interaction demands a grid pattern.

**Dialogs:** Use when interrupting the workflow is justified. Explain the purpose, support keyboard interaction and dismissal, manage focus, and restore focus appropriately [8]. Long multistep tasks often deserve a separate page. A blocking dialog should not be used just to show routine success.

**Toasts:** Use for lightweight confirmations and supplementary feedback. For critical failures, important receipts, and recoverable actions, provide durable feedback in context. An auto-dismiss message should never be the sole way to access necessary information.

### 7.2 State matrix for every interactive component

| State | Design requirement | Behaviour requirement |
|---|---|---|
| Default | Clear role and visible label where needed | Action is available and correct |
| Hover | Modest, meaningful change | Only on capable pointers; no exclusive information |
| Focus-visible | Clear, sufficiently visible indicator | Keyboard operation matches pattern |
| Pressed | Immediate visual acknowledgement | Avoid accidental double operation |
| Selected/checked | Clearly distinguished beyond colour alone | Accessible state matches actual value |
| Disabled | Understandable unavailable state | Explain prerequisites when not obvious |
| Loading | Progress or pending indication | Prevent conflicting requests, preserve user context |
| Error | Visible, specific, associated message | Preserve input and provide next step |
| Success | Appropriate confirmation | Reflect persisted result, not just local intent |
| Read-only | Distinct from editable controls | Content remains available to read/copy as appropriate |

Do not treat a pointer hover as the primary affordance. On mobile, there is no persistent hover. Test keyboard focus, touch, mouse, screen readers, slow requests and repeated clicks.

### 7.3 Motion and microinteractions

Motion can clarify relationships and provide immediate feedback. It can show a panel entering from its origin, a disclosure expanding or a selection changing. It becomes a tell when every section scrolls in with staggered animations, every button scales, or every click launches confetti.

Illustrative timing ranges for a restrained system: 100–150ms for short feedback, 150–250ms for common transitions, and 250–400ms for larger spatial changes. Tune by perceived responsiveness, distance, device and task; these are not universal rules. Avoid animating large layout-affecting properties unnecessarily, and never delay interaction just to finish an animation.

Respect `prefers-reduced-motion`. Remove nonessential movement, parallax and looping decoration. Provide applicable controls for moving content and avoid flashing content that violates accessibility criteria [7]. Progress indication should remain understandable even with reduced animation.

### 7.4 The small details that matter

Professional craft is often visible in ordinary screens: correctly aligned icons, a predictable scrollbar, consistent button heights, readable disabled states, no jitter on changing numbers, stable image crops, sensible keyboard order, and controls that remain usable when an error appears. Spend more review time on these details than adding decorative animation to a hero.

---

## 8. UX research and information architecture

### 8.1 Begin with user needs, not imagined personas

Identify the users, their actual goals, contexts, constraints and pain points. Use available interviews, support requests, analytics, search terms, observation, existing workflow documents and domain expertise. Do not invent user research or present simulated personas as validated evidence.

For each audience, capture:

| Field | Example (hypothetical conference administrator) |
|---|---|
| Goal | Assign unallocated delegates before registration closes |
| Trigger | New schools submit updated attendee lists |
| Environment | Laptop, often interrupted, sometimes weak Wi-Fi |
| Current workaround | Multiple spreadsheets and manual cross-checking |
| Information needed | Delegate, school, availability, committee capacity |
| Risks | Duplicate assignment, wrong committee, lost changes |
| Success | Correct assignments saved with a reliable audit trail |
| Evidence status | Assumption until checked with actual administrators |

Write jobs or task statements in the user's language. Prioritize by frequency, importance, consequence of failure and business impact, not which feature is easiest to build. USWDS emphasizes real user needs and inclusive design [16]; NN/G recommends embedding relevant UX knowledge into the context used by AI systems [4].

### 8.2 Build a content and domain model

Identify entities, their relationships, ownership, attributes, lifecycle and permissions. This informs navigation and screen structure. A conference has workshops, schedules, rooms, participants and roles. A student practice product has questions, topics, attempts, solutions and reviews. The UI must communicate these actual relationships.

A domain model also exposes missing UX requirements: Can a workshop be cancelled? Can a delegate change committee after approval? Can an attempt be resumed? Who can see a solution before submitting? These are product questions, not visual styling tasks.

### 8.3 Information architecture

Organize pages by user tasks and mental models rather than copying the database schema or developer modules. Use recognizable labels. A navigation section called `Resources` may be too broad if users are looking for `Past papers`, `Formula sheets` and `Worked solutions` separately.

Create a sitemap, then test findability. Card sorting can help investigate how people group information; tree testing can help assess navigation labels and structure. Use actual user tasks and avoid leading prompts. Treat results as evidence about the participants and scenario, not universal truth.

Example:

```text
Public site
  Home
  How it works
  Problem archive
  About
  Sign in

Signed-in learning app
  Today
  Practice
    Browse by topic
    Saved questions
  Review
  Progress
  Settings
```

Avoid unnecessary navigation items such as `Overview`, `Insights`, `Analytics`, `Reports` and `Dashboard` unless their differences are meaningful to users. Keep information accessible through logical routes, not exclusively through nested popovers or command palettes.

### 8.4 Create testable hypotheses

- Assumption: Students struggle to find the next exercise.
- Hypothesis: Putting the next exercise at the top of the signed-in home page will reduce the time needed to begin.
- Measurement: Unaided task completion, time to start, incorrect clicks, user confidence and return behaviour.
- Validation: Test with representative users, then compare appropriately instrumented production outcomes if available.

A confident agent can invent a plausible explanation for any design choice. A skilled process makes the explanation testable and is willing to change the design when evidence contradicts it.

---

## 9. Journeys, navigation and workflow design

### 9.1 Design the entire task, not isolated screens

Map the trigger, entry point, required information, decision points, actions, feedback, recovery and outcome. Include alternate entry points such as direct links, email notifications, refresh and returning after an interruption.

Example workflow:

```text
Open assignment queue
  → Filter unassigned delegates
  → Select delegate(s)
  → Choose valid committee and country
  → Review conflicts if any
  → Confirm assignment
  → Receive persisted result
  → Continue with remaining queue
```

The failure paths matter equally: conflicting assignment, network failure, outdated data, missing permissions, invalid selection, partial bulk success and cancellation before commit. A design that only shows the success path is a prototype, not a complete product.

### 9.2 Navigation rules

- Provide clear current location and selected navigation states.
- Use labels that match user tasks. Place frequently needed destinations predictably.
- Ensure browser Back and Forward work for navigable views; avoid treating every view as an opaque modal state.
- Support direct URLs to meaningful pages or records when safe and appropriate.
- Preserve filters and sorting through navigation where users expect it; URL parameters can help with shareable views, but do not put secrets or sensitive data in URLs.
- Preserve scroll or selection where return behaviour benefits the workflow.
- Provide a visible way out of immersive flows, drawers and dialogs.
- Use breadcrumbs for hierarchical context where helpful, not everywhere by habit.
- Use a command palette or shortcuts as accelerators, not the only method to reach functionality.

### 9.3 Search, filtering and sorting

Search is not a decorative input. Determine which entities are searchable, which fields are included, how results are ranked, and what happens with partial queries, misspellings and no matches. Provide clear query scope. Consider debouncing and cancellation of stale requests so earlier results cannot overwrite later ones.

Show active filters, allow individual removal and provide a clear reset. A filter should correspond to actual data and user needs. Show useful result counts when available, including scope. Sorting must be predictable, stable and consistently indicated. Avoid resetting the whole page after a minor filter change.

For large collections, consider pagination, cursor navigation or virtualization based on tasks and technical constraints. Infinite scroll can make orientation, footer access and returning to items difficult. Provide a deliberate way to recover context; do not make it the default for administrative work queues.

### 9.4 Reduce unnecessary interaction cost

Do not treat fewer clicks as the only goal. A useful confirmation can prevent a costly mistake. A well-structured multi-step flow may be easier than a crowded form. Optimize decision effort, clarity, error probability and total task time. Baymard's checkout research finds that unnecessary form fields can matter more than the number of checkout steps [13]; this is specifically evidence from commerce and should not be generalized mechanically to every application.

For repeated operations, support bulk actions, safe defaults, keyboard shortcuts, and predictable focus after completion. For first-time tasks, show enough guidance to understand the next action without burying the interface in onboarding overlays.

### 9.5 Preserve user control

Do not force account creation when it is unnecessary. Do not trick users into paid plans, subscription renewals, notifications or data collection. Make cancellation and deletion clear and proportionate. Avoid misleading scarcity, countdowns, consent buttons with unequal clarity and preselected optional purchases. Transparent UX is part of professional product quality.

---

## 10. State design and real-world behaviour

### 10.1 Build an explicit screen-state inventory

| State | Expected design | Example copy (illustrative) |
|---|---|---|
| Initial loading | Stable structure, accessible busy status | Loading assignments… |
| Background refresh | Preserve existing content; indicate refresh unobtrusively | Updating results… |
| First-use empty | Explain purpose and meaningful next action | No workshops yet. Create your first workshop. |
| Filtered empty | Preserve filter context; offer reset | No workshops match these filters. Clear filters. |
| No search results | Show query and recovery options | No results for “mechanics”. Try a broader term. |
| Partial data | Identify missing parts; show available content | Attendance is unavailable. Registration data is up to date. |
| Stale data | Communicate last known update and limits | Last synced at 10:42. Refresh to check for changes. |
| Offline | Show what remains usable; queue only if implemented | You're offline. You can read saved problems. |
| Permission denied | Explain access constraint without leaking data | You don't have access to edit this workshop. |
| Validation error | Explain what needs correcting | Enter a room capacity greater than zero. |
| Request failure | Preserve work; explain retry options | Couldn't save. Your changes are still here. |
| Conflict | Explain competing change; offer resolution | This record changed since you opened it. Review the latest version. |
| Partial bulk success | Show per-item results and safe retry | 18 assignments saved. 2 need attention. |
| Success | Update relevant UI and provide meaningful confirmation | 20 assignments saved. |
| Deleted/not found | Explain that item is unavailable; provide safe return | This workshop is no longer available. Return to the schedule. |

The exact message must match actual system behaviour. Do not claim that drafts are preserved, actions are queued, or a save succeeded unless the implementation supports that statement.

### 10.2 Loading and responsiveness

Avoid using skeleton screens mechanically. They can be helpful when the structure is known and loading is short, but misleading skeletons or perpetual shimmer make the experience worse. Use stable layout placeholders, a simple status for unknown structures, and meaningful progress indicators for operations where progress can genuinely be estimated.

Distinguish initial loading from background updates. When changing a filter, retaining previous results with an appropriate pending indication may be less disruptive than clearing the entire screen. Do not display outdated results as if they are new.

### 10.3 Save semantics and optimistic UI

Optimistic updates are useful for reversible, low-risk actions when failures can be detected and rolled back. High-stakes actions require confirmation from the server before reporting completion. A submitted payment, published announcement, irreversible deletion or bulk operation must not be treated as complete merely because a button was clicked.

Prevent unintended duplicate submissions; use appropriate backend idempotency or concurrency control where needed. On failure, keep input, explain the issue and provide safe retry. Communicate the difference between saved draft, saving, saved, failed and published. Do not implement an inert success toast to simulate a backend.

### 10.4 Destructive actions and recovery

For low-risk reversible actions, an Undo option can be more efficient than repeated confirmation dialogs. For irreversible or high-impact actions, identify the object, scope and consequences before confirmation. Provide a visible safe exit and avoid manipulative action placement.

If undo is offered, implement the actual restoration and expiry behaviour. If deletion is soft, say so accurately. Consider data retention, audit logs, permissions and conflict handling at the service level; the UI cannot guarantee safety by itself.

### 10.5 Realistic data stress tests

Test at least zero records, one record, typical volume, a very large collection, long names, duplicated names, missing optional fields, Unicode and RTL content, large numbers, dates across time zones, invalid data, slow requests and expired sessions. A website that works only for six evenly sized sample cards is not finished.

---

## 11. Forms, authentication and trust

### 11.1 Design forms from the information needed

Ask only for data necessary to the task. Choose a sensible order. Group related fields, explain unusual requests and distinguish optional fields clearly. For public or complex forms, a single-column layout often avoids ambiguous reading order; compact multi-column arrangements can be appropriate for related, familiar fields in expert tools. Baymard's findings on checkout fields and multicolumn forms provide useful evidence in that context [13].

Use proper input types, `autocomplete` tokens, `inputmode` as appropriate, labels, fieldsets and legends for grouped controls. Accept sensible formatting variations where possible. Avoid rigid phone formats, name assumptions, or a mandatory address format incompatible with the user's country. Do not rely solely on client-side validation; validate and authorize on the server too.

### 11.2 Validation and errors

Explain requirements before entry when needed. Validate at a useful moment rather than displaying errors as the user types an incomplete valid value. For longer forms, show an error summary when appropriate and link errors to their respective fields. Associate inline errors programmatically with inputs. Move focus intentionally rather than stealing it while someone is typing. GOV.UK provides detailed form and error guidance [11–12].

Bad: `Invalid input.`  
Better: `Enter a date in the format DD/MM/YYYY, such as 09/10/2026.`

Bad: `Submission failed.`  
Better: `Couldn't submit your registration. Your answers are still here. Try again.` (only if answers really are preserved).

### 11.3 Authentication, onboarding and permissions

Authentication should serve the user's task, not interrupt it unnecessarily. Support password managers, autofill and paste. Provide accessible alternatives when authentication includes a cognitive test, subject to WCAG 2.2 criterion details [7]. Clearly distinguish sign in, account creation, recovery and verification. Explain session expiry and preserve work securely where feasible.

Onboarding should get the user to a meaningful outcome. Do not require a seven-step survey to personalize a simple tool unless those details are genuinely essential. Prefer contextual guidance over mandatory tours. Show optional setup progress where useful and allow skipping optional steps.

Treat permission failures as expected states. Communicate why an operation is unavailable if safe to do so, and how access can be requested if supported. Server-side authorization remains mandatory; hiding a button is not a security control.

### 11.4 Trust signals must be verifiable

Show accurate contact details, organization identity, relevant policy links, transparent prices and terms, genuine support options, and clear data handling information. Do not display fabricated verification, testimonials, compliance claims, encrypted badges or partner logos. No visual polish compensates for a misleading proposition.

For payment or sensitive flows, explain charges, renewal conditions, refund rules and what happens next before commitment. Do not imply specific legal compliance solely because a UI follows design guidance. Review applicable jurisdictional and product-specific requirements separately.

---

## 12. Responsive design and accessibility

### 12.1 Responsive means more than stacked columns

Design layouts based on available space and user tasks rather than a single desktop screenshot. Decide what happens to navigation, reading order, actions, tables, filters, dialogs and media as the viewport changes. Use content-driven breakpoints and component-level container queries when suitable. Keep DOM order logical; visual rearrangement must not create confusing keyboard or screen-reader order.

A sensible test matrix includes widths of 320, 360, 390, 768, 1024, 1280 and 1440 CSS pixels, plus intermediate widths, short landscape screens, touch and keyboard input. These are test points, not required breakpoints. Verify mobile Safari and a Chromium browser, and Firefox where relevant. Test zoom and text enlargement separately.

| Desktop pattern | Responsive response |
|---|---|
| Persistent sidebar | Accessible drawer or appropriate compact navigation; preserve current location |
| Wide data table | Prioritized columns, accessible horizontal scrolling, or a task-specific alternative |
| Split detail view | Dedicated detail page or focused view with clear return and state preservation |
| Filter toolbar | Compact controls or filter sheet with applied count, reset and clear confirmation if needed |
| Hover-only actions | Visible or otherwise discoverable touch-accessible actions |
| Fixed footer action | Respect safe areas, software keyboard and unobscured content/focus |
| Multi-column form | Logical single-column order when space is limited |
| Long hero headline | Controlled natural wrapping and usable action placement |

Do not solve every mobile issue by hiding features. Preserve access to essential tasks. If an expert desktop workflow genuinely cannot be fully supported on a phone, communicate the limitation honestly and provide a meaningful alternative where possible.

### 12.2 WCAG 2.2 AA baseline

WCAG 2.2 is the normative reference [7]. The following is a practical subset, not a complete conformance checklist. Evaluate the full set of applicable Level A and AA criteria, complete pages and relevant processes before claiming conformance.

| Topic | Requirement or key criterion |
|---|---|
| Text contrast | 4.5:1 for normal text; 3:1 for large text, with criterion exceptions (1.4.3) |
| Non-text contrast | Generally 3:1 for required visual information identifying UI components/states and graphical objects against adjacent colours, with exceptions (1.4.11) |
| Colour | Colour is not the sole visual means of conveying essential information (1.4.1) |
| Text resize | Text can be resized up to 200% without loss of content or functionality, subject to criterion exceptions (1.4.4) |
| Reflow | No two-dimensional scrolling for ordinary content at equivalent 320 CSS px width (vertical scrolling) or 256 CSS px height (horizontal scrolling), except content requiring two-dimensional layout (1.4.10) |
| Text spacing | No loss when prescribed line, paragraph, letter and word spacing overrides are applied (1.4.12) |
| Keyboard | All functionality keyboard-operable except specific path-dependent input, with no keyboard traps (2.1.1–2.1.2) |
| Focus | Visible focus (2.4.7) and focused element not entirely obscured by author-created content (2.4.11 AA) |
| Pointer targets | At least 24×24 CSS px or meet a specified exception, including qualifying spacing (2.5.8 AA) |
| Dragging | Provide a single-pointer alternative to dragging unless an exception applies (2.5.7 AA) |
| Input errors | Identify detected errors in text and provide suggestions where required (3.3.1, 3.3.3) |
| Repeated entry | Avoid requiring redundant information in the same process except specified exceptions (3.3.7 A) |
| Authentication | No required cognitive function test unless an exception or permitted alternative applies (3.3.8 AA) |
| Status messages | Programmatically determinable status feedback without unnecessary focus changes (4.1.3 AA) |

For touch comfort, consider larger targets, often around 44–48 CSS px for important controls. That is a design target here, not a blanket WCAG AA minimum. WCAG 2.5.5 (AAA) defines a 44×44 CSS px target with exceptions. WCAG 2.4.13 Focus Appearance is AAA; do not confuse it with the AA focus requirements. Aim to exceed minimums where appropriate.

### 12.3 Semantic implementation

Prefer native HTML elements when they provide the needed behaviour. Use buttons for commands, anchors for navigation, labels for inputs, tables for tabular data and headings for document structure. Use landmark regions to support navigation. Provide a skip link where repeated navigation warrants it. Avoid unnecessary ARIA roles that override correct native semantics.

For custom controls, consult WAI-ARIA Authoring Practices [8], including keyboard interaction and focus management. APG is informative guidance, not an independent conformance certificate. Test with real browser and assistive-technology combinations; sample patterns are not a guarantee that a customized implementation works.

A modal needs an accessible name, sensible initial focus, modal focus behaviour, supported dismissal, and appropriate focus restoration. A tabs widget needs correct selection state and keyboard operation. A combobox needs coherent keyboard interaction, announced results and state. Do not add `role="button"` to a div and assume this implements a button.

### 12.4 Manual accessibility checks

1. Navigate an entire key task using only keyboard. Check logical focus order, visible focus, shortcuts, overlays and escape routes.
2. Test with a screen reader such as VoiceOver or NVDA in a relevant browser. Verify names, roles, states, headings, table associations, alerts and dynamic updates.
3. Test zoom, reflow, enlarged text and text-spacing overrides. Do not disable user zoom.
4. Check contrast in every meaningful theme and state, including image overlays and gradient backgrounds.
5. Test reduced motion, forced-colours/high-contrast behaviour where relevant, touch target spacing and drag alternatives.
6. Inspect informative images, charts, diagrams, captions and alternative representations.
7. Run automated accessibility checks, then manually evaluate issues automation cannot detect.

Automated tools such as axe can detect some failures, not certify usability or conformance. Include users with disabilities in evaluation when possible. Accessibility is a design and engineering concern, not a final decorative adjustment.

### 12.5 Localization and internationalization

Use locale-aware formatting for numbers, dates, currencies and time zones. Avoid putting critical text inside images. Plan for text expansion, different word lengths and writing directions. Set correct document language and direction; use CSS logical properties such as `margin-inline-start`. Test mixed-direction text in names and identifiers. Mirror directional icons only where their meaning calls for it. Avoid assuming every user has a first/last name, a Western address, or a single language preference.

---

## 13. Performance and perceived quality

A visually polished site that freezes, jumps or loads slowly feels unfinished. Performance is part of UX. Core Web Vitals guidance [10] defines good thresholds evaluated at the 75th percentile of page visits, typically assessed separately for mobile and desktop in field data:

| Metric | Good threshold | User-facing concern |
|---|---:|---|
| Largest Contentful Paint (LCP) | ≤ 2.5 s | When the main visible content appears |
| Interaction to Next Paint (INP) | ≤ 200 ms | Responsiveness to interactions |
| Cumulative Layout Shift (CLS) | ≤ 0.1 | Visual stability |

A new site may not have enough field data. In that case, use lab tests, instrumentation and real-device testing while acknowledging the gap. A Lighthouse performance score does not establish field Core Web Vitals or accessibility conformance. INP is a field-oriented metric; use appropriate interaction measurements and lab diagnostics rather than claiming a single Lighthouse navigation run proves INP.

### 13.1 Practical implementation

- Serve correctly sized modern image formats where supported; set dimensions/aspect ratio; prioritize the actual LCP image and avoid lazy-loading it by default.
- Lazy-load below-the-fold images and genuinely noncritical components where useful.
- Minimize render-blocking resources, unnecessary third-party scripts, excessive hydration and huge JavaScript bundles. Prefer architecture that fits the task rather than a framework for its own sake.
- Subset and optimize web fonts; use sensible fallback metrics and loading strategies. Preload only resources that truly need it.
- Avoid expensive continuous blur, parallax, particle systems and unnecessary animation libraries. Test on ordinary hardware, not only a developer's laptop.
- Cache appropriately; avoid redundant requests; handle stale data explicitly. Cancel obsolete searches or requests and design for slow connectivity.
- Reserve layout space for loading media, banners and asynchronously populated regions.
- Use performance profiling to identify main-thread work during real interactions and optimize expensive lists, charts and calculations.

### 13.2 Budget by route

Set explicit, project-specific budgets for initial transfer size, JavaScript, image weight, requests, and interaction responsiveness. A static brochure and a complex data application have different requirements. Record baseline and regression thresholds, test production builds, and investigate trade-offs rather than relying on arbitrary universal byte limits.

---

## 14. Design systems and implementation

### 14.1 Libraries are tools, not identities

Tailwind, shadcn/ui, Radix, React Aria, native elements and other libraries can be appropriate. They do not inherently create generic output. Preserve tested primitives and behaviour while configuring the visual system and composing components around actual workflows. Do not discard accessible components merely to create a visually unusual version.

A design system should contain foundations, component roles, interaction patterns and usage guidance. Tokens alone are insufficient. The USWDS distinction between components and task-oriented patterns is useful here [16].

### 14.2 Token architecture

Use three levels where useful: primitive values, semantic roles and component-specific aliases. Avoid hard-coded hex values and ad hoc spacing on each page. Define themes through semantic roles rather than duplicating every selector. Use intentional exceptions where the design requires them.

Illustrative CSS (not a universal theme; verify contrast and component states in context):

```css
:root {
  --font-body: system-ui, sans-serif;
  --font-display: Georgia, serif;
  --canvas: #f7f7f4;
  --surface: #ffffff;
  --text: #202723;
  --text-secondary: #4e5b53;
  --border: #c9d0cb;
  --control-border: #78877d;
  --accent: #245b43;
  --on-accent: #ffffff;
  --focus: #174e98;
  --danger: #a02730;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --radius-control: 0.375rem;
  --radius-panel: 0.625rem;
  --radius-pill: 999px;
  --reading-width: 68ch;
  --page-gutter: clamp(1rem, 3vw, 2.5rem);
  --motion-fast: 120ms;
  --motion-normal: 200ms;
}

body {
  margin: 0;
  color: var(--text);
  background: var(--canvas);
  font: 1rem/1.55 var(--font-body);
}

.prose { max-inline-size: var(--reading-width); }

:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
}

.button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: 2.75rem;
  padding-inline: var(--space-4);
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  color: var(--on-accent);
  background: var(--accent);
  font: inherit;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .decorative-animation { animation: none; }
  .animated-transition { transition: none; }
}
```

This snippet demonstrates token roles, logical properties and focus styling, not a finished button system. Add and test hover, active, disabled, loading and theme states. The border intended for subtle dividers is not automatically appropriate as a required input boundary. Verify actual contrast ratios, focus visibility against all surfaces, and browser behaviour. Do not reuse this palette across unrelated projects simply because it appears here.

### 14.3 Components, patterns and documentation

For each reusable component, specify intent, anatomy, semantic implementation, variants, size, states, accessibility, responsive rules, content constraints and examples of inappropriate use. For task patterns, specify the sequence, data and permissions, transitions, error recovery and success outcome.

Keep a component gallery or Storybook where appropriate. Show states with realistic content, not only the default story. Prefer shared primitives to duplicated one-off variants. Document exceptions and migrate old styles gradually rather than silently breaking an existing system.

### 14.4 Maintainability review

Look for repeated markup, incompatible variants, arbitrary spacing classes, duplicated theme values, inconsistent icons and conflicting CSS specificity. Consolidate where it improves the system, but do not abstract components prematurely if their semantics or behaviour differ. Separate visual consistency from functional identity: a destructive button and a navigation link can look related but should retain correct semantics.

---

## 15. Patterns by website category

The most effective design for one category may be a poor choice for another. These recommendations are starting points to adapt to research and product constraints.

| Category | Primary design question | Useful patterns | Common generic AI failure |
|---|---|---|---|
| SaaS marketing | What does the product do, for whom, and why choose it? | Specific proposition, actual product walkthrough, verified proof, clear pricing | Interchangeable hero, feature cards, fictional testimonials |
| SaaS application | What is the next task and how can users complete it efficiently? | Task-first workspace, compact navigation, contextual actions, state coverage | Marketing-style welcome dashboard and excessive cards |
| Portfolio | What is distinctive about the person's work? | Carefully selected projects, editorial case studies, evidence of role and process | Animated skill icons, percentages of proficiency, generic project grids |
| Editorial/publication | How can readers discover, understand and navigate content? | Strong typographic rhythm, useful categories, dates, reading column | Every article becomes a colourful card, weak reading experience |
| E-commerce | Can people find, compare and buy appropriate products with confidence? | Real product photography, meaningful filters, total cost, checkout recovery | Generic merchandising, hidden costs, unnecessary signup |
| Education | Can learners locate, understand, practise and review material? | Readable lessons, meaningful progress, accessible diagrams, feedback | Gamified decoration without supporting learning |
| Data/analytics | What question should the data answer? | Clear units, date scopes, comparison, drill-down, table alternatives | Decorative charts, arbitrary KPIs, invented trends |
| Public service | Can a broad audience complete a necessary task correctly? | Plain language, accessible forms, eligibility and confirmation | Stylish but opaque navigation, promotional distractions |
| Event/conference | Can attendees find practical details, and organizers operate efficiently? | Schedule, location, roles, searchable records and actionable status | Generic event countdown, overly elaborate attendee/admin shell |

### 15.1 Landing pages

A landing page should communicate a differentiated proposition. Start with what the intended visitor needs to know, then order evidence and detail around their decision. A possible sequence is: clear proposition → actual demonstration → relevant benefits with evidence → limitations or pricing → next action. This is not a universal template. Some visitors need pricing immediately; some need a portfolio or sample output before any claims.

Use one clear primary conversion objective per relevant context, with a lower-commitment alternative where useful. Avoid repeated copy, fake social proof, excessive CTA repetitions, generic FAQ filler and sections included just because starter kits have them. A short, specific page can outperform a long, repetitive one; validate through actual outcomes, not aesthetic preference alone.

### 15.2 Dashboards and administration

Begin from questions and decisions rather than KPI widgets. If the user primarily needs to approve records, show the queue. A summary of counts may help prioritize work, but only if actionable. Separate totals, percentages and changes; show date range, comparison period, units, denominator and data freshness. Do not use green to imply positive outcomes when higher values are undesirable.

Use charts suited to the question: lines for continuous trends, bars for categorical comparisons, and tables for exact values. Include accessible summaries or underlying data. Avoid dual-axis ambiguity, unjustified truncated baselines for bars, decorative gradients on data and misleading percentage changes from small denominators. Use annotations to explain known events, not invented causes.

For large operational tools, design role-specific views, search, keyboard shortcuts, stable filtering, bulk actions, conflict handling, audit history and contextual detail. A sidebar is only one possible navigation model. Evaluate it against the actual number and hierarchy of destinations.

### 15.3 Editorial and learning experiences

Make the reading experience itself excellent: heading structure, readable line lengths, paragraph rhythm, accurate captions, citation links, code blocks, accessible equations and diagrams. Do not surround every paragraph with a card. Use callouts sparingly for genuinely exceptional or consequential information. Let the content create visual variety.

Learning products should distinguish activity from learning outcomes. A progress streak may support motivation, but it does not establish understanding. Design for practice, feedback, revision, error recovery, and return to unfinished work. Ensure learners can access explanations at the right point in the task. Provide accessible nonvisual alternatives for meaningful diagrams.

### 15.4 Commerce and transactional services

Lead with information that reduces uncertainty: relevant specifications, real imagery, availability, delivery information, return policy and total price. Maintain cart state and handle stock changes, payment failures, address issues and successful order confirmation. If guest checkout is appropriate, make it discoverable. Do not use misleading urgency, forced upsells or confusing consent. Baymard's extensive commerce research is a useful specialist source [13].

---

## 16. Worked redesign examples

All examples in this section are hypothetical designs, not claims about live products or tested results. They demonstrate the reasoning behind different choices.

### 16.1 Example A: Physics practice landing page

**Generic version**

```text
[Logo]       Features  About  Pricing       [Get started]

                    [✨ AI-powered learning]
             Unlock your physics potential
           A revolutionary learning experience
                [Get started] [Learn more]
              (purple gradient and glowing blobs)

       [icon card]   [icon card]   [icon card]
        Smart study   Track goals   Go further

             [fictional review cards]
```

Problems: proposition is vague; nothing establishes the question difficulty, learning method, cadence or source; hero decoration takes priority over actual content; proof is invented; three features lack evidence.

**Task- and content-led version**

```text
Physics practice       Problem archive       How it works       Sign in

One challenging problem                     THIS WEEK'S PROBLEM
Every week.                                 Mechanics · Intermediate
                                            ┌─────────────────────────┐
Build mathematical reasoning through        │  Actual problem diagram │
carefully selected physics problems.        └─────────────────────────┘
                                            A bead moves along ...
[Try this week's problem]                   [Read full question →]
Browse the archive

────────────────────────────────────────────────────────────────────
How practice works
01  Attempt independently        02  Study the reasoning
03  Revisit difficult problems   [See a worked example]

Topics                                 Recent problems
Mechanics / Waves / Fields / ...       Topic · difficulty · source
```

Proposed visual identity: a precise scientific editorial style, readable mathematical text, restrained colour, original diagrams and clear source attribution. The real weekly problem becomes the visual anchor. Use actual supported cadence and features; do not claim curated content or adaptive scheduling if absent.

On mobile, ensure the main CTA and sample problem remain visible in a logical order. Keep diagrams responsive and provide accessible equivalents. For a signed-in student, replace acquisition content with the next relevant task. Test whether a new visitor can explain the service and begin a problem without assistance.

### 16.2 Example B: Conference administration dashboard

**Generic version**

```text
┌──────────────────────────────────────────────────────────────────┐
│ Welcome back, Admin!                           [✨ New conference] │
│ Here's what's happening across your conferences.                │
│ [Total delegates] [Total schools] [Total committees] [Growth]    │
│ [Pie chart]                  [Decorative line chart]              │
│ [Quick action] [Quick action] [Quick action]                      │
│ Recent activity                                                  │
└──────────────────────────────────────────────────────────────────┘
```

Problems: generic metrics take priority; the user cannot immediately see what needs intervention; growth has unclear meaning; common tasks are scattered across large surfaces; real operational constraints are not represented.

**Work-queue-first version**

```text
Conference A / Operations                   Last synced 10:42 [↻]
────────────────────────────────────────────────────────────────────
Navigation       Delegates                           [Import] [Add]
Overview         All 386   Unassigned 24   Conflicts 3
Delegates        [Search names or schools] [Committee ▾] [Filters]
Committees       ──────────────────────────────────────────────────
Schedule         □ Name              School      Committee   Status
Approvals        □ Amina Hassan      School A    —           Pending
Reports          □ Omar Ali          School B    GA1         Conflict
Settings         □ ...
                 ──────────────────────────────────────────────────
                 2 selected    [Assign committee] [Clear selection]
                 1–50 of 386                         [Previous][Next]
```

The proposed layout makes outstanding work visible. It distinguishes content from navigation, supports filtering, exposes data freshness and gives selected records contextual bulk actions. The figures are fictional and should be replaced with real or explicitly labelled fixture data.

Design implications:

- Sorting and pagination remain stable when an item is edited.
- A detail view retains selected delegate context on return.
- Bulk assignment previews conflicts, supports partial failure, and reports persisted results.
- Keyboard users can reach selection and action controls; touch users have accessible alternatives to hover-only menus.
- Unauthorized users see appropriate restrictions without disclosure of protected data.
- Mobile users can inspect records and perform supported actions without relying on a compressed desktop screenshot.

Test representative tasks: find an unassigned delegate, resolve a conflict, safely assign multiple records, recover from a failed save, and return to the queue without losing filters.

### 16.3 Example C: Product portfolio

Generic portfolio: oversized name, a gradient orb, skill badges, percentage bars claiming 95% proficiency, generic project thumbnails and three repetitive calls to contact the author.

Better: a concise statement of focus; a curated set of actual projects with substantial screenshots; a case study that explains the problem, the person's role, design decisions, constraints and outcomes; a clear path to further work or contact. If metrics are unavailable, describe what was delivered and what remains unverified. Select typography and visual motifs that support the work rather than overshadowing it.

Do not force every project into the same three-card composition. A substantial project may deserve a large case-study feature; smaller experiments may work as concise rows. Keep navigation and media loading straightforward. The personality should come from real work and its presentation.

### 16.4 Example D: Error state in a registration flow

Generic: a red toast reading `Oops! Something went wrong!` after the form clears.

Better: keep the user's answers, focus the relevant error summary when appropriate, associate any field errors with their labels, and show what is needed to recover. If the server is unavailable rather than the user's information being invalid, state that distinction. Ensure retry cannot create duplicate registrations. If recovery or draft persistence is not implemented, do not claim it exists; implement it or communicate the limitation accurately.

This improvement may be invisible in a pristine landing-page screenshot, but it is central to a professionally designed experience.

---

## 17. The AI-assisted design workflow

### 17.1 Phase 0 — Inspect before changing

For an existing application, inspect its current screens, routes, component library, CSS tokens, content, responsive behaviour, backend contracts, accessibility, and user reports. Identify which design decisions are already intentional. Preserve established branding and useful interaction patterns unless the brief calls for changing them. Avoid gratuitous rewrites.

For new products, gather purpose, audience, primary tasks, real data examples, reference sites and constraints. Separate confirmed requirements from assumptions. If clarification is unavailable, make a reversible, clearly labelled assumption rather than inventing research or committing to an irreversible architecture.

### 17.2 Phase 1 — Define the UX architecture

Produce a short design brief, object model, navigation map, top user journeys, success criteria and state inventory. Confirm that the proposed feature solves a meaningful task. Identify risks, permissions, recovery paths and data dependencies. This phase can be compact for small changes; do not turn every button fix into an extensive research project.

### 17.3 Phase 2 — Explore and choose a visual direction

For major design work, compare distinct low-fidelity arrangements before polishing. Describe typography, spacing, surface strategy, imagery, density and accent roles. Choose a direction and explain why it suits the audience. Establish token roles and component variants. Avoid choosing a familiar competitor's appearance solely because it looks modern.

### 17.4 Phase 3 — Design representative screens and states

Build the most meaningful task first, not just the public landing page. Use realistic data with varied lengths and values. Include empty, error, loading and small-screen versions. Check whether the chosen visual language works for both ideal content and ordinary utility screens.

### 17.5 Phase 4 — Implement behaviour before decorative polish

Connect real data, handle permissions, implement navigation and form submissions, preserve state, provide accessible interaction and build recovery paths. Do not ship mock controls masquerading as features. If a feature is intentionally a prototype, label it and keep it separate from production behaviour.

Use the existing stack and primitives where practical. Write regression tests for meaningful workflows, including failure paths. Verify the production build and avoid adding dependencies solely for simple effects.

### 17.6 Phase 5 — Critique the rendered result

Review actual screenshots and interactive behaviour when tooling permits. Inspect multiple viewport sizes, component states, and long data. Do not infer successful visual QA from source code. Separate the critic role from initial generation where useful; ask a second reviewer or an independent critique pass to identify assumptions and missing states rather than simply approve the design.

Useful critique prompts:

- What is the first thing a user notices, and does that match their primary task?
- Which elements could be removed without reducing comprehension or functionality?
- Could this page represent another product by replacing the copy and logo? If so, which decisions need more domain context?
- Where does the layout make information relationships unclear?
- Which interactions are visually ambiguous or unsupported?
- What happens on mobile, keyboard, slow network, missing data or a failed save?
- Are any claims, screenshots, chart values or confirmations misleading?
- Does the interface respect the established design system and actual user vocabulary?

Require evidence for critiques: identify screen, element, state, severity, impact and proposed fix. Avoid vague statements such as `make it more premium` or `add more polish`.

### 17.7 Phase 6 — Test with users and release responsibly

Choose representative tasks, present realistic scenarios without telling users which controls to click, and observe whether they complete them. NN/G's usability testing guidance covers task scenarios and evaluation [6]. Small qualitative rounds can uncover important issues, but do not infer statistically reliable population rates from a handful of participants. Include relevant accessibility needs and user groups. Fix serious issues and retest.

Track suitable outcomes after release: task completion, time, error/retry rates, abandonment, search success, support requests, and perceived ease. Interpret analytics in context. A change in conversion does not automatically establish causation; consider experiment design, sample size, seasonality, traffic mix and guardrail metrics. Avoid collecting unnecessary personal data.

### 17.8 Phase 7 — Report limitations honestly

Provide a list of screens and states actually reviewed, tests run and results, unresolved issues, assumptions and areas not verified. Clearly distinguish automated tests, manual inspection and real-user research. Do not claim accessibility compliance, browser validation or user approval without the evidence required for those claims.

---

## 18. Repository-ready design instructions

The following template can be adapted into a project's `DESIGN.md`. The guide you are reading is a general reference; each repository should have a shorter, specific source of truth. Add a pointer in `AGENTS.md`, `CLAUDE.md` or the relevant agent configuration so the tool actually reads it. Do not assume any filename is automatically loaded by every coding agent.

### 18.1 Project-specific DESIGN.md template

```markdown
# Project design contract

## Product context
- Product and purpose: [specific description]
- Primary audiences: [actual groups and evidence]
- Top tasks: [ordered list]
- Context of use: [device, environment, frequency, constraints]
- Confirmed requirements: [list]
- Assumptions requiring validation: [list]
- Accessibility baseline: WCAG 2.2 AA, subject to applicable requirements

## Design direction
- Visual thesis: [one sentence]
- Brand characteristics: [three specific qualities and their implications]
- Reference principles: [source and what to learn, not copy]
- Signature elements: [domain-specific content, typography, imagery]
- Avoid: [project-specific recurring failure patterns]

## Foundations
- Font families and actual type roles: [tokens]
- Palette and semantic roles: [tokens and theme mappings]
- Spacing, gutters, reading width: [tokens]
- Control and surface radius, elevation: [tokens]
- Layout/density rules by page type: [rules]
- Icon family and usage: [rules]
- Motion and reduced motion: [rules]

## Information architecture and patterns
- Routes and navigation model: [map]
- User vocabulary and domain objects: [definitions]
- Primary workflows: [steps and alternatives]
- Search, filters, selection, back navigation: [rules]
- Permissions and destructive actions: [rules]
- Loading, empty, error, offline, conflict, success: [state contracts]
- Mobile and large-screen behaviour: [rules]

## Components
- Existing primitives and approved variants: [locations]
- Button, form, modal, table, navigation, feedback patterns: [rules]
- Keyboard and assistive technology expectations: [tests]
- Content and localization requirements: [rules]

## Validation
- Key tasks and expected outcomes: [list]
- Browser/viewport/state matrix: [list]
- Performance budgets and baseline: [values]
- Required automated and manual checks: [commands and procedures]
- Known limitations: [list]
```

### 18.2 Reusable coding agent instruction

Copy the following into a task prompt or adapt it into project instructions. It is designed to prevent arbitrary aesthetic overrides while requiring genuine UX implementation.

```text
Act as a senior product designer and frontend engineer. Implement a
production-quality interface that fits this product's audience, tasks,
content and existing identity. Read the project's design contract and
current implementation before changing visual or interaction behaviour.

Do not use generic visual defaults merely to make the result look modern.
Avoid unmotivated gradient heroes, pill labels, decorative icon tiles,
identical card grids, nested panels, vague marketing copy, excessive
rounding, gratuitous motion and arbitrary dashboard metrics. These are
review triggers, not bans: retain any pattern that is justified by user
needs, brand, hierarchy or interaction semantics.

Prioritize task success, truthful content, accessibility, predictable
navigation, real functionality and error recovery before decoration.
Use familiar interaction conventions and the existing accessible
primitives. Do not invent customers, statistics, functionality, user
research or successful backend operations.

For substantial new screens, establish the audience, primary task,
information hierarchy, visual thesis, layout, content, state inventory
and responsive behaviour before implementation. Define or reuse semantic
tokens and component variants. Make important actions obvious, remove
unnecessary visual containers, and use appropriate information density.

Implement and review real data, loading, empty, filtered-empty, error,
permission and success states where applicable. Preserve drafts and
navigation context where supported. Ensure controls have real behaviour,
keyboard access, clear names, visible focus, accessible status feedback
and appropriate touch targets. Respect reduced-motion preferences.

Use WCAG 2.2 AA as the accessibility baseline. Assess performance using
appropriate field/lab evidence, and avoid expensive decorative effects.
Review actual rendered screens and representative workflows at multiple
viewport sizes when tools permit. Exercise failure paths, realistic
content and keyboard interaction. Use automated tests plus manual review;
never claim checks you did not run.

When finished, report the design decisions, meaningful trade-offs,
files changed, checks actually performed, results, known limitations
and any assumptions that still require validation.
```

### 18.3 Prompt improvement examples

| Weak prompt | Better prompt |
|---|---|
| Make it look premium | Make the primary work queue easier to scan; reduce unrelated surfaces; preserve existing brand; show action hierarchy and test dense records |
| Use a modern design | Design a calm, editorial reading experience with an explicit type scale, readable mathematics, accessible navigation and responsive diagrams |
| Make it less AI-looking | Audit generic defaults in hierarchy, copy, spacing and surface usage; replace only those that lack purpose; verify full workflows and states |
| Add animations | Use short feedback for selection and meaningful panel transitions; avoid blocking input and respect reduced motion |
| Create a dashboard | Identify which decisions users make daily; propose the relevant metrics with units and scope, queue, search and error states before styling |
| Make it mobile responsive | Define how navigation, table, selection, filters and forms behave on touch and small screens, then test 320–1440px and keyboard use |

### 18.4 Independent design review prompt

```text
Review the rendered interface as a critical UI/UX designer, not as its
implementer. Examine task clarity, visual hierarchy, grouping, typography,
colour, component semantics, responsive behaviour, real data, all relevant
states, accessibility, performance and content truthfulness. Identify
issues with evidence (route, screenshot or reproduction steps), user
impact, severity and a concrete fix. Separate aesthetic preferences from
usability defects and standards failures. Do not reward a design merely
for being unusual, trendy or visually elaborate. Do not report checks
that were not possible. Prioritize the five changes that improve the
experience most, and preserve the parts that already work.
```

---

## 19. Evaluation rubric and release checklist

### 19.1 Suggested scoring rubric

This is an original review heuristic, not a validated measurement instrument or a certification. Adjust weights to the product. Score each dimension from 0 to 4: 0 = absent/broken, 1 = serious problems, 2 = usable but substantial gaps, 3 = coherent and well implemented, 4 = excellent and supported by appropriate evidence. Mark untested areas as not verified, not as passed.

| Dimension | Weight | Questions |
|---|---:|---|
| Task fit and UX architecture | 18 | Does the structure support real high-value tasks and user vocabulary? |
| Functionality and recovery | 17 | Do controls work, data persist correctly, and failures have recovery paths? |
| Accessibility and inclusion | 15 | Are applicable requirements met and representative workflows operable? |
| Hierarchy, layout and density | 12 | Is information easy to locate, compare and interpret? |
| Visual identity and typography | 10 | Is the design coherent and specific rather than generic or gratuitous? |
| Content and trust | 10 | Is copy concrete, truthful and appropriate? |
| Responsive behaviour | 8 | Do essential tasks work across relevant viewports and input modes? |
| Performance and stability | 6 | Is the experience responsive and stable, with suitable evidence? |
| System consistency and maintainability | 4 | Are tokens, components and patterns reusable and coherent? |
| **Total** | **100** | |

Weighted score = sum of `(dimension score / 4) × weight`. If areas are unverified, report coverage separately and do not present a complete score as if all dimensions were assessed. A high aggregate score must never override a critical blocker. For example, an attractive checkout with broken payment confirmation is not releasable.

### 19.2 Severity classification

| Severity | Meaning | Example |
|---|---|---|
| P0 — Critical | Serious harm, misleading outcome, security/privacy exposure or unusable core operation | Payment charged twice; sensitive data exposed; fake success |
| P1 — High | Major task blocked or important accessibility/functionality requirement fails | Keyboard cannot complete registration; form loses entered information |
| P2 — Medium | Significant friction or confusion with workaround | Filters reset after every edit; unclear status; cramped mobile toolbar |
| P3 — Low | Minor polish, consistency or local aesthetic issue | Uneven icon alignment; unnecessary decorative border |

Use context to assign severity. A small visual error in a high-stakes control can be more important than a large visual inconsistency on a marketing page.

### 19.3 Design audit record

```markdown
- Issue ID:
- Route / component / state:
- Evidence (screenshot, recording, test or reproduction):
- Expected behaviour or design rule:
- Observed behaviour:
- User impact:
- Severity:
- Classification: standard / functional / usability / aesthetic / performance
- Proposed fix and trade-off:
- Validation method:
- Status: open / fixed / verified / deferred
```

### 19.4 Visual review checklist

- [ ] The page has a clear purpose and information hierarchy.
- [ ] The visual identity is coherent with actual product content and audience.
- [ ] Typography uses defined roles, readable text and deliberate alignment.
- [ ] Spacing communicates information relationships, not repetitive uniform gaps.
- [ ] Cards, borders, badges, shadows and icons serve a purpose.
- [ ] Colour has semantic roles, suitable contrast and consistent usage.
- [ ] Images, diagrams and screenshots are relevant, truthful and appropriately licensed.
- [ ] Decorative effects do not dominate important content or interaction.
- [ ] Realistic long/short content, missing data and varied imagery fit the design.
- [ ] The design remains coherent on secondary pages, not only the hero.
- [ ] No unmotivated generic pattern or counter-trend survives the critique.

### 19.5 UX and functionality checklist

- [ ] Primary tasks and audience are documented, with assumptions identified.
- [ ] Navigation, terminology, hierarchy and direct links support user mental models.
- [ ] Important actions are clear and genuinely implemented.
- [ ] Browser Back/Forward and refresh behave appropriately.
- [ ] Filters, search, sorting and selection preserve useful context.
- [ ] Forms ask only for relevant information and retain data where supported.
- [ ] Loading, empty, error, conflict, permission and success states are implemented as applicable.
- [ ] Backend outcomes match displayed confirmations and status.
- [ ] Destructive actions, retries and duplicate submissions are handled safely.
- [ ] No fictional proof, misleading claims, dark patterns or inaccessible essential information.
- [ ] Representative user tasks have been tested or remaining research is explicitly documented.

### 19.6 Accessibility, responsiveness and performance checklist

- [ ] Applicable WCAG 2.2 A/AA criteria evaluated; no unsupported compliance claim.
- [ ] Semantic elements, accessible names, heading order and form associations are correct.
- [ ] Keyboard-only tasks, focus management and screen-reader behaviour checked manually.
- [ ] Text/non-text contrast, non-colour cues, targets and drag alternatives checked.
- [ ] Zoom, text spacing, reflow, reduced motion and relevant high-contrast settings tested.
- [ ] Critical routes tested across target viewport sizes and browsers.
- [ ] Touch, landscape, software keyboard and sticky elements behave appropriately.
- [ ] Localization, long text and relevant RTL content tested.
- [ ] Production performance measured with appropriate tooling and field data when available.
- [ ] Image dimensions, font loading and async updates do not introduce avoidable layout shifts.
- [ ] Automated accessibility, unit, integration and end-to-end checks complement manual review.

### 19.7 Implementation and release gate

- [ ] Existing brand and functional behaviour preserved unless change was intentional.
- [ ] Shared tokens, components and documented patterns reused or deliberately extended.
- [ ] Production build and relevant regression tests pass.
- [ ] Actual rendered screens reviewed; evidence recorded where practical.
- [ ] Critical and high-severity core-task defects resolved before normal release.
- [ ] Known limitations and unverified checks disclosed, not silently marked complete.
- [ ] Analytics and monitoring are proportionate, privacy-conscious and relevant.
- [ ] A feedback and iteration process exists after release.

### 19.8 The quick diagnostic

Before approving a screen, ask:

1. What is this screen for, and is that obvious within the first useful interaction?
2. Why does it look this way, specifically for this product?
3. Can users complete their actual tasks, including when something goes wrong?
4. Does it work for people using different devices, input methods and accessibility settings?
5. Is every claim, data value and confirmation grounded in reality?
6. What was actually tested, and what remains an assumption?

If the answer to the second question is merely `it looks modern`, revisit the design direction. If the answers to the other questions are weak, prioritize them before visual polish.

---

## 20. Research and references

Sources consulted via web research on 1 December 2026. The guidance is a synthesis, not a systematic literature review or an original experiment. The examples, suggested token values, scoring weights and agent prompts are original illustrative recommendations, not source-prescribed standards. No website was built or usability-tested as part of preparing this document. Links below lead to the source material; some living pages and repositories may change after the research date.

### AI-generated design and design critique

1. **Anthropic — [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills)** (2025). First-party observations about generic model defaults and examples of design-context guidance. Companion: [official frontend design skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) and [prompting best practices](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-templates-and-variables). These are vendor guidance and examples, not independent benchmarks; some aesthetic instructions are deliberately treated as context-dependent in this guide.
2. **Practitioner commentary on AI visual conventions:** [Falia — How to spot an AI-built website](https://falia.co/en/insights/web-design/spot-ai-built-website/); [Rottoways — Why do all AI websites look the same?](https://rottoways.com/blog/ai-generated-website-looks-generic) (updated November 2026); [BrowserMoon — How to Stop AI-Generated UI Looking Generic](https://www.browsermoon.com/blog/how-to-stop-ai-generated-ui-looking-generic) (October 2026). These provide qualitative observations and examples; they are not validated detection techniques or population prevalence studies.
3. **Nielsen Norman Group — [AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/)** (2025). Examines how generated prototypes can miss important information relationships and context-specific details.
4. **Nielsen Norman Group — [UX-Context Design: Using UX Knowledge to Inform AI-Generated Design](https://www.nngroup.com/articles/ux-context-design/)** (2026). Discusses making relevant user research and design knowledge available during AI generation.
5. **Nielsen Norman Group — [The Custodial Era of UX: Cleaning Up After AI](https://www.nngroup.com/articles/ai-ux-debt/)** (2026); [The Core Skill of Design in the AI Era: Critique](https://www.nngroup.com/articles/ai-era-critique/) (2026). Professional analysis of UX debt, shared context, critique and evaluation.

### Usability and accessibility

6. **Nielsen Norman Group — [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)**; [Usability 101](https://www.nngroup.com/articles/usability-101-introduction-to-usability/); [Usability Testing 101](https://www.nngroup.com/articles/usability-testing-101/); [Turn User Goals into Task Scenarios for Usability Testing](https://www.nngroup.com/articles/task-scenarios-usability-testing/). Foundational evaluation principles and user-testing methods. Heuristics are complementary to, not replacements for, empirical evaluation.
7. **W3C — [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)**; [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/). Normative accessibility criteria and informative explanations. Consult the full standard and applicable exceptions rather than relying exclusively on the subset in section 12.
8. **W3C WAI — [ARIA Authoring Practices Guide: Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)**; [Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/); [Introduction](https://www.w3.org/WAI/ARIA/apg/about/introduction/). Informative implementation guidance on established accessible widget conventions.
9. **GOV.UK Design System — [Layout](https://design-system.service.gov.uk/styles/layout/)**. An example of documented responsive layout and small-screen-first structure.

### Performance, service design and commerce

10. **web.dev — [Web Vitals](https://web.dev/articles/vitals)**; [How the Core Web Vitals metrics thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds). Definitions, measurement guidance and good thresholds.
11. **GOV.UK — [Service Manual: Design](https://www.gov.uk/service-manual/design)**; [Structuring forms](https://www.gov.uk/service-manual/design/form-structure); [Design System: Patterns](https://design-system.service.gov.uk/patterns/). Task-oriented service design and reusable interaction patterns.
12. **GOV.UK — [Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces)**; [Error message component](https://design-system.service.gov.uk/components/error-message/). Plain language, clear field guidance and recoverable validation patterns.
13. **Baymard Institute — [Checkout Optimization: Minimize Form Fields](https://baymard.com/research-articles/checkout-flow-average-form-fields)**; [Avoid Extensive Multicolumn Layouts](https://baymard.com/research-articles/avoid-multi-column-forms); [Checkout UX Best Practices](https://baymard.com/research-articles/current-state-of-checkout-ux). Specialist e-commerce usability research. Apply findings with awareness of the checkout context, not as universal laws for every form.

### Design systems and professional practice

14. **Apple Human Interface Guidelines — [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)**; [Layout](https://developer.apple.com/design/human-interface-guidelines/layout). Guidance on hierarchy, readable typography and adaptation; platform-specific recommendations are not direct web standards.
15. **U.S. Web Design System — [Accessibility](https://designsystem.digital.gov/accessibility/)**. Accessibility-focused design system practice and guidance.
16. **U.S. Web Design System — [Design principles](https://designsystem.digital.gov/design-principles/)**; [Introducing patterns](https://designsystem.digital.gov/patterns/intro/); [Research](https://designsystem.digital.gov/about/research/). User needs, inclusive design and task-oriented system building.
17. **Linear — [How we redesigned the Linear UI (part II)](https://linear.app/now/how-we-redesigned-the-linear-ui)** (28 March 2024). First-party account of a product redesign emphasizing density, alignment and hierarchy. A case study for analysis, not a claim that every application should resemble Linear.

---

## Closing principle

Do not design a website to appear less AI-generated. Design it so that the audience can recognize its purpose, trust its content, complete its tasks, and encounter the same thoughtful quality in its smallest details as in its most prominent screen. A distinctive design is an outcome of good judgment and context, not a checklist of fashionable visual effects.
