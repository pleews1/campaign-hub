# STORY-12: Respect marketing consent in segments

**Status:** Ready for development
**From:** REQ-01 in `backlog/raw-requests.md`

## Story

As a **campaign manager**,
I want contacts who've opted out of a channel left out of that channel's audience,
so that we never send marketing to people who've told us not to.

## Background

- Consent is stored per **contact point** (an email address or a mobile number), per **channel** and per **purpose**. This follows the Dynamics 365 Customer Insights – Journeys model.
- Marketing campaigns use the **Commercial** purpose. Its enforcement model is **non-restrictive**: send unless the contact point has opted out.
- Today, a campaign's audience is everyone in its segment with an email address or mobile number. Consent isn't checked, even though the segment table shows it.

## Acceptance criteria

**AC1: Email opt-outs are left out**
Given a Commercial campaign that uses email
And a contact in its segment whose email address has opted out of the Commercial purpose
When I preview the campaign
Then that contact isn't in the email audience

**AC2: SMS opt-outs are left out**
Given a Commercial campaign that uses SMS
And a contact in its segment whose mobile number has opted out of the Commercial purpose
When I preview the campaign
Then that contact isn't in the SMS audience

**AC3: Each channel is checked on its own**
Given a contact who has opted out of email but not SMS
When I preview a Commercial campaign that uses both channels
Then they're left out of the email audience only
And they're still in the SMS audience

**AC4: No record means we can send**
Given a contact point with no consent record for the Commercial purpose
When I preview a Commercial campaign
Then that contact is included on that channel

**AC5: Show who was left out**
Given some contacts were left out because they opted out
When I preview the campaign
Then each channel shows how many people were left out for consent, next to how many will get it

## Out of scope

- Transactional campaigns. Consent checks are turned off for the Transactional purpose, and that doesn't change.
- Topics (for example "offers" or "fuel price alerts"). That's REQ-03.
- Restrictive enforcement.
- Changing or recording consent.
- Exporting or downloading contact lists.
- Journeys.

## Definition of done

- Every acceptance criterion has at least one unit test, and all tests pass with `npm test`.
- No new dependencies.
- The change is explained in plain English, criterion by criterion.

## Notes for testing

- **CMP-01 Double coffee points week** uses both channels and segment **SEG-01 Coffee lovers in NSW and ACT**.
- Consent records are in `data/consent.json`. Contacts are in `data/contacts.json`.
