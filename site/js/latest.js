/*
  akraetik.com | Latest posts from akraetik.life

  akraetik.life publishes a feed script for each site. This page loads the one
  named in data.js (site.feedUrl) and shows the three newest posts.

  akraetik.life writes feeds/akraetik-com.js. That script adds its posts to
  window.AKRAETIK.posts. Each post has id, title, body, tags, primary, at and url.
  The body uses akraetik.life's light markup: **bold**, *italic*, [label](url) and > quotes.

  Older shapes still work: posts in window.SITE.posts (the way danielmckinlay.com reads
  its feed) or in window.AKRAETIK_FEED, as an array or as { posts: [...] }.
  If the feed doesn't load, the section says so and the akraetik.life band still works.
*/
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var box = document.getElementById('latest-posts');
  if (!box) return;
  var blog = AK.data.site.blog;
  var feedUrl = AK.safeUrl(AK.data.site.feedUrl);

  var D = window.AKRAETIK || {};
  var ownBefore = Array.isArray(D.posts) ? D.posts.length : 0;
  window.SITE = window.SITE || {};
  if (!Array.isArray(window.SITE.posts)) window.SITE.posts = [];
  var before = window.SITE.posts.length;

  function asList(x) {
    if (Array.isArray(x)) return x;
    if (x && Array.isArray(x.posts)) return x.posts;
    return [];
  }

  function first(o, keys) {
    for (var i = 0; i < keys.length; i++) if (o[keys[i]]) return o[keys[i]];
    return '';
  }

  function colorFor(tag) {
    var key = String(tag || '').toLowerCase();
    if (key === 'christianity') key = 'faith';
    var hit = AK.topics().filter(function (t) { return t.id === key || t.label.toLowerCase() === key; })[0];
    return hit ? hit.color : '';
  }

  // akraetik.life's light markup to plain text: [label](url), **bold**, *italic*, > quotes.
  function plainText(s) {
    return String(s || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '$1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/(^|[^*\w])\*([^*]+)\*(?![*\w])/g, '$1$2')
      .replace(/^\s*>\s?/gm, '');
  }

  function normalize(p) {
    var tags = p.tags || p.tag || p.categories || [];
    if (typeof tags === 'string') tags = [tags];
    var raw = first(p, ['excerpt', 'summary', 'short', 'body', 'content', 'text']);
    if (Array.isArray(raw)) raw = raw.join('\n\n');
    var text = plainText(raw).replace(/\s+/g, ' ').trim();
    var title = first(p, ['title', 'headline']);
    if (!title && text) {
      // akraetik.life allows posts with no title. Use the start of the text instead.
      title = text.length > 60 ? text.slice(0, 57).replace(/\s+\S*$/, '') + '...' : text;
      text = text.length > 60 ? text : '';
    }
    if (text.length > 180) text = text.slice(0, 177).replace(/\s+\S*$/, '') + '...';
    return {
      title: title || 'Untitled post',
      date: first(p, ['at', 'date', 'published', 'publishedAt', 'createdAt', 'created_at', 'sortAt']),
      tag: p.primary || tags[0] || '',
      text: text,
      link: AK.safeUrl(first(p, ['url', 'link', 'permalink'])) || blog
    };
  }

  function render() {
    var own = (window.AKRAETIK && Array.isArray(window.AKRAETIK.posts)) ? window.AKRAETIK.posts.slice(ownBefore) : [];
    var posts = own
      .concat(asList(window.SITE.posts).slice(before))
      .concat(asList(window.AKRAETIK_FEED))
      .map(normalize)
      .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })
      .slice(0, 3);
    if (!posts.length) {
      box.innerHTML = '<p class="posts-empty">New posts show up here once akraetik.life publishes them.</p>';
      return;
    }
    box.innerHTML = posts.map(function (p) {
      var c = colorFor(p.tag);
      var meta = [p.tag, AK.formatDate(p.date)].filter(Boolean).join(' | ');
      return '<article class="post"' + (c ? ' style="--c: ' + esc(c) + '"' : '') + '>' +
        (meta ? '<p class="post-meta">' + esc(meta) + '</p>' : '') +
        '<h3 class="post-title">' + esc(p.title) + '</h3>' +
        (p.text ? '<p class="post-text">' + esc(p.text) + '</p>' : '') +
        '<a class="post-link" href="' + esc(p.link) + '">Read more<span class="visually-hidden">: ' + esc(p.title) + '</span></a>' +
        '</article>';
    }).join('');
  }

  if (!feedUrl) { render(); return; }
  var done = false;
  function finish() { if (!done) { done = true; render(); } }
  var s = document.createElement('script');
  s.src = feedUrl;
  s.async = true;
  s.onload = finish;
  s.onerror = finish;
  setTimeout(finish, 6000);
  document.body.appendChild(s);
})();
