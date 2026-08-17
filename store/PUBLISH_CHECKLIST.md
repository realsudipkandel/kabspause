# Publish checklist — KabsPause

1. `node scripts/shared.test.js && node scripts/brand.test.js`
2. Load unpacked `kabspause/`
3. Complete onboarding → allow a site
4. Open that site → companion walks in
5. Click companion → Pet / Feed / Water / Play
6. Toolbar → collection progress, personality, hide, size, pause
7. Confirm no remote network calls from the extension

Version tag for CWS: `v` + `manifest.json` version (e.g. `v1.0.0`).

**Create a new store item** after archiving leftover companion listings.

```bash
cd scripts/cws-assets
node fresh-publish-kabspause.js
```

Privacy URL: `https://raw.githubusercontent.com/realsudipkandel/kabspause/main/store/PRIVACY_POLICY.md`
