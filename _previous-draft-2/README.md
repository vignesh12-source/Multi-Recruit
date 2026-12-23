# The House of CHRO Summit & Awards: event landing page

Open `index.html` in a browser. No build step. This is a standalone page; nothing on multirecruit.com is changed.

Event details, names and photos come from https://www.multirecruit.com/events/the-house-of-chro-summit-awards/

The summit took place on 10 December 2026 and was initiated by The Forum House, so the form registers people for
Multi Recruit's *next* event, with a choice of in person, online or either.

## Before launch

1. **Connect the form.** Set `data-endpoint` on `#reg-form` in `index.html` to a URL that accepts a `multipart/form-data` POST.
   Fields: `attendance`, `name`, `email`, `phone`, `company`, `job-title`, `consent`, `source`.
   Any 2xx reply counts as success, unless it is JSON with a `status` other than `mail_sent`.
   Until it is set, visitors are offered a pre-filled email to info@multirecruit.com instead.
   multirecruit.com uses Contact Form 7 with reCAPTCHA, which also needs its hidden `_wpcf7*` fields and a token.
2. **Search engines.** Remove the `noindex` meta tag.

Photos, logos and icons load from the multirecruit.com media library.

`_previous-draft/` holds the earlier "Future of Tech Hiring Summit" draft. Do not upload it; delete it if it is not needed.
