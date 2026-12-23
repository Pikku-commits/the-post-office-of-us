# The Post Office of Us 💌

> Somewhere between your heart and mine.

**[Open the live gift](https://pikku-commits.github.io/the-post-office-of-us/)**

A pastel lavender, storybook-style Valentine's Day browser gift. Visit a tiny post office under the stars, meet Bushu the cat postmaster, and discover a year's worth of little reminders that you're loved.

## Open the gift

Double-click **index.html** to open it in a modern browser, or serve the folder:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No dependencies, build step, account, internet connection, or API key needed.

## Personalize before giving it away

1. Click the **gear icon** in the top-right corner.
2. Set the recipient's name, your sign-off, and the postmaster's name.
3. Edit the twelve original sample letters and the golden letter. Click **Save this letter** after editing each envelope.
4. Add up to four real memory photos and edit their titles and captions. The first photo becomes the picture puzzle.
5. Upload an optional audio recording (up to 1.5 MB). If you don't add one, the telephone can read the editable message aloud using your browser's text-to-speech support.
6. Save personalization and choose **Export personalized HTML**. This creates a portable gift with the names, letters, photos, and audio embedded, but no private replies, time capsules, collected stamps, or opened-letter progress.

Give the exported file to your person, or use it in place of `index.html` on your host. The gift will start with a fresh collection in the recipient's browser.

## What's inside?

- Animated starry entrance, glowing windows, dancing petals, doorbell welcome.
- Illustrated lavender room with a rainy window, moon, clock, fairy lights, postal rack, cabinets and eight interactive objects.
- Twelve different sealed envelopes with distinct colours, stamp motifs, wax seals, unfolding motion, and original editable letters.
- Open envelopes with a swipe, draggable slider or accessible button. Shake them for a hidden memory postcard.
- Collect 23 official postage stamps for discoveries; design and save unlimited custom stamps (limited by available browser storage).
- Visit the memory drawer, wishlist of six future dates, and telephone.
- Pet Bushu five times for a paw-print stamp, and catch the mischievous cat after it steals an envelope.
- Seal a reply and download or share/copy it. No message is sent automatically.
- Write a future letter, set the date, and reopen it from the time capsule on that date.
- **Catch my love:** move an envelope to catch 12 falling hearts in 20 seconds.
- **Postman's trouble:** sort mail into the matching lavender, blush and sage mailboxes.
- **Pieces of us:** restore a shuffled 3 × 3 postcard or personal photo.
- **Love postage:** create a stamp with your own symbol, colour, and message.
- **Find the missing letter:** follow three hidden clues around the room and unlock a bonus note.
- Final golden envelope: unlocked after all twelve letters, complete with a glowing secret cabinet, dimmed room and heart celebration.
- Optional original synthesized melody and soft rain ambience.
- Responsive layout, keyboard controls, reduced-motion support, room directory shortcuts, progress tracking, backup and restore.

## Make it a GitHub Pages gift

Create a GitHub repository named `the-post-office-of-us`. Upload the contents of this folder (including `index.html`, this README, and `.nojekyll`). Keep `index.html` at the repository root. If you personalize in the UI, rename the exported HTML to `index.html` before uploading.

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select your default branch and **/(root)**, then save. GitHub will show the published URL after deployment. The project uses only static files, so no server or build step is required.

**Privacy:** GitHub Pages should be treated as publicly accessible unless you have separately configured supported access controls. Only publish photos, recordings, names, and letters you are comfortable making accessible. For a private gift, share the exported HTML directly instead.

## Technology

HTML, CSS, and vanilla JavaScript; original CSS and Canvas illustrations, Web Audio API, optional Web Speech / Web Share APIs and localStorage. No external fonts, libraries, copyrighted songs or externally loaded assets.

### File structure

```
the-post-office-of-us/
├── index.html        # Complete interactive gift, styles, artwork, logic
├── README.md         # Personalization and deployment
├── .nojekyll         # Static hosting
└── tests/
    └── smoke.cjs     # Dependency-free application logic tests
```

## Testing

Run `node tests/smoke.cjs` to test the core application logic (using a lightweight DOM test double). The tests cover initialization, letter unlocks and deduplication, hidden postcards, the golden ending, replies, time capsule, stamp creation, saved date wishes, clue hunt, mail sorting, storage and portable gift export.

For a complete visual acceptance test in a modern browser:
- Open the arrival scene and enter the office. Confirm that every labeled object is clickable at desktop and mobile widths; use the fold-out room directory if needed.
- Open all twelve letters. Confirm the secret cabinet remains locked before the last letter, then reveals the golden envelope.
- Shake an envelope, make a custom stamp, add a reply, set a capsule date, and reload.
- Play all four game cards and the stamp designer; earn the corresponding stamps.
- Wait for the cat thief and click it. Pet Bushu five times.
- Turn sound on/off, and test the telephone with a small recording you own.
- Personalize one letter and export the gift. Open the exported copy and check that it has your personalized content but begins with zero opened letters.

## Live acceptance checks

On December 23, 2026 the deployed site was exercised in desktop Chrome: the doorbell, all twelve letters, hidden postcard, final letter, all five mini-games, all 23 official stamps, custom stamp creation, cat thief, replies, capsules, date wishlist, upload previews, uploaded audio playback controls, persistence, personalized HTML download and backup restore. The exported HTML and backup payloads were checked for correctness and privacy. Browser-provided text-to-speech, native sharing, and mobile-device behavior depend on browser capabilities; the full physical mobile / audio-listening experience was not independently verified.

## Notes

This is a static/offline gift. Progress and replies live in the browser's local storage (when permitted); they are not synchronized across devices. If local storage is inaccessible or cleared, progress can be lost. Export or download a backup if preserving memories matters. Date locks are for storytelling, not secure encryption. Audio playback, text-to-speech, local-file storage, mobile share and clipboard availability vary by browser. The pre-filled letters and illustrated postcards are sample creative content, not claims about a real relationship.

Made with a little lavender, a lot of affection, and an unreasonable amount of postage. ♡
