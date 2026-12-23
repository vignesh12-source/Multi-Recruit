# Multi Recruit events pages

- `index.html`: events listing, laid out like https://www.multirecruit.com/blogs/
- `event.html?id=...`: event landing page template (banner, overview and speakers, registration), for online, offline and hybrid events.
  Without an `id` it shows the next upcoming event.
- `assets/js/events-data.js`: all event content

Open `index.html` in a browser. No build step. These are standalone pages; nothing on multirecruit.com is changed.

## Before launch

1. **Replace the sample events.** multirecruit.com listed no upcoming events on 22 December 2026, so the three upcoming
   events (marked `sample: true`) are placeholders: dates, times, topics and descriptions are not confirmed.
   The speakers are placeholders too. Edit them in `events-data.js` and delete `sample: true`; the draft notice goes away
   when none are left. `event.html?id=beyond-headcount` shows the template with a past event's real speakers.
2. **Connect the form.** Set `formEndpoint` in `events-data.js` to a URL that accepts a `multipart/form-data` POST.
   Fields: `attendance`, `name`, `email`, `phone`, `company`, `designation`, `consent`, `event`.
   Any 2xx reply counts as success, unless it is JSON with a `status` other than `mail_sent`.
   Until then sample events preview the success message (nothing is sent), and real events offer a pre-filled email to
   info@multirecruit.com.
   multirecruit.com uses Contact Form 7 with reCAPTCHA, which also needs its hidden `_wpcf7*` fields and a token.
3. **Search engines.** Remove the `noindex` meta tag from both pages.

## Adding an event

Copy a block in `events-data.js` and give it a new `id`. An event moves to "Past Events" by itself after its `end` time.
Images are paths inside the multirecruit.com media library.

`_previous-draft/`, `_previous-draft-2/`, `_previous-draft-3/` and `_previous-draft-4/` hold earlier versions. Do not upload them; delete them if not needed.
