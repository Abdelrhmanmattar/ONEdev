/* أنيميشن تحميل بلوجو ONE — بيتحط مباشرة بعد <body> */
(function () {
  // اللغة والاتجاه قبل ظهور أي محتوى
  var lang = new URLSearchParams(location.search).get("lang");
  try { if (!lang) lang = localStorage.getItem("one_lang"); } catch (e) {}
  if (lang === "en") { document.documentElement.lang = "en"; document.documentElement.dir = "ltr"; }
  // التصميم: ?theme=a|b|c للمعاينة، وإلا التصميم المختار من لوحة التحكم
  var th = new URLSearchParams(location.search).get("theme");
  try {
    if (/^[abcd]$/.test(th || "")) localStorage.setItem("one_theme", th);
    else th = localStorage.getItem("one_theme") || (JSON.parse(localStorage.getItem("one_settings") || "{}").theme) || "a";
  } catch (e) { th = th || "a"; }
  document.documentElement.setAttribute("data-theme", /^[abcd]$/.test(th) ? th : "a");
  var full = true;
  try { full = !sessionStorage.getItem("one_seen"); sessionStorage.setItem("one_seen", "1"); } catch (e) {}
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var el = document.createElement("div");
  el.id = "loader";
  el.setAttribute("role", "status");
  el.innerHTML =
    '<span class="sr-only">' + (lang === "en" ? "Loading" : "جارٍ التحميل") + '</span>' +
    '<svg viewBox="0 0 250 120" aria-hidden="true">' +
      '<circle class="lo-o" cx="38" cy="40" r="28" fill="none" stroke="#fff" stroke-width="11" transform="rotate(-60 38 40)"/>' +
      '<path class="lo-n" d="M86 72V12l50 56V8" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="miter"/>' +
      '<rect class="lo-e lo-e1" x="156" y="8" width="84" height="11" fill="#fff"/>' +
      '<rect class="lo-e lo-e2" x="156" y="34.5" width="84" height="11" fill="#fff"/>' +
      '<rect class="lo-e lo-e3" x="156" y="61" width="84" height="11" fill="#fff"/>' +
      '<text class="lo-t" x="125" y="104" text-anchor="middle" fill="#EE8448" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="21" letter-spacing="5">DEVELOPMENT</text>' +
      '<rect class="lo-line" x="60" y="114" width="130" height="2" fill="#EE8448" opacity=".6"/>' +
    '</svg>';
  if (!full) el.style.setProperty("--speed", "0.5");
  document.body.prepend(el);
  document.body.classList.add("loading");
  var minTime = reduce ? 150 : (full ? 1800 : 550);
  if (!full && !reduce) el.querySelectorAll("*").forEach(function (n) { n.style.animationDuration = "0.3s"; n.style.animationDelay = "0s"; });
  var start = Date.now();
  var finished = false;
  function done() {
    if (finished) return; finished = true;
    setTimeout(function () {
      el.classList.add("hide");
      document.body.classList.remove("loading");
      document.body.classList.add("ready");
      setTimeout(function () { el.remove(); }, 600);
    }, Math.max(0, minTime - (Date.now() - start)));
  }
  if (document.readyState === "complete") done(); else window.addEventListener("load", done);
  setTimeout(done, 4000); // أمان لو صورة اتأخرت
})();
