## 2026-09-19T12:12:33Z - Graduation presentation

### Goal

Create a browser-native graduation deck at `/presentation/` that turns the
Sparkle Bureaucracy talk into a projected visual story while reusing the
submission site's visual language and photo archive.

### Changes

- Added a ten-slide 16:9 deck in `public/presentation/`: nine story slides and
  a final photo-only thank-you mosaic.
- Added dependency-free keyboard, touch, fullscreen, hash navigation and print
  behaviour.
- Added a separate presenter window with current/next previews and the complete
  script. Four existing `[CUT]` passages are marked as optional.
- Synchronized presenter and projection windows using `BroadcastChannel`.
- Added both closing destinations. The public network URL is prominent; the
  prototype submission has a locally generated SVG QR code.
- Documented controls and maintenance in the repository README.

### Decisions

- Kept the deck as plain HTML/CSS/JavaScript to match the zero-dependency
  submission architecture and make the presentation resilient to venue Wi-Fi.
- Reused the permit, stamp, MRZ, serial-number and fluorescent-on-midnight
  motifs, but reduced content density for projection.
- Used ten slides rather than nine because the requested thank-you slide is a
  separate, wordless photographic ending.
- Pointed the QR code to
  `https://sparkle-bureaucracy-submission.vercel.app/`. The requested shorter
  `https://sb-prototype-submission.vercel.app/` returned Vercel's
  `DEPLOYMENT_NOT_FOUND` response during implementation.

### Tradeoffs

- No slide framework was added. The custom implementation is smaller and
  visually exact, but it does not inherit Reveal.js-style plugin features.
- Presenter notes can scroll on text-heavy slides. This keeps the complete
  verbatim script available without shrinking it to an unreadable size.
- Existing site CSS was not imported directly because its reading-page layout
  rules conflict with a fixed projection stage; the presentation restates the
  same tokens and motifs in slide-specific CSS.

### Risks

- The final image crops should be rehearsed on the actual projector because
  venue contrast and overscan are unknown.
- `BroadcastChannel` requires both windows to share the same origin. The normal
  `/presentation/` and `?presenter=1` flow satisfies this.
- If the shorter prototype hostname is later configured, the visible link and
  QR asset should be updated together.

### Verification

- `npm run build` completed successfully after the deck was added.
- `node --check public/presentation/presentation.js` passed.
- All 23 local stylesheet, script, image and QR references were checked and
  exist.
- Playwright reviewed all ten slides at a 16:9 browser viewport.
- Playwright verified presenter rendering, optional-script treatment, keyboard
  navigation and bidirectional slide synchronization.
- Both production destination URLs in the final deck were checked: the public
  network and full prototype submission URLs returned HTTP 200.

### Demo Impact

The talk now has a coherent visual arc: administrative burden, the held
question, experiments, communities, the AI opportunity gap, constructed
legitimacy, the callback, an invitation to participate, and a photographic
thank you. The visuals remain behind the spoken story rather than duplicating
it.

### Customer-Facing Context

The deck itself demonstrates the project's approach: lightweight public
infrastructure, durable artifacts, transparent provenance, and a deliberate
bridge between physical convening and digital systems.

### Next Recommended Step

Run one rehearsal with the cut passages skipped and one with them included,
then make only crop or type-size adjustments based on the actual room and
delivery pace.

## 2026-09-19T12:37:16Z - Submission-site visual alignment

### Goal

Correct the first deck pass, which reused the site's palette but drifted into a
separate editorial-poster aesthetic, and make the presentation feel native to
the prototype submission.

### Changes

- Imported the generated submission stylesheet directly into the presentation.
- Rebuilt slide objects around the site's actual `permit`, `visa`, `foil`,
  `fields`, `stamp`, `mrz`, `vbadge`, `visa-body`, `slip` and `perf` component
  patterns.
- Added a compact per-slide navigation rail derived from the submission's
  desktop rail, including its wordmark, active-colour state and serial footer.
- Reworked the border experiment, project montage, bridge and closing slides as
  visa/permit documents instead of generic bordered photo cards.
