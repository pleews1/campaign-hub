# Campaign Hub

**Campaign Hub** is a small, made-up marketing app for the Agentic Engineering Workshop. A marketer builds a segment of customers, checks who has consented to be contacted on each channel, and previews a campaign.

You'll work in it with the **GitHub Copilot app** in the afternoon role lanes, and leave with a reusable agent, skill or instructions file.

> [!IMPORTANT]
> **Sample data only.** Every name, email address and phone number here is synthetic. Never paste real customer data, company code or internal details into this repo or into Copilot.

## Open the app

Double-click `app/index.html`. It runs in any browser with nothing to install. Or ask Copilot: "Open app/index.html in the integrated browser."

## Run the tests

You need Node.js 20 or later. There are no packages to install.

```shell
npm test
```

## The lanes

| Lane | Who | Starts from |
| --- | --- | --- |
| Morning: discovery agent | Everyone | `.github/agents/discovery.agent.md` |
| 1. Idea to working prototype | Product managers | `ideas/campaign-preview.md` and the `prototyper` agent |
| 2. Story to acceptance criteria to test cases | Business analysts and QA | `backlog/raw-requests.md`, the `story-writer` and `test-designer` agents and the `story-format` skill |
| 3. Reviewing a change like a product owner | Product owners and leads | the `feature/segment-consent` branch, `stories/STORY-12.md` and the `po-reviewer` agent |
| 4. Teaching Copilot our coding standards | Developers | the `baseline` branch, `docs/standards-crib.md` and `docs/scorecard.md` |

The lab guide has the steps and prompts for each lane: [aka.ms/copilotexplore-guide](https://aka.ms/copilotexplore-guide). Ask your facilitator for its password.

## Branches

| Branch | What it's for |
| --- | --- |
| `main` | Where most lanes start. |
| `baseline` | `main` with no Copilot instructions. Lane 4 starts here. |
| `feature/segment-consent` | A prepared change for STORY-12. Lane 3 reviews it. Don't merge it. |
| `solutions` | A finished version of every lane. Don't open it until you've finished your lane. |

When you create your own copy with **Use this template**, tick **Include all branches**.

In a copy made from a template, each branch starts with its own single commit, so the branches don't share history. You can't merge them or open pull requests between them. The lanes copy changes across with `git diff` and `git checkout <branch> -- <files>` instead.

## What's in the box

| Path | What it is |
| --- | --- |
| `app/` | The Campaign Hub web page. Its logic is in `app/segments.js`. |
| `data/` | Synthetic contacts, consent, segments, campaigns and journeys. See `data/README.md`. |
| `tests/` | Unit tests that run with Node's built-in test runner. |
| `ideas/` | Lane 1's starting idea. |
| `backlog/` | Five vague requests from the marketing team (Lane 2). |
| `stories/` | `STORY-12.md`, the agreed story, plus `drafts/` for Lane 2. |
| `prototypes/`, `test-cases/`, `reviews/`, `scores/` | Where each lane saves its work. |
| `docs/` | The standards crib and the shared scorecard. |
| `.github/agents/` | The discovery agent, and the skeleton agents for Lanes 1 to 3. |
| `.github/skills/story-format/` | The story template, Definition of Ready and Given/When/Then rules. |
| `.github/copilot-instructions.md` | Workshop guardrails Copilot reads in every session. |

## Licence

[MIT](LICENSE).
