# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: Dr. Amina Kossi-The Nature Scientist
- Planned three titles:

1. The Secret Life of Soil Microbes
2. Restoring Soil Through Beneficial Microbes
3. Natures's Water Mnagement Strategies

- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count:

 water---- Nature's Water Management Stratgies; 1 result

- My multiple-match query and titles/count:

soil---- The Secret Life of Soil Microbes and Restoring Soil Through Beneficial Microbes; 2 results

- My no-match query:

beekeeping---no marching titles; 0 results

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                                                                                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | Display of the three research missions.                                                                                                                              |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | Nickname:empty; query:water. Display: "Please enter a nickname before exploring the research missions." <br />Restoration of all three missions                     |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | Nickname: ---; query: soil. Clear greeting and restore all three missions                                                                                            |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | Nickname: Ama; query: empty.                                                                                                                                         |
| Greeting: "Welcome to the Discovery Lab, Ama!"                  |                                                                                       |                                                                                                                                                                      |
| Display all three missions                                      |                                                                                       |                                                                                                                                                                      |
| Greeting: "Welcome to the Discovery Lab, Ama!"                  |                                                                                       |                                                                                                                                                                      |
| Display all three missions                                      |                                                                                       |                                                                                                                                                                      |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | Nickname: Ama; query: water.<br />Display "Nature's Water Management Strategies"                                                                                     |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | Nickname: Ama; query: soil<br />Display "The Secret Life of Soil Microbes" and Restoring Soil Through Beneficial Microbes                                            |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | Nickname: Ama; query: beekeeping.<br />Display no mission rows; Feedback: "No research missions found. Try another title or search term"                             |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | Nickname: Ama; query: Soil.<br />Display both soil-related missions                                                                                                  |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | first search for water, then submit an empty query with nikname Ama. Restore all 3 missions                                                                          |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | Nickname: Ama; query:<br />Display all three missions                                                                                                               |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | Submit Ama and query water. Then submit empty nickname and query soil. Clear the greeting and display all three missions                                             |
| Nickname `<b>Sky</b>` with a valid query                      | Literal characters in greeting, not interpreted HTML                                  | Nickname:<b></b>b Sky /b; query: empty. Display the literal nickname in the greeting without creating bold HTML elements<b></b>                                      |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | Submit soil, then beekeeping,then an empty query using nickname Ama. Each result should replace the previous rows. The original collection remains at three records |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | Enter nickname Ama. query water, and press Enter. Display the one marching mission without reloading the page                                                        |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | Call findMissions(missons, "soil"). Expect a new array containing two matching records; original missions remains unchanged                                          |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                                                                                                                                                     |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All three pages and shared navigation                 | Visitors can move between all 3 pages,  home/profile, story/gallery, interactive discovery pages and return to the home page                                                                 |
| Images/content credits and alternatives               | Amina's original AI- generated portrait will have  meaningful alternatives text  and discolsure/credit. Other images and external content will receive appropriate source credits and caption |
| Form label association and polite status              | Visible  will be associated with nick name and title-query inputs. The result count, greeting and feedback will be presented accessibly using a polite status area                             |
| Tab/keyboard/focus                                    | All links, inputs and the submit button will be reachable by keyboard.  Focus indicator will be visible with no keyboard trap                                                                 |
| 320 and 1280 CSS pixels                               | Pages, text, images and form controls will remain  readable  and usable  at both widths with  without horizontal page overflow                                                             |
| Console through initial/valid/invalid/no-match/repeat | No unexpected JavaScript errors shouls appear                                                                                                                                                   |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: TODO

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
