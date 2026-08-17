# KabsPause — Chrome Web Store listing

Create a **new item**. Archive leftover companion listings first so this is the only companion product under the publisher.

## Item information

| Field | Value |
| --- | --- |
| Name | KabsPause |
| Version | 1.0.0 (from `manifest.json`) |
| Language | English |
| Category | Just for Fun |
| Visibility | Public |
| Homepage | https://github.com/realsudipkandel/kabspause |
| Support | https://github.com/realsudipkandel/kabspause/issues |

## Short description (manifest / summary, max 132 characters)

KabsPause is a virtual companion for pages you approve. Care, play, walk, keep finds on-device — no account or ads.

Character count: 115

## Detailed description

```text
KabsPause puts a dusk-toned virtual companion named Kabs on websites you approve. Kabs stays on your device and only appears where you allow.

What you get
• Walks the bottom of the page, finds treats with little stories, rests, sleeps, and reacts to you
• Choose a look: dogs or cats (including black and black & white)
• Pet, nose boop, belly rub, feed, water, and play
• Ball fetch, squeaky toy, and tug rope
• Move, hide, or pause when Kabs is in the way
• A local collection of found objects in the toolbar popup
• Four moods and light local memory (favourite food, toy, corner)
• Optional short walk reminder after you have been active a while

Private by design
No account, shop, coins, leaderboard, or ads. On this device KabsPause stores preferences, approved site names, finds, and a daily timer for the optional walk reminder. It does not read page content and does not send data to a server. Sound stays off until you enable it.

How to use
1. Open the extension and complete onboarding
2. Approve a website where Kabs may appear
3. Visit that site — Kabs walks in along the bottom
4. Click Kabs to care and play; use the toolbar popup for finds and settings

Single purpose: the on-page companion. Multiple looks are one product, not separate listings. KabsPause is not a PDF tool, dark mode tool, or break-timer suite.
```

## Single purpose statement (dashboard field)

Shows a virtual companion overlay on websites the user approves, with local care interactions and an optional walk reminder. Does not modify search, replace the new tab, convert files, show ads, read page content, or send data off the device.

## Permission justification

| Permission | Justification |
| --- | --- |
| storage | Saves local preferences, mood, finds, approved origins, and the daily walk-reminder timer |
| alarms | Ends the optional walk timer when the popup is closed |
| scripting | Injects the local overlay script on approved pages |
| activeTab | Helps grant access when the user chooses the current site |
| Optional host access | Requested at runtime only for origins the user approves (or all sites if they choose that). Used to draw the overlay. Page content is not read or transmitted. |

## Privacy practices answers

| Question | Answer |
| --- | --- |
| Does this item collect or use user data? | Yes — locally only. No remote transmission |
| Personally identifiable information | Not collected |
| Health information | Not collected |
| Financial and payment information | Not collected |
| Authentication information | Not collected |
| Personal communications | Not collected |
| Location | Not collected |
| Web history | Not collected |
| User activity | Yes — locally only: approved site names and a daily engaged-minutes counter for the optional walk reminder |
| Website content | Not collected |
| Remote code? | No |
| Communicates with remote host? | No |
| Sells user data? | No |
| Privacy policy URL | https://realsudipkandel.github.io/kabspause/privacy.html |

Fallback if Pages is not live yet: `https://raw.githubusercontent.com/realsudipkandel/kabspause/main/store/PRIVACY_POLICY.md`

## Graphics

- Store icon: `icons/icon-128.png` (128×128, no former-product artwork)
- Screenshots (1280×800, in order):
  1. `store/screenshots/screenshot-page-1280x800.png` — companion on an approved page with care menu
  2. `store/screenshots/screenshot-popup-1280x800.png` — toolbar popup with finds + looks
  3. `store/screenshots/screenshot-onboarding-1280x800.png` — Name & look onboarding step
- Small promo: `store/screenshots/promo-small-440x280.png` (no transparency)

Regenerate with:

```bash
node scripts/capture-store-screenshots.js
```

## Test instructions (dashboard)

1. Install the extension and complete onboarding (name the companion; optionally pick a cat look). Confirm the privacy notice on the site-approval step.
2. Approve the current site (or example.com). Chrome should prompt for host access only then.
3. Open that site and confirm Kabs walks in along the bottom.
4. Click the companion, choose Pet once, then use Hide or Pause from the popup.
5. Confirm sound is off until enabled, and that nothing is sent to a remote server.
