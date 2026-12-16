/*
  akraetik.com | channels page
  One tab per topic, in the same order as the home page.
  /channels/?topic=music opens on the Music tab.
*/
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var TOPICS = AK.topics();
  var tabsEl = document.getElementById('tabs');
  var panelEl = document.getElementById('panel');
  if (!tabsEl || !panelEl) return;

  var current = AK.param('topic');
  if (!TOPICS.some(function (t) { return t.id === current; })) current = TOPICS[0].id;

  function vars(t) { return '--c: ' + esc(t.color) + '; --t: ' + esc(t.tint); }

  function render(focusTab) {
    var t = TOPICS.filter(function (x) { return x.id === current; })[0];
    tabsEl.innerHTML = TOPICS.map(function (x) {
      var on = x.id === current;
      return '<button type="button" class="tab" role="tab" id="tab-' + esc(x.id) + '" data-id="' + esc(x.id) + '" aria-controls="panel" aria-selected="' + on + '" tabindex="' + (on ? '0' : '-1') + '" style="' + vars(x) + '">' +
        '<span class="tab-dot" aria-hidden="true"></span>' + esc(x.label) + '</button>';
    }).join('');

    panelEl.setAttribute('style', vars(t));
    panelEl.setAttribute('aria-labelledby', 'tab-' + t.id);
    panelEl.innerHTML =
      '<div class="panel-head"><div class="panel-text">' +
      '<h2 class="panel-name">' + esc(t.name) + '</h2>' +
      '<p class="panel-blurb">' + esc(t.blurb) + '</p></div>' +
      '<p class="panel-status">' + esc(t.status) + '</p></div>' +
      '<div class="rows">' + t.channels.map(function (r) {
        var url = AK.safeUrl(r.url);
        var name = r.name || (r.platform + ' channel');
        return '<div class="row"><div class="row-label">' +
          '<span class="row-platform">' + esc(r.platform) + '</span>' +
          '<span class="row-name">' + esc(name) + '</span></div>' +
          (url
            ? '<a class="row-link" href="' + esc(url) + '" target="_blank" rel="noopener">Open channel<span class="visually-hidden">: ' + esc(name) + ' on ' + esc(r.platform) + '</span></a>'
            : '<span class="row-soon">Link coming soon</span>') +
          '</div>';
      }).join('') + '</div>' +
      '<div class="panel-foot">' +
      '<a class="btn" href="/portfolio/?topics=' + encodeURIComponent(t.id) + '">See ' + esc(t.label) + ' in the portfolio</a>' +
      '<span class="panel-series">' + esc(t.seriesList) + '</span></div>';

    var q = current === TOPICS[0].id ? '' : '?topic=' + encodeURIComponent(current);
    history.replaceState(null, '', window.location.pathname + q);
    if (focusTab) document.getElementById('tab-' + current).focus();
  }

  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.tab');
    if (!b) return;
    current = b.getAttribute('data-id');
    render(true);
  });

  // Arrow keys move between tabs, as screen reader users expect.
  tabsEl.addEventListener('keydown', function (e) {
    var ids = TOPICS.map(function (t) { return t.id; });
    var i = ids.indexOf(current);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') i = (i + 1) % ids.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') i = (i - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = ids.length - 1;
    else return;
    e.preventDefault();
    current = ids[i];
    render(true);
  });

  // Email shows only when data.js has one.
  var email = AK.data.site.contactEmail;
  var card = document.getElementById('contact-card');
  if (card && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    card.querySelector('a').outerHTML = '<a href="mailto:' + esc(email) + '">' + esc(email) + '</a>';
  }

  render(false);
})();
