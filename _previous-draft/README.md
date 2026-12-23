# Multi Recruit event landing page

Open `index.html` in a browser. No build step.

## Before launch

1. **Event settings** (`#event-settings` near the top of `index.html`): set `start`, `end`, `venue`, `city`, `mode` and, last, `"draft": false`. The date, time, venue and countdown update across the page.
2. **Fallback text**: the same date, time and venue are also typed into the HTML for visitors without JavaScript. Update those too.
3. **Sample content**: replace the agenda times and sessions, the speaker slots, and check the FAQ answers (especially fees and changing format).
4. **Search engines**: remove the `noindex` meta tag.
5. **Form**: set `formEndpoint` (below) and send a test registration.

## Event formats

`mode` can be `hybrid`, `in-person` or `online`. Sections that do not apply are hidden.
In draft you can preview each one: `index.html?mode=online`, `index.html?mode=in-person`.

After `end` passes, the form closes and the buttons link to the events listing.

## Connecting the form

The form POSTs `multipart/form-data` to `formEndpoint` with these fields:
`attendance`, `first-name`, `last-name`, `email`, `phone`, `company`, `job-title`, `consent`, `event`.
It treats any 2xx reply as success, unless the reply is JSON with a `status` other than `mail_sent`.

multirecruit.com already uses Contact Form 7 with reCAPTCHA. Posting to it from this form directly would need the
hidden `_wpcf7*` fields and a reCAPTCHA token, so ask the site developer to either add those or place a
Contact Form 7 form with the same field names inside `.ev-reg-form`.

## Images

Photos, logos and icons load from the existing multirecruit.com media library.