- Reworked the AI statement as the site's slip component and retained the
  photo-only final slide without navigation chrome.

### Decisions

- The submission stylesheet is now the design source of truth. Presentation CSS
  supplies only fixed-stage geometry and projection-scale adaptations.
- The site's Inter-based typography was retained despite the earlier deck's
  bespoke type choice because visual continuity was the explicit priority.
- The rail is omitted from the photo-only thank-you slide to preserve the
  requested uninterrupted photographic ending.

### Tradeoffs

- Importing the full site stylesheet brings some reading-page rules into the
  deck, so presentation CSS explicitly neutralises page padding and font-size
  changes. This is preferable to allowing the two visual systems to drift.
- Component dimensions are larger than their website equivalents for room
  legibility, but borders, shadows, metadata hierarchy and colour behaviour are
  kept consistent.

### Risks

- Future global changes to `public/styles.css` can affect the deck. The visual
  review should be repeated after major submission-site redesigns.
- The compact rail title may be too small on a low-resolution projector, though
  it is supporting chrome rather than required spoken content.

### Verification

- Playwright compared the deployed site's experiment-log components with the
  revised deck.
- All ten revised slides were captured and reviewed as a single contact sheet;
  slides 7 and 9 received additional full-size checks.
- Presenter view was rechecked with current/next previews and full script.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.

### Demo Impact

The presentation now appears to be another Sparkle Bureaucracy artifact from
the same system as the submission, rather than a deck merely decorated with its
colours.

### Customer-Facing Context

The shared stylesheet and component vocabulary make the prototype submission
and graduation narrative visibly continuous while keeping the deck itself
dependency-free.

### Next Recommended Step

Review the revised aesthetic at `/presentation/`; after visual sign-off, limit
further changes to selected photographs, crops and rehearsal-driven pacing.

## 2026-09-19T12:44:52Z - Component-led refinement

### Goal

Remove the remaining presentation-specific chrome and make the deck feel like
the submission site composed for a projector.

### Changes

- Replaced the sidebar title card with a narrow coloured four-point star and
  slide number.
- Restored the always-visible pill-shaped footer controls.
- Rebuilt slide 1 with the submission's full opening permit structure: foil,
  split media/fields layout, circular stamp, caption field and MRZ.
- Rebuilt slide 6 as a native dark part header with an MRZ strip and small
  geometric star details, removing the oversized yellow slip.
- Replaced the birthday slide imagery with the four specifically requested
  digital-checkpoint, passport, entrance-sign and console photographs.

### Decisions

- Keep navigation chrome subordinate: the rail communicates sequence without
  repeating the words already on the slide.
- Treat the site components and their existing hierarchy as the design, rather
  than as decoration applied to conventional slides.

### Tradeoffs

- The first slide now carries more structured metadata than the previous lunch
  ticket card, but all of it comes directly from the spoken story.
- The visible footer controls occupy a small amount of projection space in
  exchange for the preferred interface treatment and clearer live navigation.

### Risks

- The circular 43-entry stamp crosses the seams between four birthday images;
  this is intentional but should be checked for venue overscan.

### Verification

- All ten slides were re-captured and reviewed as a contact sheet.
- Slides 1, 3 and 6 received full-size visual checks.
- Presenter view and projection synchronization were rechecked.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.

### Demo Impact

The deck now preserves the site's document-world while letting the photographs
and spoken narrative carry the presentation.

### Customer-Facing Context

The presentation uses the same source stylesheet, assets and component grammar
as the public submission, reducing visual drift between artifacts.

### Next Recommended Step

Rehearse once in the actual room, checking only text scale, overscan and whether
the footer controls should remain visible during delivery.

## 2026-09-19T12:47:54Z - Direct site-to-slide mapping

### Goal

Make the presentation a concise projection of the submission site instead of a
parallel interpretation of its visual language.

### Changes

- Replaced the invented free-lunch document on slide 1 with the submission
  site's actual opening permit structure and local video-cover asset.
