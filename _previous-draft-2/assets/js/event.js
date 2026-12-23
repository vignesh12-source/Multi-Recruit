/* Multi Recruit event landing page */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $('[data-year]').textContent = new Date().getFullYear();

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

  /* ---------- Thought leaders: show the first nine, then all ---------- */
  var people = $('#people');
  var more = $('#more');
  people.classList.add('is-short');
  more.hidden = false;
  more.addEventListener('click', function () {
    var short = people.classList.toggle('is-short');
    more.setAttribute('aria-expanded', !short);
    more.textContent = short ? 'Show All ' + people.children.length + ' Leaders' : 'Show Fewer Leaders';
    if (short) $('#leaders').scrollIntoView();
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
  var messages = {
    name: 'Enter your full name.',
    email: 'Enter a valid email address, such as name@company.com.',
    phone: 'Enter a valid phone number, including the country code if outside India.',
    company: 'Enter your company name.',
    'job-title': 'Enter your job title.',
    consent: 'Tick this box so we can contact you about our events.'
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

  // Until data-endpoint is set, the visitor can send the same details by email
  function offerEmail(data) {
    var body = 'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\nPhone: ' + data.get('phone') +
      '\nCompany: ' + data.get('company') + '\nJob title: ' + data.get('job-title') + '\nPreferred format: ' + data.get('attendance');
    var link = document.createElement('a');
    link.href = 'mailto:info@multirecruit.com?subject=' + encodeURIComponent('Registration for the next Multi Recruit event') + '&body=' + encodeURIComponent(body);
    link.textContent = 'Send your registration by email';
    say('Online registration is not available yet, so nothing has been sent. ');
    status.appendChild(link);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    say('');
    var bad = fields.filter(function (f) { return !check(f); });
    if (bad.length) { bad[0].focus(); return; }
    var data = new FormData(form);
    data.append('source', document.title);
    var endpoint = form.dataset.endpoint;
    if (!endpoint) { offerEmail(data); return; }
    submit.disabled = true;
    submit.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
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
