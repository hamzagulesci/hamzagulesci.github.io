// Copyright years in the footer: the first year is fixed, the last one is this year ("2026", then "2026–2027").
// Without JavaScript the page keeps the first year.
(function () {
  var year = new Date().getFullYear();
  document.querySelectorAll("[data-since]").forEach(function (span) {
    var first = Number(span.getAttribute("data-since"));
    span.textContent = year > first ? first + "–" + year : String(first);
  });
})();
