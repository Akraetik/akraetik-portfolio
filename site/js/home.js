/* akraetik.com | home page */
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var topics = AK.topics();

  // Headline words take the colors of the first four topics.
  document.querySelectorAll('[data-word]').forEach(function (el) {
    var t = topics[Number(el.getAttribute('data-word'))];
    if (t) el.style.color = t.color;
  });

  // Topic cards. Each opens the portfolio with only that topic checked.
  var cards = document.getElementById('topic-cards');
  if (cards) {
    cards.innerHTML = topics.map(function (t) {
      return '<a class="card" href="/portfolio/?topics=' + encodeURIComponent(t.id) + '" style="--c: ' + esc(t.color) + '">' +
        AK.iconSvg(t.id, 'card-icon') +
        '<span class="card-status">' + esc(t.status) + '</span>' +
        '<span class="card-name">' + esc(t.name) + '</span>' +
        '<span class="card-blurb">' + esc(t.blurb) + '</span>' +
        '<span class="card-grow"></span>' +
        (t.seriesList ? '<span class="card-series">' + esc(t.seriesList) + '</span>' : '') +
        '<span class="card-cta">' + (t.uploads ? 'See videos' : 'See topic') + ' <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>' +
        '</a>';
    }).join('');
  }
})();

/* Featured video. Uses data.js "featured", or the newest video when that is null. */
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var box = document.getElementById('featured-video');
  if (!box) return;
  var v = AK.data.featured || AK.videos()[0];
  if (!v || !v.title) return; // keep the "coming soon" frame
  var t = AK.topicById(v.topic);
  var url = AK.safeUrl(v.url);
  var thumb = AK.thumbUrl(v);
  var meta = [t ? t.name : '', v.length, AK.formatDate(v.date)].filter(Boolean).join(' | ');
  var frame = '<div class="video-frame">' +
    (thumb ? '<img src="' + esc(thumb) + '" alt="" loading="lazy">' : '') +
    '<span class="video-badge">Featured</span>' +
    '<span class="play-dot" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg></span>' +
    '</div>';
  var inner = frame + '<p class="featured-title">' + esc(v.title) + '</p><p class="featured-meta">' + esc(meta) + '</p>';
  box.innerHTML = url
    ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="Watch ' + esc(v.title) + '">' + inner + '</a>'
    : inner;
})();

/* Contact. The email button and address show only when data.js has a valid contactEmail. */
(function () {
  var AK = window.AK;
  var email = AK.data.site.contactEmail;
  var buttons = document.getElementById('contact-buttons');
  var line = document.getElementById('contact-email');
  if (!buttons || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  buttons.insertAdjacentHTML('beforeend', '<a class="btn btn-ghost" href="mailto:' + AK.esc(email) + '">Email me</a>');
  if (line) { line.textContent = email; line.hidden = false; }
})();
