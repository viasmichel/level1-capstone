# Build plan and walkthrough takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result                                                             | What I will check before moving on                                                                                                         |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1     | Three-page content/structure and credits; shared paths                           | Confirm tha the 3 pages exist with page titles, headings with correct relative paths                                                       |
| 2     | Shared readable layout and navigation                                            | Check navigation between all 3 pages, readability at 320px and 1280px                                                                      |
| 3     | Three consistent records and pure normalized title search                        | Confirm every record has a string title, topic and numeric minutes. Verify one-match and no-match queries                                  |
| 4     | Safe reusable renderer, count, initial all-three display                         | Confirm old rows are cleared, new rows are created using textContent                                                                       |
| 5     | Nickname/query form submit, JavaScript validation, normal/invalid paths          | Test blank and spaces-only nicknames, empty queries, matching searches, no matches and Enter-key                                           |
| 6     | Planned regression, keyboard/layout/Console checks and repairs                   | Confirm repeated submissions do  not duplicate rows, original data remain intact, feedback is accessible and no unexpected Console errors |
| 7     | Eventual publication, README evidence, and explanation after Week 8 instructions | Confirm the published application works                                                                                                    |

- One scope risk:

Attempting to implement too many scientific features

- A smaller fallback that preserves the useful core:

Keep the 3 pages simple, use 3 ficitional research missions, implement required nickname and title-search function

- One feature I will postpone:

An extensive scientific discovery gallery with advanced animations

## Trace the planned valid path

Use your intended element/function names. Explain: form submit/Enter → prevent default → read current nickname/query → trim nickname → valid decision → safe greeting → normalized title search → new returned array → renderer replaces rows → supplied-result count/feedback.

My planned trace: 

1. Visitor submit the form
2. Submit handler handleFormSubmit(event) calls the event.preventDefault() to prevent page navigation
3. Curent value from nicknameInput and tiltle QueryInput is read
4. Nickname is trimmed to remove spaces
5. Java Script cheks validity of nickname
6. if valid the app. displays a personalized greeting
7. Current title query is pased to findMissions (missions, query).
8. The search function trims and lowercases the query, examines the original mission title with .includes (), and uses an explicit for... of lop and .push to build  new results array
9. New array returned
10. renderMissions (results) clears previous rows, creates new elements, display titltes, topic and duration

Why empty/spaces-only query with a valid nickname shows all three: 

An empty space is a valid request to display all mission collection

Where/how I will preserve the three-record source: 

The original collection will be declared once in script.js as a constant named missions. The search finction will receive the collection as parameter and bring results array. 	But original record stays the same to ensure that future searches always work from the complete collection

## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

My planned trace: 

1. handleFormSubmit (event)
2. handker reads the current nickname and title-query
3. JavaScript trims the nickname
4. The app. determines that nickname is empty
5. Previous search is cleared t prevent duplicates
6. Fedback is displayed
7. Original three mission are passed to renderMissions (missions).
8. render  restores all 3 mission rows a=
9. handler exits

Why clear old output and keep form controls usable: 

An invalid submission must be cleared to prevent misleading visitors. And restoring all 3 records gives constent feedback so visitor can correct their mistakes

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: live teacher walkthrough / shared deck and guides, with date: TODO
- One useful takeaway about a decision or sequence:

Small dependent steps. content and page structure will come before styling, data search functions, rendering and form validation

- How it affects my plan:

I will build and verify each components before connecting it to the next.

- Current file or starting point:

PROJECT_SPEC.md

- Next concrete implementation step for Week 8

Start with 3 pages HTML content and semantics, verify shared file paths and then develop common layout and navigation

- One question for instructor/TA:

Is AI generated illustration of Amina accpetable

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md).
