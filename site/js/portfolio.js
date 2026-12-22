/*
  akraetik.com | portfolio page
  One row per checked topic, newest video first. Rows scroll sideways.
  The page address keeps the choices, so a link like /portfolio/?topics=music opens with Music checked.
*/
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var TOPICS = AK.topics();
  var ALL = TOPICS.map(function (t) { return t.id; });
  var VIDEOS = AK.videos();

  var checksEl = document.getElementById('checks');
  var seriesEl = document.getElementById('series');
  var countEl = document.getElementById('count');
  var shelvesEl = document.getElementById('shelves');
  if (!checksEl || !shelvesEl) return;

  // Starting choices from the address.
  var asked = (AK.param('topics') || '').split(',').filter(function (id) { return ALL.indexOf(id) !== -1; });
  var state = { checked: asked.length ? ALL.filter(function (id) { return asked.indexOf(id) !== -1; }) : ALL.slice(), series: 'all' };
  if (state.checked.length === 1) {
    var s0 = AK.param('series');
    var t0 = TOPICS.filter(function (t) { return t.id === state.checked[0]; })[0];
    if (s0 && t0.series.indexOf(s0) !== -1) state.series = s0;
  }

  var ARROW_L = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"></path></svg>';
  var ARROW_R = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"></path></svg>';
  var PLAY = '<svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><path d="M10 8.5v7l6-3.5z"></path></svg>';
  var TICK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1C1916" stroke-width="3"><path d="M5 12l5 5 9-10"></path></svg>';

  function vars(t) { return '--c: ' + esc(t.color) + '; --t: ' + esc(t.tint); }

  function saveAddress() {
    var q = new URLSearchParams();
    if (state.checked.length !== ALL.length) q.set('topics', state.checked.join(','));
    if (state.checked.length === 1 && state.series !== 'all') q.set('series', state.series);
    var s = q.toString();
    history.replaceState(null, '', window.location.pathname + (s ? '?' + s.replace(/%2C/g, ',') : ''));
  }

  function tile(v, t, i) {
    var url = AK.safeUrl(v.url);
    var thumb = AK.thumbUrl(v);
    var meta = [v.series, AK.platformOf(url), AK.formatDate(v.date)].filter(Boolean).join(' | ');
    var inner = '<div class="thumb">' +
      (thumb ? '<img src="' + esc(thumb) + '" alt="" loading="lazy">' : PLAY) +
      (i === 0 ? '<span class="thumb-badge">Newest</span>' : '') +
      (v.length ? '<span class="thumb-length">' + esc(v.length) + '</span>' : '') +
      '</div>' +
      '<p class="tile-title">' + esc(v.title) + '</p>' +
      (meta ? '<p class="tile-meta">' + esc(meta) + '</p>' : '');
    return url
      ? '<a class="tile" href="' + esc(url) + '" target="_blank" rel="noopener">' + inner + '</a>'
      : '<div class="tile">' + inner + '</div>';
  }

  function soonTile(t, filtered) {
    var title = filtered ? 'No videos in this series yet' : 'First videos coming soon';
    var meta = filtered ? 'Pick All series to see the rest' : 'Find the channel to follow along';
    var inner = '<div class="thumb">' + PLAY + '</div><p class="tile-title">' + title + '</p><p class="tile-meta">' + meta + '</p>';
    return filtered
      ? '<div class="tile tile-soon">' + inner + '</div>'
      : '<a class="tile tile-soon" href="/channels/?topic=' + encodeURIComponent(t.id) + '">' + inner + '</a>';
  }

  function render() {
    var checked = state.checked;
    var one = checked.length === 1 ? TOPICS.filter(function (t) { return t.id === checked[0]; })[0] : null;
    var sel = one ? state.series : 'all';
    var allOn = checked.length === ALL.length;

    checksEl.innerHTML =
      '<button type="button" class="check check-all" data-action="all" aria-pressed="' + allOn + '">All topics</button>' +
      TOPICS.map(function (t) {
        var on = checked.indexOf(t.id) !== -1;
        return '<button type="button" class="check" data-action="toggle" data-id="' + esc(t.id) + '" aria-pressed="' + on + '" style="' + vars(t) + '">' +
          '<span class="check-box" aria-hidden="true">' + (on ? TICK : '') + '</span>' + esc(t.label) + '</button>';
      }).join('');

    seriesEl.innerHTML = one
      ? '<div class="series-panel" style="' + vars(one) + '">' +
        '<p class="series-name">' + esc(one.name) + '</p>' +
        '<p class="series-blurb">' + esc(one.blurb) + '</p>' +
        '<div class="chips" role="group" aria-label="Filter by series">' +
        (one.series.length ? ['all'].concat(one.series) : []).map(function (s) {
          return '<button type="button" class="chip" data-action="series" data-id="' + esc(s) + '" aria-pressed="' + (s === sel) + '">' + esc(s === 'all' ? 'All series' : s) + '</button>';
        }).join('') +
        '</div></div>'
      : '';

    var total = 0;
    var rows = TOPICS.filter(function (t) { return checked.indexOf(t.id) !== -1; }).map(function (t) {
      var list = VIDEOS.filter(function (v) { return v.topic === t.id && (sel === 'all' || v.series === sel); });
      total += list.length;
      var hasAny = VIDEOS.some(function (v) { return v.topic === t.id; });
      var body = list.length ? list.map(function (v, i) { return tile(v, t, i); }).join('') : soonTile(t, hasAny);
      return '<section class="shelf-wrap" aria-labelledby="row-' + esc(t.id) + '" style="' + vars(t) + '">' +
        '<div class="shelf-head">' +
        '<div class="shelf-title"><h2 class="shelf-name" id="row-' + esc(t.id) + '">' + esc(t.name) + '</h2>' +
        '<span class="shelf-count">' + list.length + (list.length === 1 ? ' video' : ' videos') + (list.length ? ' | Newest first' : '') + '</span></div>' +
        '<div class="shelf-arrows">' +
        '<button type="button" class="arrow" data-action="prev" data-id="' + esc(t.id) + '" aria-label="Scroll ' + esc(t.name) + ' left">' + ARROW_L + '</button>' +
        '<button type="button" class="arrow arrow-next" data-action="next" data-id="' + esc(t.id) + '" aria-label="Scroll ' + esc(t.name) + ' right">' + ARROW_R + '</button>' +
        '</div></div>' +
        '<div class="shelf" id="shelf-' + esc(t.id) + '" tabindex="0" aria-label="' + esc(t.name) + ' videos">' + body + '</div>' +
        '</section>';
    });

    shelvesEl.innerHTML = checked.length ? rows.join('') : '<p class="empty">Check a topic to see videos.</p>';
    countEl.textContent = checked.length === 0
      ? 'No topics checked'
      : checked.length + (checked.length === 1 ? ' topic | ' : ' topics | ') + total + (total === 1 ? ' video' : ' videos');

    updateArrows();
    saveAddress();
  }

  // Hide arrows when a row fits, and grey out the end you're already at.
  function updateArrows() {
    shelvesEl.querySelectorAll('.shelf').forEach(function (shelf) {
      var wrap = shelf.closest('.shelf-wrap');
      var arrows = wrap.querySelector('.shelf-arrows');
      var max = shelf.scrollWidth - shelf.clientWidth;
      arrows.hidden = max <= 2;
      wrap.querySelector('[data-action="prev"]').disabled = shelf.scrollLeft <= 2;
      wrap.querySelector('[data-action="next"]').disabled = shelf.scrollLeft >= max - 2;
    });
  }

  function refocus(action, id) {
    var sel = '[data-action="' + action + '"]' + (id ? '[data-id="' + CSS.escape(id) + '"]' : '');
    var el = document.querySelector(sel);
    if (el) el.focus();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-action]');
    if (!b) return;
    var action = b.getAttribute('data-action');
    var id = b.getAttribute('data-id');
    if (action === 'all') {
      state.checked = ALL.slice(); state.series = 'all';
    } else if (action === 'toggle') {
      var has = state.checked.indexOf(id) !== -1;
      state.checked = has
        ? state.checked.filter(function (x) { return x !== id; })
        : ALL.filter(function (x) { return x === id || state.checked.indexOf(x) !== -1; });
      state.series = 'all';
    } else if (action === 'series') {
      state.series = id;
    } else if (action === 'prev' || action === 'next') {
      var shelf = document.getElementById('shelf-' + id);
      if (shelf) shelf.scrollBy({ left: (action === 'next' ? 1 : -1) * shelf.clientWidth * 0.85, behavior: 'smooth' });
      return;
    } else {
      return;
    }
    render();
    refocus(action, id);
  });

  shelvesEl.addEventListener('scroll', function (e) {
    if (e.target.classList && e.target.classList.contains('shelf')) updateArrows();
  }, true);
  window.addEventListener('resize', updateArrows);

  render();
})();
