// Picks Turkish or English: ?lang= in the address, then the visitor's last choice, then the browser language.
(function () {
  var root = document.documentElement;
  function stored() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  function apply(lang) {
    root.classList.remove("tr", "en");
    root.classList.add(lang);
    root.lang = lang;
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
  }
  var query = new URLSearchParams(location.search).get("lang");
  var browser = (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  var lang = query === "tr" || query === "en" ? query : (stored() || browser);
  apply(lang === "en" ? "en" : "tr");

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set]");
    if (!button) return;
    var chosen = button.getAttribute("data-set");
    remember(chosen);
    apply(chosen);
  });
})();
