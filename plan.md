# Unmet Demand Discovery: landing page plan

## Purpose and positioning

Help visitors understand that the product discovers problems people may need solved, groups related signals, and helps assess the strength of the opportunity. The page should explain the outcome through an example before asking visitors to learn the methodology.

**Primary audience:** founders, indie builders, product teams, and researchers deciding what to investigate next.

**Core promise:** Find real problems, understand the evidence, and decide what is worth investigating. A score is a decision aid, not proof of urgency, willingness to pay, or a successful business.

**Primary action:** Explore opportunities. If the product is not available yet, change this to the real next step, such as Join the waitlist. All buttons must lead to an actual destination.

## Page structure

### 1. Navigation

**Content**
- Product name or logo: Unmet Demand Discovery (working name).
- Links: How it works, Explore opportunities, FAQ.
- Primary button: Explore opportunities (or the actual available action).

**Appearance and behavior**
- Clean, compact header with generous spacing and a clear primary button.
- Keep navigation visually secondary to the hero. On mobile, collapse links into an accessible menu if needed.
- Section links should scroll to their destinations; account for a sticky header if used.

### 2. Hero

**Content**
- Headline: **Find problems worth solving**
- Subheading: **Discover what people struggle with, see where existing solutions fall short, and assess how much demand there is for something better.**
**Appearance**
- Strong typographic hierarchy: the headline is the most prominent element on the page.
- Short, readable line lengths; generous whitespace; one clear accent color for actions.
- Show only the headline and subheading in the hero; place the animated demonstration immediately afterward. Avoid generic stock imagery.

### 3. Animated demonstration: searches become an opportunity

**Purpose**
Show how multiple ways of describing a need become one understandable problem and an evidence-backed assessment.

**Sequence**
1. **Search:** A search bar types and cycles through requests:
   - How to find a specific screenshot among thousands
   - How to automatically organize screenshots
   - App to search screenshots by content
   - How to search screenshots by text
   - How to find an old screenshot on my phone
2. **Collect:** Each request becomes a small card around or below the search bar. Show that these are distinct requests about a related need.
3. **Group:** Cards move together and become the statement: **People struggle to find and organize screenshots.** Add the caption: **Different searches. One recurring problem.**
4. **Assess:** Transform the statement into the opportunity card described below. Introduce each available metric in sequence.
5. **Inspect:** Finish with **Worth investigating** and an **Explore the evidence** action. The action opens a real example or scrolls to a detailed evidence panel.

**Opportunity card**

Add and update records in [cases.json](cases.json). The [problem card guide](docs/adding-a-problem-card.md) covers research, title and subtitle, example demand, chart data, and scoring.

- Present the cases in a carousel. Let visitors switch between cases with left and right chevron controls, using a horizontal slide transition. Wrap from the last case to the first and from the first case to the last.
- Give every case card the same design and dimensions, including layout, typography, spacing, metric headings and subtitles, chart styling, and controls. Apply future design changes consistently to all cases while allowing each case to have its own content and evidence.
- Title: **Finding information in screenshots**.
- Summary: People need a faster way to find screenshots using the text or content inside them.
- Demand: How many people are looking for help?
- Growth: Is interest increasing over time?
- Solution gap: Where might existing options fall short?
- Confidence: How strong is the evidence?
- Status: Worth investigating.
- Mark the entire example **Illustrative example** until verified data is available. Do not show invented numbers, quotes, sources, or unsupported conclusions as facts.

**Appearance and interaction**
- Make this the main visual focus of the first screen or the area immediately below it.
- Use a familiar search field, readable query cards, subtle movement, and a distinct final card. Keep the visual sequence understandable without sound.
- Play once and leave the final state visible. Provide a Replay control; avoid an endless distracting loop.
- Use a static final state for reduced-motion preferences. Ensure the story is understandable to screen readers without announcing every animation frame.
- On mobile, stack cards vertically, avoid horizontal overflow, and preserve readable text and tap targets.
- Treat the search field as a demonstration unless it genuinely accepts and processes a visitor's input; label it accordingly.

### 4. Value proposition

**Heading:** See the problem. Understand the demand.

**Copy:** We bring related signals together, identify the underlying need, and help you assess whether it deserves a closer look.

**Three points**
- **Discover:** Find recurring problems in a market or topic.
- **Understand:** See who experiences them, what people do today, and where they remain dissatisfied.
- **Prioritize:** Compare the evidence before deciding what to investigate next.

**Appearance**
- Three concise columns or cards on desktop, stacked on mobile.
- Use simple visual cues or icons, but keep the wording understandable without them.

### 5. How it works

**Heading:** From scattered signals to a clearer opportunity

**Steps**
1. **Choose an area:** Enter a niche, audience, industry, or problem to explore, if custom search is supported. Otherwise explain how to browse available topics.
2. **Discover recurring problems:** Group related signals into problems people may be experiencing.
3. **Assess the evidence:** Review available indicators of demand, trends, existing alternatives, and gaps.
4. **Decide what to investigate:** Compare opportunities, inspect sources, and choose assumptions to validate with potential users.

**Appearance**
- Numbered vertical or horizontal sequence with short descriptions.
- Use a simple progression connecting the steps. Avoid suggesting automated capabilities or sources that are not available.

### 6. Explore opportunities

**Heading:** Explore problems people may need solved

**Content**
- Display three to six concise examples across useful categories. Possible illustrative topics:
  - Small business: following up on late payments.
  - Home: coordinating maintenance across multiple properties.
  - Work: tracking decisions scattered across meetings and messages.
  - Family: managing shared schedules across households.
