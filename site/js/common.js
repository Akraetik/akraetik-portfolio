/* akraetik.com | helpers shared by every page */
(function () {
  var D = window.AKRAETIK;

  // Faded background icons on the topic cards. 100 x 100 stroke drawings.
  var ICONS = {
    airsoft: { path: 'M6 44 L24 46 L24 56 L8 60 Z M24 44 L58 44 L58 54 L24 54 Z M30 44 L30 40 L50 40 L50 44 M58 45 L82 45 L82 53 L58 53 Z M82 49 L96 49 M78 45 L78 39 M36 54 L32 66 L38 66 L41 54 M44 54 L46 70 L53 69 L52 54', rotate: 'rotate(-45 50 50)' },
    humor: { path: 'M50 12 A38 38 0 1 1 49.9 12 Z M30 42 Q37 34 44 42 M56 42 Q63 34 70 42 M30 56 L70 56 Q50 82 30 56 Z' },
    travel: { path: 'M8 66 L8 34 Q8 26 16 26 L70 26 L88 44 L92 46 L92 66 L83 66 M65 66 L35 66 M17 66 L8 66 M16 34 L40 34 L40 46 L16 46 Z M46 34 L66 34 L78 46 L46 46 Z M17 68 A9 9 0 1 0 35 68 A9 9 0 1 0 17 68 Z M65 68 A9 9 0 1 0 83 68 A9 9 0 1 0 65 68 Z' },
    faith: { path: 'M44 10 L56 10 L56 28 L74 28 L74 40 L56 40 L56 90 L44 90 L44 40 L26 40 L26 28 L44 28 Z' },
    music: { path: 'M38.3 40.8 A17 17 0 1 0 38.3 59.2 A12 12 0 1 0 38.3 40.8 Z M30 50 A5 5 0 1 0 40 50 A5 5 0 1 0 30 50 Z M18 45 L18 55 M58 47 L86 47 L86 53 L58 53 M86 45 L97 42 L97 58 L86 55 Z', rotate: 'rotate(-45 50 50)' },
    tech: { path: 'M20 22 L80 22 L80 62 L20 62 Z M26 28 L74 28 L74 56 L26 56 Z M10 70 L90 70 L84 78 L16 78 Z M44 74 L56 74' }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Only allow http(s) links from data and feeds.
  function safeUrl(u) {
    return /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
  }

  function byNewest(a, b) {
    return String(b.date || '').localeCompare(String(a.date || ''));
  }

  // Topics sorted by video count, most first. Ties keep the order in data.js.
  // Series names still in [BRACKETS] never show. A topic with no videos says "Coming soon".
  function topics() {
    var counts = {};
    (D.videos || []).forEach(function (v) { counts[v.topic] = (counts[v.topic] || 0) + 1; });
    return D.topics.map(function (t, i) {
      var out = Object.assign({ uploads: counts[t.id] || 0, rank: i }, t);
      out.series = t.series.filter(function (s) { return !/\[[^\]]*\]/.test(s); });
      out.status = t.status || (!out.uploads ? 'Coming soon' : out.series.length ? out.series.length + ' series' : out.uploads + (out.uploads === 1 ? ' video' : ' videos'));
      out.seriesList = out.series.join(' | ');
      return out;
    }).sort(function (a, b) { return (b.uploads - a.uploads) || (a.rank - b.rank); });
  }

  function topicById(id) {
    return topics().filter(function (t) { return t.id === id; })[0] || null;
  }

  function videos() {
    return (D.videos || []).slice().sort(byNewest);
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
    if (isNaN(d)) return String(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function thumbUrl(v) {
    if (v.thumb) return safeUrl(v.thumb);
    if (v.youtubeId && /^[\w-]{6,20}$/.test(v.youtubeId)) return 'https://i.ytimg.com/vi/' + v.youtubeId + '/hqdefault.jpg';
    return '';
  }

  function platformOf(url) {
    if (/youtube\.com|youtu\.be/i.test(url || '')) return 'YouTube';
    if (/rumble\.com/i.test(url || '')) return 'Rumble';
    return '';
  }

  function iconSvg(id, cls) {
    var ic = ICONS[id];
    if (!ic) return '';
    return '<svg aria-hidden="true" class="' + (cls || '') + '" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<g transform="' + (ic.rotate || '') + '"><path d="' + ic.path + '"></path></g></svg>';
  }

  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  window.AK = {
    data: D,
    esc: esc,
    safeUrl: safeUrl,
    topics: topics,
    topicById: topicById,
    videos: videos,
    formatDate: formatDate,
    thumbUrl: thumbUrl,
    platformOf: platformOf,
    iconSvg: iconSvg,
    param: param
  };
})();