- Reduced the opening permit to the candidate, cohort, serial, prototype and
  mission fields needed at presentation distance.
- Labelled the story slides with their source site sections: Parts 00, 01, 02,
  03, 05 and 07. The photo-only thank-you continues to represent Part 08
  without adding competing text.
- Removed the now-unused free-lunch-ticket presentation styles.
- Allowed the roadmap permit to size to its content instead of stretching into
  unused vertical space.

### Decisions

- The lunch-ticket story remains spoken in presenter notes, but is no longer
  literalised as a visual prop.
- Site components, section naming and artifacts provide the projected visual
  narrative; full prose remains exclusive to presenter view.

### Tradeoffs

- Section mapping is explicit in compact metadata rather than adding a visible
  contents or crosswalk slide.
- The opening video facade is a static presentation thumbnail; it deliberately
  does not start video playback during the talk.

### Risks

- The video-cover image is strong enough to read as a title slide, but its
  embedded submission wording will be less legible on a low-resolution
  projector than the surrounding permit fields.

### Verification

- Playwright reviewed the opening permit, Part 01 question and Part 05 roadmap
  at presentation size.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.

### Demo Impact

The deck now opens on the same artifact as the public submission and visibly
maps the graduation story back to the site's own parts.

### Customer-Facing Context

The presentation and submission share styles, local assets, section language
and document components, reducing drift between the two deliverables.

### Next Recommended Step

Rehearse the talk once against this version and change only images or crops that
do not read clearly from the back of the room.

## 2026-09-19T13:07:27Z - New graduation script and expanded deck

### Goal

Restructure the deck around the new ten-minute graduation script, giving each
major experiment enough space while preserving the approved opening, birthday
photographs and submission-site component language.

### Changes

- Expanded the deck from ten to thirteen slides.
- Replaced all presenter notes with the new script and removed the embedded
  editorial discussion that was not intended to be spoken.
- Kept the opening video permit and dual assessment/graduation stamps.
- Built a single house-and-communities slide for the governance lab, vTaiwan,
  publishers summit and Bohm dialogue.
- Gave Sparkle Border Authority, Project Mirror, NHIFA and Campaign Factory
  one slide each.
- Rendered Project Mirror as an eighteen-agent screen with the 321-project,
  eighteen-constitution and one-grand-jury counts plus the consent guardrail.
- Added separate network, professional bio and legitimacy slides. The bio uses
  the supplied `assets/bio` Monday Merge artwork and keynote photograph.
- Preserved the rule callback, roadmap/QR slide and photo-only thank-you.

### Decisions

- Split the résumé from the ClawClub/Code Club legitimacy turn. This adds one
  slide beyond the supplied numbering but prevents a dense bio slide from
  competing with the spoken argument.
- Used a designed eighteen-agent interface rather than an event photograph for
  Project Mirror because the script explicitly calls for all agents on one
  screen and the local archive contains showcase photography rather than that
  exact UI capture.
- Kept the supplied wording in presenter notes. The only omitted text was the
  meta-editorial note about resequencing the paragraph in section five.

### Tradeoffs

- The experiment slides are more visually specific and therefore add CSS, but
  remain dependency-free and use the same permit, visa, stamp, perforation and
  MRZ primitives as the submission site.
- The bio slide carries more projected text than the story slides by design,
  since the script explicitly leaves the résumé detail on screen.

### Risks

- The reconstructed Project Mirror agent grid is a presentation abstraction,
  not a screenshot of the original application.
- The new script totals roughly ten minutes by its supplied section timings,
  leaving little slack for pauses or audience reaction.

### Verification

- All thirteen slides were captured and reviewed together and at full
  presentation size; the denser community, experiment, network, bio and roadmap
  slides received individual review.
- Presenter view was checked at the first and final slides with the 13-slide
  count and updated notes.
- `npm run build`, JavaScript syntax validation, local-asset checks and
  `git diff --check` passed before final cleanup.

### Demo Impact

