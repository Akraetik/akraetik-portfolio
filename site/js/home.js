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
        '<span class="card-series">' + esc(t.seriesList) + '</span>' +
        '<span class="card-cta">See videos <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>' +
        '</a>';
    }).join('');
  }
})();
