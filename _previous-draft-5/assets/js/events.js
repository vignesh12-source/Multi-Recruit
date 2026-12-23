/* Multi Recruit events: listing (index.html) and detail (event.html) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var DATA = window.MR_EVENTS;
  var TZ = 'Asia/Kolkata';

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }
  function icon(n) { return '<svg class="ev-i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function fmt(iso, o) { o.timeZone = TZ; return new Intl.DateTimeFormat('en-US', o).format(new Date(iso)); }
  function day(e) { return fmt(e.start, { month: 'long', day: 'numeric', year: 'numeric' }); }
  function time(e) {
    if (e.allDay) return '';
    var o = function (t) { return fmt(t, { hour: 'numeric', minute: '2-digit' }); };
    return o(e.start) + ' – ' + o(e.end) + ' IST';
  }
  function isPast(e) { return Date.now() > new Date(e.end); }
  function page(e) { return e.link || 'event.html?id=' + encodeURIComponent(e.id); }
  function modeIcon(e) { return e.mode === 'Online' ? 'screen' : 'pin'; }

  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- Header menus ---------- */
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
      closeSubs(btn.parentNode);
      btn.setAttribute('aria-expanded', btn.parentNode.classList.toggle('is-open'));
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.ev-header')) { closeSubs(); setNav(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSubs(); setNav(false); }
  });

  if ($('#upcoming')) listing(); else detail();

  /* ---------- Listing page ---------- */
  function card(e) {
    var past = isPast(e);
    return '<li class="ev-card">' +
      '<div class="ev-card-img"><img src="' + esc(DATA.images + e.image) + '" alt="" width="924" height="380" loading="lazy"><span class="ev-badge">' + esc(e.type) + '</span></div>' +
      '<div class="ev-card-body">' +
        '<p class="ev-meta"><span>' + icon('cal') + esc(day(e)) + '</span><span>' + icon(modeIcon(e)) + esc(e.mode) + '</span></p>' +
        '<h3><a href="' + esc(page(e)) + '">' + esc(e.title) + '</a></h3>' +
        (past || !e.summary ? '' : '<p class="ev-excerpt">' + esc(e.summary) + '</p>') +
        '<div class="ev-card-foot">' +
          (past
            ? '<a class="ev-text-link" href="' + esc(page(e)) + '" aria-label="View event: ' + esc(e.title) + '">View Event ' + icon('arrow') + '</a>'
            : '<a class="ev-text-link" href="' + esc(page(e)) + '" aria-label="View details: ' + esc(e.title) + '">View Details</a>' +
              '<a class="ev-btn ev-btn-amber" href="' + esc(page(e)) + '#register" aria-label="Register now: ' + esc(e.title) + '">Register Now</a>') +
        '</div>' +
      '</div></li>';
  }
  function listing() {
    var type = $('#filter-type');
    var mode = $('#filter-mode');
    DATA.events.map(function (e) { return e.type; })
      .filter(function (t, i, all) { return all.indexOf(t) === i; }).sort()
      .forEach(function (t) { type.add(new Option(t, t)); });

    function render() {
      var match = DATA.events.filter(function (e) {
        // A hybrid event can be attended either way, so both formats include it
        return (!type.value || e.type === type.value) &&
          (!mode.value || e.mode === mode.value || (e.mode === 'Hybrid' && mode.value !== 'Hybrid'));
      });
      var next = match.filter(function (e) { return !isPast(e); }).sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
      var past = match.filter(isPast).sort(function (a, b) { return new Date(b.start) - new Date(a.start); });
      $('#upcoming').innerHTML = next.map(card).join('');
      $('#past').innerHTML = past.map(card).join('');
      $('#none').hidden = next.length > 0;
      $('#past-section').hidden = !past.length;
      $('#result').textContent = next.length + ' upcoming and ' + past.length + ' past events shown';
      $('#draft').hidden = !DATA.events.some(function (e) { return e.sample; });
    }
    type.addEventListener('change', render);
    mode.addEventListener('change', render);
    render();
  }

  /* ---------- Detail page ---------- */
  // event.html?id=<event id>. Without an id, the next upcoming event is shown.
  function findEvent() {
    var id = new URLSearchParams(location.search).get('id');
    var pages = DATA.events.filter(function (e) { return e.summary; });
    if (id) return pages.filter(function (e) { return e.id === id; })[0];
    return pages.filter(function (e) { return !isPast(e); })
      .sort(function (a, b) { return new Date(a.start) - new Date(b.start); })[0];
  }
  function speaker(s) {
    var role = [s.designation, s.company].filter(Boolean).join(', ');
    return '<li class="ev-speaker"><div class="ev-pic">' +
      (s.photo ? '<img src="' + esc(DATA.images + s.photo) + '" alt="" width="80" height="80" loading="lazy">' : icon('person')) +
      '</div><div><h3>' + esc(s.name) + '</h3><p class="ev-role">' + esc(role) + '</p>' +
      (s.bio ? '<p class="ev-bio">' + esc(s.bio) + '</p>' : '') + '</div></li>';
  }
  // Fills an optional text and shows its box only when there is something to show
  function fill(id, text, box) {
    $(id).textContent = text || '';
    $(box || id).hidden = !text;
  }
  function detail() {
    var ev = findEvent();
    if (!ev) { $('#missing').hidden = false; return; }
    var past = isPast(ev);
    var kind = { 'Online': 'Online Event', 'In-Person': 'Offline Event', 'Hybrid': 'Online and Offline Event' }[ev.mode];

    document.title = ev.title + ' | Multi Recruit Events';
    $('meta[name="description"]').content = ev.summary;
    $('#draft').hidden = !ev.sample;
    $('#label').textContent = past ? 'Past Event' : 'Upcoming Event';
    $('#kind').textContent = kind;
    $('#title').textContent = $('#crumb').textContent = ev.title;
    $('#summary').textContent = ev.summary;
    $('#photo').src = DATA.images + ev.image;
    $('#photo').alt = ev.alt || '';
    $('#photo').classList.toggle('is-poster', !!ev.poster);

    // Offline events show the venue, online events the platform, hybrid events both
    var facts = [['cal', 'Date', day(ev)], ['clock', 'Time', time(ev)],
      ['pin', 'Venue', ev.mode !== 'Online' && ev.venue], ['screen', 'Online platform', ev.mode !== 'In-Person' && ev.platform]];
    $$('[data-facts]').forEach(function (dl) {
      // The event pass already shows the date in large type
      var pass = dl.getAttribute('data-facts') === 'pass';
      dl.innerHTML = facts.filter(function (f) { return f[2] && !(pass && f[1] === 'Date'); }).map(function (f) {
        return '<div>' + icon(f[0]) + '<dt class="ev-sr">' + esc(f[1]) + '</dt><dd>' + esc(f[2]) + '</dd></div>';
      }).join('');
    });

    $('#about').innerHTML = (ev.about || [ev.summary]).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('#topics').innerHTML = (ev.topics || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    $('#topics-box').hidden = !(ev.topics && ev.topics.length);
    fill('#purpose', ev.purpose, '#purpose-box');
    fill('#audience', !past && ev.audience, '#audience-box');
    $('#highlights').innerHTML = (ev.highlights || []).map(function (h) {
      return '<li><h4>' + esc(h.title) + '</h4><p>' + esc(h.text) + '</p></li>';
    }).join('');
    $('#highlights-box').hidden = !(ev.highlights && ev.highlights.length);
    fill('#speakers-intro', ev.speakersIntro);
    $('#speakers').innerHTML = (ev.speakers || []).map(speaker).join('');
    $('#speakers-box').hidden = !(ev.speakers && ev.speakers.length);
    $('#pass-date').innerHTML = '<b>' + esc(fmt(ev.start, { day: 'numeric' })) + '</b> <span>' +
      esc(fmt(ev.start, { month: 'long', year: 'numeric' })) + ' <span>' + esc(fmt(ev.start, { weekday: 'long' })) + '</span></span>';
    $('#pass-kind').textContent = ev.type + ' | ' + kind;
    $('#pass-title').textContent = ev.title;
    $('#content').hidden = false;

    if (past) {
      $('#cta').hidden = true;
      $('#reg-title').textContent = 'Registration is closed';
      $('#reg-intro').hidden = true;
      $('#pass-who').hidden = true;
      $('#ended').hidden = false;
      if (ev.more) { $('#more').href = ev.more; $('#more').hidden = false; }
      $('#reg-form').hidden = true;
      return;
    }
    if (ev.mode === 'Hybrid') $('#modes').hidden = false;
    else $$('[name="attendance"]').forEach(function (r) { r.checked = r.value === ev.mode; });
    registration(ev);
    // The section is only visible now, so the browser could not jump to it on load
    if (location.hash === '#register') $('#register').scrollIntoView();
  }

  function registration(ev) {
    var form = $('#reg-form');
    var status = $('#reg-status');
    var submit = $('button[type="submit"]', form);
    var messages = {
      name: 'Enter your full name.',
      email: 'Enter a valid email address, such as name@company.com.',
      phone: 'Enter a valid phone number, including the country code if outside India.',
      company: 'Enter your company name.',
      designation: 'Enter your designation.',
      consent: 'Tick this box so we can contact you about this event.'
    };
    function isValid(f) {
      if (f.type === 'checkbox') return f.checked;
      var v = f.value.trim();
      if (f.name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (f.name === 'phone') return /^[+()\d\s.-]+$/.test(v) && /^\d{10,15}$/.test(v.replace(/\D/g, ''));
      return !!v;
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
    // Event pass: show the attendee's details as they are typed
    function pass() {
      var v = function (n) { return form.elements[n].value.trim(); };
      $('#pass-name').textContent = v('name') || 'Your name';
      $('#pass-role').textContent = [v('designation'), v('company')].filter(Boolean).join(', ') || 'Designation, Company';
    }
    form.addEventListener('input', pass);
    pass();
    function say(text, isError) {
      status.textContent = text;
      status.classList.toggle('is-error', !!isError);
    }
    function offerEmail(data) {
      var body = 'Event: ' + ev.title + '\nDate: ' + day(ev) + '\nAttending: ' + data.get('attendance') + '\nName: ' + data.get('name') +
        '\nEmail: ' + data.get('email') + '\nPhone: ' + data.get('phone') + '\nCompany: ' + data.get('company') + '\nDesignation: ' + data.get('designation');
      var link = document.createElement('a');
      link.href = 'mailto:info@multirecruit.com?subject=' + encodeURIComponent('Registration: ' + ev.title) + '&body=' + encodeURIComponent(body);
      link.textContent = 'Send your registration by email';
      say('Online registration is not available yet, so nothing has been sent. ');
      status.appendChild(link);
    }
    function done(preview) {
      $('#reg-done-text').textContent = 'We have received your registration for ' + ev.title + ' on ' + day(ev) + '. We will email you the details.';
      $('#reg-preview').hidden = !preview;
      form.hidden = true;
      $('#reg-done').hidden = false;
      $('#reg-done').focus({ preventScroll: true });
      $('#register').scrollIntoView();
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      say('');
      var bad = fields.filter(function (f) { return !check(f); });
      if (bad.length) { bad[0].focus(); return; }
      var data = new FormData(form);
      data.append('event', ev.title);
      // Not connected yet: samples preview the success message, real events offer email
      if (!DATA.formEndpoint) { if (ev.sample) done(true); else offerEmail(data); return; }
      submit.disabled = true;
      submit.textContent = 'Sending…';
      fetch(DATA.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function (json) {
          // Contact Form 7 answers 200 even when it rejects a message
          if (json.status && json.status !== 'mail_sent') throw new Error(json.status);
          done();
        })
        .catch(function () { say('We could not send your registration. Please try again, or email info@multirecruit.com.', true); })
        .then(function () { submit.disabled = false; submit.textContent = 'Register Now'; });
    });
  }
})();