The fellowship now unfolds as a sequence of distinct experiments rather than a
compressed montage, making each methodological lesson legible to the incoming
cohort.

### Customer-Facing Context

The deck remains a browser-native extension of the prototype submission and
uses only local images, styles and QR assets for venue reliability.

### Next Recommended Step

Rehearse once with slide changes. If the talk runs long, shorten spoken detail
within the four highlight slides rather than recombining their visuals.

## 2026-09-19T13:10:00Z - Closing sequence and live-site treatment

### Goal

Finish the closing sequence, align the final invitation with the live Sparkle
Bureaucracy website and make the minimal text slides read correctly at room
scale.

### Changes

- Moved the photographic thank-you to slide 12 and left the actionable QR slide
  on screen as slide 13.
- Expanded the thank-you into a twelve-photo mosaic with a centred SB-style
  paper label, cyan/magenta registration offsets and a gold accent.
- Vertically centred both dark question/callback slides.
- Centred the numbered sidebar star so its complete silhouette stays inside the
  rail.
- Added three subtle, colour-coded shooting stars to the background of every
  non-photo slide; reduced-motion preferences collapse the animation.
- Rebuilt the final slide as a 50/50 layout based on the live site's “next
  filings” cards and dark translucent panels.
- Updated the programme to a monthly hack night, “Ask the Experts about AI”
  roundtables and the Agents for Good Hackathon in October 2029.
- Added two offline QR codes: Sparkle Bureaucracy dispatches/updates and the
  full prototype submission.

### Decisions

- Keep the thank-you slide free of navigation rail and shooting-star animation
  so the photographs remain the entire visual field.
- Keep the final slide last so the two URLs remain photographable after the
  spoken thank-you.
- Treat each programme item as a coloured filing rather than a numbered
  roadmap row, matching the current website's component hierarchy.
- Store both QR assets locally so venue Wi-Fi is not required to render them.

### Tradeoffs

- The animated background is intentionally sparse; it echoes the website
  without distracting from the talk or reducing text contrast.
- October 2029 follows the latest presentation direction and intentionally
  differs from the live website's current October 2026 listing.

### Risks

- QR scan reliability still depends on projector focus and audience distance,
  although both codes are rendered at large, high-contrast sizes.
- The programme date should be kept synchronized manually if the live website
  is updated later.

### Verification

- Reviewed the live `sparklebureaucracy.org` upcoming-events components and
  palette before rebuilding the final slide.
- Playwright reviewed slides 2, 11, 12 and 13 at a 16:9 viewport, including the
  centred text blocks, full sidebar star, thank-you label and dual-QR layout.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.

### Demo Impact

The talk now closes with an emotional photographic beat followed by a clear,
colourful invitation to subscribe, read the work and join three future events.

### Customer-Facing Context

The final slide now mirrors the public site's content model and gives the
audience two explicit, durable entry points instead of a single mixed call to
action.

### Next Recommended Step

Scan both QR codes from the back of the actual room during rehearsal and confirm
the October 2029 date before publishing the final website update.

## 2026-09-19T16:05:31Z - Final fifteen-slide script remap

### Goal

Map the new graduation script to a fifteen-slide browser deck, preserve the
approved opening, bio and thank-you designs, and make the experiment and closing
slides readable from the back of the room.

### Changes

- Expanded the deck to fifteen slides and installed the supplied script in the
  matching presenter-note block for each slide.
- Split Newspeak House as a bridge, community exposure and all four experiments
  into distinct story beats.
- Reframed the Spy Agency and Project Mirror slides around their motivating
  questions; added the awards URL under the Project Mirror image.
- Enlarged every experiment name, corrected the birthday count to 43 visas and
  preserved the full five-month Campaign Factory quote.
- Rebuilt the Sparkle Bureaucracy identity slide from the live site's dark-panel,
  gradient-wordmark and mission-statement language.
- Replaced the opportunity-gap migration record with a vertically centred,
  self-explanatory diagram.
- Rebuilt the legitimacy slide as a four-event photo grid: ClawClub, ClawCon,
  Agent Craft and CHEW.
