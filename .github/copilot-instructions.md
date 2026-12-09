# Campaign Hub (workshop repo)

Campaign Hub is a made-up marketing app for a training workshop. A marketer builds a segment of customers, checks who has consented to be contacted on each channel, and previews a campaign. The data is synthetic, shaped like Dynamics 365 Customer Insights – Journeys.

The people using this repo are product managers, business analysts, testers, product owners and developers. Explain what you did in plain English.

## Hard rules

- Sample data only. Never add real people, customers, brands, email addresses or phone numbers. Use `example.com` addresses and the numbers already in `data/`.
- No calls to other websites: no CDNs, web fonts, analytics or APIs.
- Never paste or invent secrets, passwords or keys.

## Where things go

- `app/` is the app. `data/` is read-only sample data. `app/campaign-hub-data.js` is generated from it with `npm run build:data`.
- Every web page loads files from its own folder only. The GitHub Copilot app's integrated browser can't open files in a parent folder (`../`).
- `prototypes/` is for Lane 1, `stories/drafts/` and `test-cases/` for Lane 2, `reviews/` for Lane 3 and `scores/` for Lane 4.
- Don't change `stories/STORY-12.md`, `data/` or `.github/workflows/` unless I ask.

## How to work with me

- Use Australian English.
- Keep each change small and focused on one task. If a request is unclear, ask me one short question first.
- When you finish, tell me in 3 to 5 plain sentences what changed and how I can check it. If there are acceptance criteria, list each one and say whether it's met.
- If a request to create or change a file is turned down because nobody could approve it, stop and don't try another way. Tell me the session is probably in Autopilot, and that I can send `/interactive Implement the plan.` to carry on with approval prompts.
