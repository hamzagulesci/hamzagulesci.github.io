// Picks Turkish or English for the whole site: ?lang= in the address, then the visitor's last choice, then the
// browser language. Only a choice made with the language button is stored; ?lang= travels along in the links.
(function () {
  var root = document.documentElement;
  function valid(lang) { return lang === "tr" || lang === "en" ? lang : null; }
  function stored() { try { return valid(localStorage.getItem("lang")); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  function apply(lang) {
    root.classList.remove("tr", "en");
    root.classList.add(lang);
    root.lang = lang;
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
  }
  var query = valid(new URLSearchParams(location.search).get("lang"));
  var browser = (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  apply(query || stored() || browser);

  document.addEventListener("click", function (event) {
    var menu = document.querySelector("details.lang");
    var button = event.target.closest("[data-set]");
    if (button) {
      var chosen = button.getAttribute("data-set");
      remember(chosen);
      apply(chosen);
      if (query) { query = null; history.replaceState(null, "", location.pathname + location.hash); }
      menu.open = false;
      menu.querySelector("summary").focus();
      return;
    }
    if (menu && menu.open && !menu.contains(event.target)) menu.open = false;
    var link = event.target.closest("a[href]");
    if (query && link && link.origin === location.origin && link.pathname !== location.pathname) {
      var url = new URL(link.href);
      url.searchParams.set("lang", query);
      link.href = url.href;
    }
  });
  document.addEventListener("keydown", function (event) {
    var menu = document.querySelector("details.lang");
    if (event.key === "Escape" && menu && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
  // A page brought back with the browser's back button may still show the earlier language.
  window.addEventListener("pageshow", function (event) { if (event.persisted) apply(query || stored() || browser); });
})();