- Made the subscription QR dominant on the closing slide, retained a smaller
  full-research QR, and added the agent-credit line to slides 1 and 15.
- Added an elapsed timer to presenter mode. It starts at `00:00` on every page
  load and does not persist through refreshes.

### Decisions

- Keep the supplied script intact except for the latest explicit ClawClub
  attendance correction from 60 to 80.
- Preserve the existing bio slide even though its spoken setup jokes that there
  is no bio slide; the contradiction reads as deliberate irony in the room.
- Use a contained Newspeak House photograph on slide 3 so the entire image is
  available, accepting restrained letterboxing instead of cropping faces.
- Replace the superseded October 2029 label with October and leave the year
  unstated, matching the latest script.

### Tradeoffs

- Slide 9 deliberately leaves generous negative space after the compact mission
  panel; the result is calmer and more legible than filling the frame with site
  prose.
- The ClawCon grid tile uses the available OpenClaw community-event photography;
  there is no dedicated ClawCon stage image in the repository.
- The final slide is intentionally asymmetric: the subscription QR gets most of
  the width while the research QR remains secondary but scannable.

### Risks

- The presenter notes contain 1,784 words. At 145 words per minute this is about
  12.3 minutes; slides 12 (268 words) and 13 (235 words) are the main pacing
  risks for a ten-minute slot.
- Three supplied phrases may merit a final spoken-language decision: “And that's
  around the question,” “Black and Indigenous people of color,” and the no-bio
  joke while the bio slide is visible.
- QR readability still depends on the venue projector and audience distance.

### Verification

- Playwright reviewed the bridge, Spy Agency, Project Mirror, Campaign Factory,
  Sparkle Bureaucracy, opportunity gap, legitimacy, opening and final slides at
  1600×900 presentation size.
- Presenter view was reviewed on slide 15 with the exact closing notes, 15/15
  counter and running elapsed timer.
- Confirmed fifteen slide sections, fifteen presenter-note blocks and 1,784
  total presenter-note words.
- `npm run build`, `node --check public/presentation/presentation.js` and
  `git diff --check` passed before deployment.
- Vercel production deployment `dpl_7pTvbaxW5vi3i6g76Yy2yKjEXzvH` completed in
  the linked `sb-prototype-submission` project and was aliased to
  `sparkle-bureaucracy-submission.vercel.app`.

### Demo Impact

The deck now follows the spoken argument one experiment at a time, keeps the
submission-site visual system throughout and ends with one clearly prioritised
action: subscribe for Sparkle Bureaucracy updates.

### Customer-Facing Context

The presentation is a static, dependency-free route using local photographs,
QR assets and presenter notes. It can be projected without loading external
media after the page itself has loaded.

### Next Recommended Step

Run one timed rehearsal from the production `/presentation` route. If delivery
exceeds ten minutes, cut spoken detail from slides 12 and 13 without changing
the visuals.

## 2026-09-19T16:15:02Z - Production static-route repair

### Goal

Repair the production deployment after the first release aliased successfully
but did not serve the browser slide deck at `/presentation`.

### Changes

- Added `vercel.json` with `npm run build`, `public` as the explicit output
  directory and clean URL routing.
- Kept `.vercelignore` exclusions for Playwright and screenshot artifacts so a
  local 248 MB browser log cannot enter future deployments.
- Rebuilt and redeployed production as
  `dpl_668ZPJ6WjeBo9B2M5wXXfZcubo3H`.

### Decisions

- Configure the repository's actual static output instead of adding an isolated
  rewrite for only `/presentation`; this keeps the root submission, assets and
  presentation on one consistent public tree.
- Preserve automatic discovery of the existing `api/annotations` and
  `api/comments` Vercel Functions.

### Tradeoffs

- The deployment now declares Vercel-specific output configuration in the repo
  instead of relying on mutable dashboard defaults.

### Risks

- A future change to the build output location must be reflected in
  `vercel.json`.

### Verification

