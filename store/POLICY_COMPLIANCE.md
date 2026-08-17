# Policy compliance — KabsPause

Maps this listing to Chrome Web Store program policies (including August 2026 Limited Use and Disclosure updates).

## Single purpose

KabsPause shows a virtual companion on user-approved websites, with local care interactions and an optional walk reminder. Care, moods, finds, and the reminder exist only to support that companion. Multiple looks (dogs and cats) are one product — not separate listings.

## Spam / repetitive content

This is a **new product and a new GitHub repository** (`realsudipkandel/kabspause`). The review ZIP must not contain storage keys, DOM ids, or copy from earlier companion listings. Archive leftover companion items before submit so the publisher has **one** companion listing.

KabsPause is **not** a PDF converter and must not ship alongside near-identical PDF micro-extensions from the same publisher.

## Keyword / metadata

- Title: **KabsPause** (no keyword stuffing).
- Category: **Just for Fun**.
- Short description: factual; say **virtual companion**, never “a real dog” or “a real cat”.
- Screenshots and promo tiles must show the **same** product as the uploaded ZIP.

## User data (Limited Use + disclosure)

| Data | Remote? | Why it is required |
| --- | --- | --- |
| Preferences, mood, finds | No (local) | Companion UI |
| Approved origins | No (local) | Where the overlay may run |
| Daily engaged-minutes counter | No (local) | Optional walk reminder (disclosed in the listing and onboarding) |

No sale of data. No unrelated secondary use. No page-content scraping. Host access is requested at runtime.

## Permissions

Required: `storage`, `alarms`, `scripting`, `activeTab`.  
Optional host access (`http://*/*`, `https://*/*`) is not granted at install; Chrome prompts when the user approves sites.

## Functionality

- Companion appears only after the user approves a site (or explicitly chooses all sites).
- Core care actions work offline / without network.
- Sound defaults to off.
- Hide / pause is always available so the overlay is reversible.
- No remote code. Packaged assets only.
