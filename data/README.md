# Sample data

Everything here is **synthetic**. No real people, customers, email addresses or phone numbers.

- Email addresses use `example.com`, a domain reserved for examples.
- Mobile numbers are from the list the ACMA (Australian Communications and Media Authority) reserves for fiction.
- "Today" in Campaign Hub is the `asOf` date in `meta.json` (30 November 2026), so results don't change from day to day.

The shape follows the Dynamics 365 Customer Insights – Journeys data model, simplified for training.

| File | What it holds | Closest Dynamics 365 concept |
| --- | --- | --- |
| `contacts.json` | 30 contacts: name, email, mobile, state, loyalty tier, interests, when they last engaged | Contact |
| `consent.json` | Consent per contact point (an email address or mobile number), per channel and per purpose | Contact point consent |
| `purposes.json` | Commercial (non-restrictive) and Transactional (consent checks off) | Compliance purpose and its enforcement model |
| `segments.json` | Saved segments, each a list of rules that all have to match | Segment |
| `campaigns.json` | Campaigns: a segment, channels, a purpose, a status and the message | An email or text message, and the journey that sends it |
| `journeys.json` | Simple journeys: a segment and a list of steps | Journey |
| `meta.json` | The `asOf` date and a note about the data | None |

## How the app reads it

Browsers won't read local JSON files when you double-click a web page. So `scripts/build-data.js` bundles these files into `app/campaign-hub-data.js`, which the app loads with a `<script>` tag. It sits in `app/` because the GitHub Copilot app's integrated browser only opens files in the page's own folder.

The JSON files are the source. If you change one, run `npm run build:data`. A unit test fails if the two don't match.

## Things worth knowing

- **Consent belongs to the contact point, not the person.** Two contacts who share an email address share its consent.
- **No record isn't the same as opted out.** For the Commercial purpose (non-restrictive), a contact point with no record can be sent to.
- **Email addresses match whatever their case, and mobile numbers match with or without spaces.** Some records are stored differently on purpose.
- Some contacts have no email address or no mobile number. One contact has never engaged.
