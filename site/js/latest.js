/*
  akraetik.com | Latest posts from akraetik.life

  akraetik.life publishes a feed script for each site. This page loads the one
  named in data.js (site.feedUrl) and shows the three newest posts.

  The feed is read in a forgiving way, because the field names come from akraetik.life:
    - posts can arrive in window.SITE.posts (the same way danielmckinlay.com reads its feed),
      or in window.AKRAETIK_FEED, as an array or as { posts: [...] }
    - each post can use title, date, tags or tag, excerpt or summary or body,
      and url or link
  If the feed doesn't load, the section says so and the akraetik.life band still works.
*/
(function () {
  var AK = window.AK;
  var esc = AK.esc;
  var box = document.getElementById('latest-posts');
  if (!box) return;
  var blog = AK.data.site.blog;
  var feedUrl = AK.safeUrl(AK.data.site.feedUrl);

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

  function normalize(p) {
    var tags = p.tags || p.tag || p.categories || [];
    if (typeof tags === 'string') tags = [tags];
    var text = String(first(p, ['excerpt', 'summary', 'short', 'body', 'content', 'text']))
      .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (text.length > 180) text = text.slice(0, 177).replace(/\s+\S*$/, '') + '...';
    return {
      title: first(p, ['title', 'headline']) || 'Untitled post',
      date: first(p, ['date', 'published', 'publishedAt', 'createdAt', 'created_at']),
      tag: tags[0] || '',
      text: text,
      link: AK.safeUrl(first(p, ['url', 'link', 'permalink'])) || blog
    };
  }

  function render() {
    var posts = asList(window.SITE.posts).slice(before)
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
