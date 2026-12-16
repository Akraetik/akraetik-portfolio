/* Contact page: the form posts to the AWS contact API in data.js.
   With no contactFormUrl set, the page shows the email address instead. */
(function () {
  var AK = window.AK;
  var site = AK.data.site;
  var email = site.contactEmail;
  var validEmail = !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  var formUrl = AK.safeUrl(site.contactFormUrl);

  if (validEmail) {
    var row = document.getElementById('reach-email-row');
    var link = document.getElementById('reach-email');
    if (row && link) { link.setAttribute('href', 'mailto:' + email); link.textContent = email; row.hidden = false; }
    var offBtn = document.getElementById('form-off-email');
    if (offBtn) { offBtn.setAttribute('href', 'mailto:' + email); offBtn.textContent = 'Email me'; }
  }

  var form = document.getElementById('contact-form');
  var off = document.getElementById('form-off');
  if (!form || !formUrl) return; // keep the email box
  form.hidden = false;
  if (off) off.hidden = true;

  var opened = Date.now();
  var send = document.getElementById('cf-send');
  var status = document.getElementById('cf-status');
  var fields = {
    name: document.getElementById('cf-name'),
    email: document.getElementById('cf-email'),
    message: document.getElementById('cf-message')
  };
  var fallback = validEmail ? ' Email me at ' + email + ' instead.' : ' Message me on X instead.';

  function say(text, isError) {
    status.textContent = text;
    status.className = 'form-status' + (isError ? ' is-error' : '');
  }

  function check() {
    var name = fields.name.value.trim();
    var from = fields.email.value.trim();
    var msg = fields.message.value.trim();
    if (!name) return ['name', 'Add your name.'];
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(from)) return ['email', 'Add an email I can write back to.'];
    if (!msg) return ['message', 'Write a message.'];
    return null;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var problem = check();
    if (problem) {
      say(problem[1], true);
      fields[problem[0]].focus();
      return;
    }
    send.disabled = true;
    send.textContent = 'Sending...';
    say('', false);
    fetch(formUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        message: fields.message.value.trim(),
        website: document.getElementById('cf-website').value,
        elapsed: Date.now() - opened
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) { return { ok: r.ok && body.ok }; });
    }).then(function (res) {
      if (!res.ok) throw new Error('not sent');
      form.innerHTML = '<p class="form-done">Thanks. Your message is on its way.</p>';
    }).catch(function () {
      send.disabled = false;
      send.textContent = 'Send message';
      say('That did not send.' + fallback, true);
    });
  });
})();
