/* Multi Recruit event landing page. All event details come from #event-settings in the HTML. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ev = JSON.parse($('#event-settings').textContent);
  var start = new Date(ev.start);
  var end = new Date(ev.end);
  var TZ = 'Asia/Kolkata';

  // While in draft, ?mode=online or ?mode=in-person previews the other formats
  var preview = new URLSearchParams(location.search).get('mode');
  if (ev.draft && ['hybrid', 'online', 'in-person'].indexOf(preview) > -1) ev.mode = preview;
  document.body.dataset.mode = ev.mode;

  /* ---------- Event details ---------- */
  function fmt(date, opts) {
    opts.timeZone = TZ;
    return new Intl.DateTimeFormat('en-GB', opts).format(date);
  }
  function clock(d) {
    return fmt(d, { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase().replace(/^0:/, '12:');
  }
  var details = {
    date: fmt(start, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/^(\w+) /, '$1, '),
    shortDate: fmt(start, { day: 'numeric', month: 'short', year: 'numeric' }),
    time: clock(start) + ' to ' + clock(end) + ' IST',
    place: ev.venue + ', ' + ev.city,
    modeLabel: { hybrid: 'In person and online', online: 'Online event', 'in-person': 'In-person event' }[ev.mode]
  };
  $$('[data-event]').forEach(function (el) { el.textContent = details[el.dataset.event]; });
  $$('[data-draft-only]').forEach(function (el) { el.hidden = !ev.draft; });
  $('[data-year]').textContent = new Date().getFullYear();

  // Search engine event data, only once the details are real
  if (!ev.draft) {
    var place = { '@type': 'Place', name: ev.venue, address: { '@type': 'PostalAddress', addressLocality: ev.city, addressCountry: 'IN' } };
    var stream = { '@type': 'VirtualLocation', url: location.origin + location.pathname };
    var modes = { hybrid: 'Mixed', online: 'Online', 'in-person': 'Offline' };
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Event', name: ev.name, description: ev.description,
      startDate: ev.start, endDate: ev.end, eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/' + modes[ev.mode] + 'EventAttendanceMode',
      location: ev.mode === 'hybrid' ? [place, stream] : ev.mode === 'online' ? stream : place,
      organizer: { '@type': 'Organization', name: 'Multi Recruit', url: 'https://www.multirecruit.com/' }
    });
    document.head.appendChild(ld);
  }

  /* ---------- Navigation ---------- */
  var burger = $('.ev-burger');
  var nav = $('#ev-nav');
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  }
  function closeSubs(except) {
    $$('.ev-nav-item').forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      $('button', item).setAttribute('aria-expanded', 'false');
    });
  }
  burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
  $$('.ev-nav-item > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentNode;
      closeSubs(item);
      btn.setAttribute('aria-expanded', item.classList.toggle('is-open'));
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.ev-header')) { closeSubs(); setNav(false); }
    if (e.target.closest('.ev-nav a')) setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSubs(); setNav(false); }
  });

  /* ---------- Agenda filter ---------- */
  $$('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
      $('.ev-agenda').classList.toggle('is-online', btn.dataset.filter === 'online');
    });
  });

  /* ---------- Registration ---------- */
  var form = $('#reg-form');
  var status = $('#reg-status');
  var submit = $('button[type="submit"]', form);

  $$('[data-choose]').forEach(function (a) {
    a.addEventListener('click', function () {
      $$('[name="attendance"]', form).forEach(function (r) { r.checked = r.value === a.dataset.choose; });
    });
  });
  if (ev.mode !== 'hybrid') {
    $$('[name="attendance"]', form).forEach(function (r) { r.checked = (r.value === 'Online') === (ev.mode === 'online'); });
  }

  var messages = {
    'first-name': 'Enter your first name.',
    'last-name': 'Enter your last name.',
    email: 'Enter a valid email address, such as name@company.com.',
    phone: 'Enter a valid phone number, including the country code if outside India.',
    company: 'Enter your company name.',
    'job-title': 'Enter your job title.',
    consent: 'Tick this box so we can contact you about the event.'
  };
  function isValid(f) {
    if (f.type === 'checkbox') return f.checked;
    var v = f.value.trim();
    if (!v) return false;
    if (f.name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (f.name === 'phone') return /^[+()\d\s.-]+$/.test(v) && /^\d{10,15}$/.test(v.replace(/\D/g, ''));
    return true;
  }
  function check(f) {
    var ok = isValid(f);
    var box = f.closest('.ev-field');
    var err = $('.ev-err', box);
    if (ok) {
      if (err) err.remove();
      f.removeAttribute('aria-invalid');
      f.removeAttribute('aria-describedby');
    } else if (!err) {
      err = document.createElement('span');
      err.className = 'ev-err';
      err.id = f.id + '-err';
      err.textContent = messages[f.name];
      box.appendChild(err);
      f.setAttribute('aria-invalid', 'true');
      f.setAttribute('aria-describedby', err.id);
    }
    return ok;
  }
  var fields = $$('[required]', form);
  fields.forEach(function (f) {
    f.addEventListener('blur', function () { if (f.value && f.type !== 'checkbox') check(f); });
    f.addEventListener(f.type === 'checkbox' ? 'change' : 'input', function () { if (f.getAttribute('aria-invalid')) check(f); });
  });
  function say(text, isError) {
    status.textContent = text;
    status.classList.toggle('is-error', !!isError);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    say('');
    var bad = fields.filter(function (f) { return !check(f); });
    if (bad.length) { bad[0].focus(); return; }
    if (!ev.formEndpoint) {
      say(ev.draft
        ? 'Your details are valid, but this draft form is not connected yet, so nothing was sent.'
        : 'Online registration is not available right now. Please email info@multirecruit.com to reserve your seat.', !ev.draft);
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Sending…';
    var data = new FormData(form);
    data.append('event', ev.name);
    fetch(ev.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json().catch(function () { return {}; });
      })
      .then(function (json) {
        // Contact Form 7 answers 200 even when it rejects a message
        if (json.status && json.status !== 'mail_sent') throw new Error(json.status);
        form.hidden = true;
        $('#reg-done').hidden = false;
        $('#reg-done').focus();
      })
      .catch(function () {
        say('We could not send your registration. Please try again, or email info@multirecruit.com.', true);
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = 'Register Now';
      });
  });

  $('#add-cal').addEventListener('click', function () {
    var stamp = function (d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ''); };
    var esc = function (s) { return s.replace(/([,;\\])/g, '\\$1'); };
    var online = $('[name="attendance"]:checked', form).value === 'Online';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Multi Recruit//Events//EN', 'BEGIN:VEVENT',
      'UID:' + stamp(start) + '@multirecruit.com', 'DTSTAMP:' + stamp(new Date()), 'DTSTART:' + stamp(start), 'DTEND:' + stamp(end),
      'SUMMARY:' + esc(ev.name), 'LOCATION:' + esc(online ? 'Online' : details.place), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'multi-recruit-event.ics';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  /* ---------- Countdown, and closing once the event is over ---------- */
  var count = $('#countdown');
  function tick() {
    var now = Date.now();
    var left = Math.floor((start - now) / 60000);
    count.hidden = left < 0;
    if (left >= 0) {
      $('[data-c="d"]').textContent = Math.floor(left / 1440);
      $('[data-c="h"]').textContent = Math.floor(left / 60) % 24;
      $('[data-c="m"]').textContent = left % 60;
    }
    if (now > end) {
      form.hidden = true;
      $('#reg-done').hidden = true;
      $('#reg-closed').hidden = false;
      $$('[data-cta], [data-choose]').forEach(function (a) {
        a.textContent = 'View Upcoming Events';
        a.href = 'https://www.multirecruit.com/events/';
      });
      clearInterval(timer);
    }
  }
  var timer = setInterval(tick, 15000);
  tick();

  /* ---------- Hide the mobile bar while the hero button or form is in view ---------- */
  if ('IntersectionObserver' in window) {
    var bar = $('#ev-bar');
    var seen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      bar.classList.toggle('is-hidden', seen.size > 0);
    });
    io.observe($('.ev-actions'));
    io.observe($('#register'));
  }
})();
