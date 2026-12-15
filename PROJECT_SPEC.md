# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character:

Amina-The Nature Scientist: Discovering Agricultural Innonations Biomimicry

- Character is original / existing; source and planned credit if existing:

Dr. Amina Kossi is a fictional West Africa scientist-entrepreneur. She is not based on an existing fictional character

- Intended visitor and problem/interest:

Farmers, agricultural cooperatives, agricultural students, researchers, extension officers, biotechnology enthusiasts and young people ineterested in sustainable agriculture. The website introduces visitors to biomimicry and explaims hoe nature-inspired scientific principles can contribute to the developemtn of innovative agricultural inputs.

- User story (“As a ..., I want ..., so that ...”):

As a visitor interested in  agricultural innovation, I want to discover Amina's research activities and search for her fictional scientific missions so that I can explore how nature-inspired discoveries may contribute to sustainable agriculture

- MVP — the smallest useful version:

A three page educational website introducing Amina, presenting her fictional scientific journey and providing one interactive Bio-Innovation Discovery Lab where visitor can enter a nickname and search for fictional research missions by title.

- What I will postpone/exclude:

Advanced animations, a complete scientific publication library, user registration, databases, external APIs, product purchasing, payment processing, backend services, persistent user information and additional application pages.

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File                 | Required purpose                          | My planned content                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`       | Home and character profile                | Introduce Dr. Amina Kossi West African identity, professional background, scientific  philosophy and mission. This includes a meaningful portrait showing Amina in her agricultural biotechnology laboratory                                                                                                                                                    |
| `story.html`       | Story/world; gallery optional             | Present Amina's journey from international scientific experience to establishing the fictional African Institute of Biomimetic Agricultural Innovation (AIBAI) in Lomé, Togo. Explain her interest in micorbial biotechnology, natural plant defenses, biomimicry and regenerative agriculture. Include selected laboratory and field research images if useful |
| `interactive.html` | One coherent Activity/Mission Finder form | Present Amina's Bio-Innovation Discovery Lab. Visitors enter a nickname and optionally search three fictional agricultural research missions by title. Display matching mission titles, topics, durations and resukts feedback                                                                                                                                   |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe:

Header and navigation with Amina's portrait and introduction; Professional profile; Scientific philosophy and mission; AIBAI introduction; Footer

- Story/world rough wireframe:

Header and navigation; Amina's background; Scientific journey; Biomimicry research themes; Laboratory and field expedition stories; Optional image gallery; Footer

- Interactive rough wireframe (form, feedback, results):

Header and navigation; Discovery Lab introduction; Nickname field and optional title serach; Greeting and validation feedback; Mission results and count; Footer.

- Shared navigation I will implement in Week 8:

Home, Amina's Story and Bio-Innovation Discovery Lab. Navigation will connect exactly the three required pages.

- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback:

Use responsive layouts, semantic HTML elements, readable typography, sufficient contrast, property associated form labels, visible keyboard focus indicators and an accessible status area using aria-live="polite" or role="status". Avoid horizontal scrolling on mobile and desktop.

- Outside text/image/character sources and planned credits: also use [image planning](assets/images/README.md).

Amina and AIBAI are original fictional creations. The main portrait is an original AI generated illustration prepared specifically for this project, with an appropriate disclosure in the image credits. Any external scientific information or additional images used in the completed site will be credited to their actual sources. Image alternatives will describe meaningful visual content. Additional image planning will be documented in assets/iimages/README.md.

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string)                             | topic (string)                | minutes (number) |
| ------ | ------------------------------------------ | ----------------------------- | ---------------- |
| 1      | The Secret Life of Soil Microbes           | Microbial Biofertilizers      | 60               |
| 2      | Restoring Soil Through Beneficial Microbes | Soil Regeneration             | 90               |
| 3      | Nature's Water Management Strategies       | Biomimetic Water Conservation | 45               |

- Exact one-match query and expected title/count:

water--- Nature's Water Management Strategies; 1 result

- Exact multiple-match query and expected titles/count:

soil---- The Secret Life of Soil Microbes and Restoring Soil Through Beneficial Microbes; 2 resulsts.

- Exact no-match query and expected count: beekeeping----no matching missions; 0 results

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action                                    | Required future behavior                                                                                       | My planned wording/element/function names                                                            |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Initial page                                                 | All three records and count 3; no personalized greeting yet                                                    | Heading: "Welcome to Amina's Bio-Innovation Discovery Lab" Results: "3 research missions available." |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | Nickname label: "Enter your nickname before exploring the research missions"                         |
| Valid nickname with surrounding spaces                       | Use the trimmed nickname as safe literal greeting text; apply current query                                    | Greeting: "Welcome to Discovery Lab, [nickname]!"                                                    |
| Valid nickname plus a matching query                         | Show only matching records and their count                                                                     | Feedback "Research missions matching your search:"                                                   |
| Valid nickname plus no-match query                           | Remove old rows, show zero count and useful recovery feedback                                                  | Feedback: "No research missions found. Try another title or search term."                            |
| Valid nickname plus empty/spaces-only query                  | Return/render all three records in a new array                                                                 | Feedback"Here are all available research missions."                                                  |
| Repeated submit or Enter                                     | Prevent default navigation; read current values; replace prior rows; preserve source                           | Submit button: "Explore Research Missions."                                                          |

- Planned parameterized search name/parameters/return:

findMissions (items, query). It will accept an array of mission objects and search query and return a new array containing matching missions

- Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of`/`push`, new returned array, no source mutation or DOM updates inside search.
- Planned renderer name/parameter:

renderMissions (results). It will accept the supplied array of mission objects

- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, polite/no-match feedback.
- Planned submit handler and current-value flow:

handleFormSubmit (event). It will call event.preventDefault (), read the current nickname and title query from their input values, trim and value the nickname, and then either restore all missions without searching or call findMissions (missions, query) and pass the returned array to renderMissions ().

* Planned form and element names:

missionForm, nicknameInput, titleQueryInput, missionList, missionCount, greetingMessage and formFeedback.

- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion               | Expected future result                                                                                                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three-page site                  | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation.                                                                                                                  |
| Content and access               | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname     | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search.                                                      |
| Valid greeting and title search  | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback.                                                                                     |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array.                                                                                                                     |
| Repeat and data flow             | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results.                                                 |

## Scope boundaries and unresolved question

- Features deliberately excluded:

User account, authentication, database integration, backend services, external APIs, payment processing, outline product sales, presistent data storage, advenced animations additional frameworks and additional pages

- One question for instructor review:

Is it accpetable to use an original AI-generated portrait of the fictional character, with clear disclosure and appropriate image alternative text, as the main character image in the  capstone?

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md).