- `vercel build --prod --yes` generated
  `.vercel/output/static/presentation/index.html`, presentation CSS/JS, and both
  QR SVGs.
- The generated route manifest contains the clean-index redirects, filesystem
  handler and `presentation/index.html` override.
- Vercel reported the corrected production deployment ready and aliased to
  `sparkle-bureaucracy-submission.vercel.app`.
- `vercel inspect` confirmed both existing API functions remained in the
  production deployment.

### Demo Impact

The published `/presentation` path now comes from the same static output as the
submission instead of a deployment containing only API functions.

### Customer-Facing Context

Static presentation files and serverless feedback endpoints remain deployed in
one Vercel project and domain.

### Next Recommended Step

Open the production `/presentation` route in the venue browser and refresh once
before entering fullscreen or presenter mode.

## 2026-09-19T17:16:20Z - Immigration passage pacing cut

### Goal

Shorten the talk without weakening the opportunity-gap argument.

### Changes

- Removed the slide 10 immigration analogy about engineers and neuroscientists
  whose credentials became illegible after migration.
- Removed the slide 12 preview of the “AI is going to make immigrants out of all
  of us” keynote.
- Left the opportunity-gap diagram and all other bio and keynote evidence intact.

### Decisions

- Move directly from defining the AI opportunity gap to the urgency of closing
  it, then open the bio slide directly on imposter syndrome.

### Tradeoffs

- The talk loses a personal analogy but gains a cleaner transition and more
  rehearsal headroom.

### Risks

- The remaining 1,691 words are still approximately 11.7 minutes at 145 words
  per minute, so further cuts may be required for a strict ten-minute delivery.

### Verification

- Confirmed there are no remaining immigration, taxi, gas-station or next-keynote
  references in the presenter notes.
- The cut removes 93 words, approximately 38 seconds at 145 words per minute.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.
- Production deployment `dpl_8MRMLQHbo86rCZR8wa3Gy9T3pqkt` completed and was
  aliased to `sparkle-bureaucracy-submission.vercel.app`.

### Demo Impact

Slides 10–12 now move from the opportunity gap to the people the network serves
and then directly into the imposter-syndrome turn.

### Customer-Facing Context

The change affects presenter notes only; visual slide content and public URLs
remain stable.

### Next Recommended Step

Time a full rehearsal before making another cut; slides 12 and 13 remain the
largest available editing targets.

## 2026-09-19T17:26:44Z - Final script notes and ClawClub attendance

### Goal

Install the latest graduation script without changing the approved 15-slide
visual deck and make 80 the canonical ClawClub attendance figure.

### Changes

- Replaced the presenter notes on the bio, power, audience-advice and closing
  slides with the latest supplied script.
- Added the new capitalist-frame paragraph to the power slide notes.
- Updated both source-submission ClawClub passages from 60 to 80; the generated
  public submission and presentation now use the same figure.

### Decisions

- Keep the existing 15 visual slides. The script's unlabeled bio passage maps to
  the existing bio slide, while its numbered slides 12–14 map to visual slides
  13–15.

### Tradeoffs

- Spoken numbering and visual numbering diverge after slide 11, but the visual
  sequence and presenter controls remain unchanged.

### Risks

- The updated presenter notes total 1,673 words, approximately 11.5 minutes at
  145 words per minute.

### Verification

- Confirmed fifteen slide sections and fifteen presenter-note blocks.
- Confirmed there are no remaining 60-person ClawClub references in current
  submission or presentation content.
- `npm run build`, JavaScript syntax validation and `git diff --check` passed.
- Production deployment `dpl_9YX1dr65vwNyX6eEG7LWcLMD6Trf` completed and was
  aliased to `sparkle-bureaucracy-submission.vercel.app`.

### Demo Impact

Presenter view now matches the latest spoken draft while preserving every
approved slide visual and transition.

### Customer-Facing Context

The canonical public-submission copy and the talk now report the same ClawClub
attendance range: 15–80 people.

### Next Recommended Step

Run a timed rehearsal from presenter mode before making any further script cut.