- For each card show: specific problem, affected audience, brief evidence summary, supported demand or confidence indicator, and link to details.
- Label examples as illustrative until they are backed by real research. Replace placeholders with genuine examples before presenting them as findings.

**Appearance and interaction**
- A scannable card grid, with the problem statement as the visual focal point.
- Add category filters or sorting only when functional. Show a useful empty state if no results match.
- Use a small number of meaningful indicators; do not overload cards with unexplained numbers.

### 7. Evidence and scoring

**Heading:** Look beyond a single score

**Copy:** A problem can be frequently mentioned without being urgent, and existing products do not necessarily solve it well. Review the signals together before deciding what to investigate.

**Possible dimensions: include only those supported by actual data**
- **Reach:** What relevant searches or other signals were observed?
- **Intensity:** What consequences or frustrations do people describe?
- **Momentum:** Are comparable signals increasing, stable, or declining?
- **Existing solutions:** Which alternatives and workarounds exist, and what limitations are evidenced?
- **Confidence:** How recent, consistent, and adequate is the available evidence?

**Appearance and behavior**
- Use a sample breakdown with clearly labeled measures and concise definitions. Allow users to inspect sources and calculation details where available.
- Explain the source, observation period, geography, sample size, and missing data when relevant.
- If an overall score exists, explain its inputs and limitations; do not imply it measures willingness to pay unless that is actually supported.
- Do not infer distinct users from search requests or treat a weak search result as proof that no solution exists.

### 8. Who it is for

**Heading:** Built for people deciding what to solve next

**Content**
- **Founders and indie builders:** Find problems to investigate before committing to a product.
- **Product teams:** Identify recurring pain points and potential gaps in existing experiences.
- **Researchers and consultants:** Explore a market and identify leads for deeper research.

**Appearance**
- A compact three-column section or simple list. Keep it short and support each audience with relevant examples when possible.

### 9. FAQ

**Questions and direction for answers**
- **How is this different from an AI idea generator?** Explain how actual evidence informs the output, and distinguish generated interpretations from source material.
- **Where does the data come from?** Name the real sources, collection method, update frequency, and limits once confirmed.
- **Does a high score mean people will pay?** No. Assess willingness to pay separately through customer research.
- **Does unmet mean no solution exists?** No. A possible gap may concern an underserved audience or limitations of existing alternatives.
- **Can I research my own market?** Describe the actual search or browsing capabilities.

**Appearance and behavior**
- Accessible accordion or plainly displayed answers. Support keyboard use and visible focus.
- Keep answers specific and honest; do not use FAQ copy to imply features that do not exist.

### 10. Early access and footer

**Early-access section**
- Place this section after Use cases, as the final call to action.
- Heading: **Stay ahead of your competitors**.
- Copy: **Get early access to discover the problems people face and turn unmet needs into your next big idea.**
- Include a clearly labeled email field with the placeholder **Enter your email** and a **Get early access** button.
- Point the navigation's **Get early access** link to this section.

**Appearance and behavior**
- Give the section a distinct, restrained background, generous spacing, and a centered heading and form that match the existing page.
- Place the email field and button side by side on wider screens and stack them on mobile.
- Use an email input with an accessible label, required-field and email validation, and visible keyboard focus.
- Connect the form to a real signup service or endpoint before accepting submissions. Show a clear success message or an actionable error; do not claim a visitor has joined the list if the signup has not succeeded.
- Confirm the signup destination and what visitors should expect after joining before launch.

**Footer**
- Product name; links to relevant contact, privacy, and terms pages when available.
- Include only links and company information that exist and are accurate.

**Appearance**
- Keep the footer quiet and functional.

## Design direction

- Aim for a modern, focused research product: clear typography, calm surfaces, strong contrast, restrained accent color, and generous whitespace.
- Make the evidence and problem statements feel like the product, not decorative dashboard mockups.
- Use consistent cards, spacing, button styles, and visual labels throughout.
- Make the page responsive across phone, tablet, and desktop; avoid tiny metric labels and horizontal scrolling.
- Ensure accessible color contrast, keyboard navigation, visible focus, descriptive links, and reduced-motion support.

## Small details and implementation checklist

- [ ] Confirm the actual product name, launch status, primary destination, and audience.
- [ ] Confirm whether visitors can search their own topic or only browse curated opportunities.
- [ ] Confirm real data sources, geographic coverage, update frequency, and which metrics are available.
- [ ] Define each displayed metric, how it is calculated, and how missing or sparse data is presented.
- [ ] Decide whether an overall score is justified; use a qualitative status if not.
- [ ] Verify all examples, quotations, and source links; label illustrations until verified.
- [ ] Show that existing screenshot-search solutions may already exist; investigate what gap, if any, remains.
- [ ] Build the animation with a readable final state, replay control, mobile layout, and reduced-motion fallback.
- [ ] Make every CTA and filter work, including keyboard operation and relevant empty states.
- [ ] Check the narrative in order: searches → shared problem → evidence → assessment → next step.
- [ ] Test readability and layout on narrow and wide screens, including long search phrases.
- [ ] Review page copy for unsupported claims about demand, urgency, uniqueness, or willingness to pay.

## Reference sites

- [SERPRadar](https://serpradar.ai/): useful reference for a focused search action, featured results, and an explanation of scoring.
- [Unbuilt](https://unbuilt.software/): useful reference for browsing and comparing opportunity ideas.
