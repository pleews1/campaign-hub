# Standards crib

A short list of how we write code in Campaign Hub. Lane 4 uses it to trim the instructions Copilot generates. Keep what matters and cut the rest, because instructions go into every prompt.

## Naming

- camelCase for variables and functions. Functions start with a verb: `buildSegment`, `consentStatus`.
- Say what it is in full: `contactPoint`, not `cp`. No one-letter names except loop counters.
- Constants that never change are UPPER_SNAKE_CASE: `CHANNELS`.

## Where code goes

- Rules and calculations go in `app/segments.js`. It has no page code, so tests can load it with `require`.
- Drawing the page goes in `app/app.js`.
- Sample data in `data/` is read-only. If you change a JSON file, run `npm run build:data`.

## Error handling

- Throw an `Error` with a clear message that names the bad value, for example `Unknown channel "fax"`.
- Never fail silently, and never return `undefined` to mean "something went wrong".
- The page catches errors and shows a plain-English message in the status area. Don't leave `console.log` behind.

## Dates

- "Today" in Campaign Hub is `data.meta.asOf`, so results don't change from day to day.
- Never call `new Date()` with no arguments in `app/segments.js`. Pass the date in.

## No new dependencies

- No npm packages, no CDNs, no web fonts and no calls to other websites.
- Use plain JavaScript and Node's built-in modules only.

## Tests

- Unit tests live in `tests/` and are named `<area>.test.js`.
- Use `node:test` and `node:assert/strict`. Run them with `npm test` (which runs `node --test`).
- One behaviour per test, with a name that reads like a sentence: `excludes contacts who opted out of SMS`.
- Cover the happy path, at least one negative case and the edge cases (no record, no contact point, exactly on a boundary).
- Write the failing test first, then the code. Run all the tests before you finish.

## Small diffs

- Touch only the files the task needs.
- Don't reformat, rename or tidy code you weren't asked to change.
- One task, one change.

## Explain the change

Finish with a short summary:

1. What changed, in plain English.
2. Why, linked to the task or acceptance criteria.
3. How to check it.
4. Which tests you added, and the result of `npm test`.
