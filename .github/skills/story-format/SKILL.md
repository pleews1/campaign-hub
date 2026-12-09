---
name: story-format
description: The Campaign Hub story format, with the story template, the Definition of Ready and the Given/When/Then rules. Use when writing, refining, splitting or checking user stories or acceptance criteria, or when asked whether a story is ready to build.
---

# Campaign Hub story format

Every story in Campaign Hub uses the same template and has to pass the same Definition of Ready. This keeps stories easy to build, test and review, whoever writes them.

## Story template

Copy this shape exactly. Leave out a heading only if the template says it's optional.

```markdown
# <Short title in plain words>

**Status:** Draft
**From:** <the request it came from, for example REQ-01>

## Story

As a <role>,
I want <what they want to do>,
so that <the outcome for the customer or the business>.

## Background

<What Campaign Hub does today, and the file you checked. Any rules, data or terms that matter.>

## Acceptance criteria

**AC1: <short name>**
Given <the starting situation>
When <one action or event>
Then <an outcome someone can see or measure>

## Out of scope

- <what this story doesn't do>

## Open questions

- <the question>. Why it matters: <one line>. Who could answer: <role>.

## Definition of done

- Every acceptance criterion has at least one test, and all tests pass.
- No new dependencies.
```

## Given/When/Then rules

1. **One behaviour per criterion.** If you need "and then… and then…", split it into two criteria.
2. **Given** is the starting situation, with test data that looks real (for example, "a contact whose mobile number has opted out").
3. **When** is one action by a person, or one event.
4. **Then** is an outcome someone can see or measure. Never "works correctly", "is fast" or "is user-friendly".
5. **Use the words on screen**, such as Segment, Campaign preview and Opted out.
6. **Say what must not happen** when it matters, for example "Then they aren't in the SMS audience".
7. **Cover the edges:** no record, missing data, each channel and boundary values (for example, exactly 90 days).
8. **No implementation detail.** No function names, file names or code.

## Definition of Ready

A story is ready to build only when every item is true:

- [ ] It names a real role and a clear outcome (the "so that").
- [ ] It's small enough to build and test in a few days.
- [ ] Every acceptance criterion is in Given/When/Then and a person can test it in the app.
- [ ] Edge cases are covered, or listed as open questions.
- [ ] Out of scope is written down.
- [ ] Every open question is answered, or has someone who'll answer it.
- [ ] Test data exists in `data/`, or the story says what's needed.
- [ ] There's no real customer data, names or internal details.

When you check a story, go through the list one item at a time. Say **Pass** or **Not yet** for each, and what would fix each **Not yet**.

## When something's unclear

Don't fill the gap with a guess. Add an open question, say why it matters and who could answer it. Honest open questions are better than confident wrong answers.

## Example criterion

**AC2: SMS opt-outs are left out**
Given a Commercial campaign that uses SMS
And a contact in its segment whose mobile number has opted out of the Commercial purpose
When I preview the campaign
Then that contact isn't in the SMS audience
