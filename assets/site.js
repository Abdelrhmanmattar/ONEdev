/* ===== الأجزاء المشتركة: الهيدر، الفوتر، الكروت، الحاسبة، الفورم، SEO، الأنيميشن ===== */
const settings = Store.settings();
const projects = Store.projects();
const areas = Store.areas();
const areaById = Object.fromEntries(areas.map(a => [a.id, a]));
const page = document.body.dataset.page || "";
const CUR = IS_EN ? (settings.currency_en || "EGP") : settings.currency;
const A = id => areaById[id] || {};

/* اللوجو بلون النص الحالي (أبيض فوق الصور، أخضر على الخلفية الفاتحة) */
const LOGO = (h = 44, dev = "#D4913A") => `<svg viewBox="0 0 250 120" height="${h}" role="img" aria-label="ONE Development">
  <circle cx="38" cy="40" r="28" fill="none" stroke="currentColor" stroke-width="11" transform="rotate(-60 38 40)"/>
  <path d="M86 72V12l50 56V8" fill="none" stroke="currentColor" stroke-width="11"/>
  <rect x="156" y="8" width="84" height="11" fill="currentColor"/><rect x="156" y="34.5" width="84" height="11" fill="currentColor"/><rect x="156" y="61" width="84" height="11" fill="currentColor"/>
  <text x="125" y="104" text-anchor="middle" fill="${dev}" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="21" letter-spacing="5">DEVELOPMENT</text></svg>`;

const ARR = '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const ICON = {
  wa: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>',
  call: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  fb: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>',
  ig: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 3c.3 2.4 1.8 4 4 4.2v3.2a7 7 0 0 1-4-1.3v6.4A5.6 5.6 0 1 1 10.4 10v3.3a2.4 2.4 0 1 0 2.4 2.4V3H16z"/></svg>'
};

/* ===== Header / Footer / Floating contact ===== */
function renderChrome() {
  const usedAreas = areas.filter(a => projects.some(p => p.area === a.id));
  const head = document.getElementById("site-header");
  if (head) head.outerHTML = `
  <div class="topbar"><div class="container">
    <div class="tb-l"><a href="tel:+2${SITE.phone}" class="latin">${SITE.phoneDisplay}</a><span class="tb-addr">${esc(tr(SITE, "address"))}</span></div>
    <div class="tb-l"><a href="${SITE.social.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${SITE.social.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${SITE.social.tiktok}" target="_blank" rel="noopener">TikTok</a></div>
  </div></div>
  <header class="site-header">
    <div class="container">
      <a href="${L("index.html")}" class="logo" aria-label="${t("aria.home")}">${LOGO()}</a>
      <nav class="nav" id="mainNav" aria-label="${t("nav.menu")}">
        <a href="${L("index.html")}" ${page === "home" ? 'aria-current="page"' : ""}>${t("nav.home")}</a>
        <div class="dd">
          <button type="button" aria-haspopup="true" ${page === "projects" || page === "project" ? 'aria-current="page"' : ""}>${t("nav.projects")}</button>
          <div class="dd-menu">
            <a href="${L("projects.html")}"><b>${t("nav.all")}</b><small>${t("nav.inOctober", { n: pProjects(projects.length) })}</small></a>
            ${KINDS.filter(k => usedAreas.some(a => kindOf(a) === k)).map(k => `<span class="dd-sep"><a href="${L("projects.html?type=" + k)}">${t("nav." + k)}</a></span>` + usedAreas.filter(a => kindOf(a) === k).map(a => `<a href="${L("projects.html?area=" + a.id)}">${esc(tr(a, "name"))}<small>${pProjects(projects.filter(p => p.area === a.id).length)}</small></a>`).join("")).join("")}
          </div>
        </div>
        <a href="${L("about.html")}" ${page === "about" ? 'aria-current="page"' : ""}>${t("nav.about")}</a>
        <a href="${L("contact.html")}" ${page === "contact" ? 'aria-current="page"' : ""}>${t("nav.contact")}</a>
        <a href="${esc(langSwitchUrl())}" class="lang-switch" hreflang="${IS_EN ? "ar" : "en"}" lang="${IS_EN ? "ar" : "en"}" aria-label="${t("nav.langAria")}">${t("nav.lang")}</a>
        <a href="${L("contact.html#lead")}" class="header-cta" data-book>${t("nav.book")}</a>
      </nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mainNav" aria-label="${t("nav.menu")}">${ICON.menu}</button>
    </div>
  </header>`;
  const header = document.querySelector(".site-header"), tg = document.querySelector(".menu-toggle"), nav = document.getElementById("mainNav");
  tg && tg.addEventListener("click", () => {
    const o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", o); tg.innerHTML = o ? ICON.close : ICON.menu;
    document.body.classList.toggle("menu-open", o);
  });
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const foot = document.getElementById("site-footer");
  if (foot) foot.outerHTML = `
  <footer class="site-footer on-dark">
    <div class="container">
      <div class="footer-cta">
        <h2><span data-cms="footer.cta1"></span> <em data-cms="footer.cta2"></em></h2>
        <a href="${L("contact.html#lead")}" class="btn btn-accent">${t("nav.book")} ${ARR}</a>
      </div>
      <div class="footer-grid">
        <div style="color:#fff">
          ${LOGO(46)}
          <p style="margin:20px 0 0;color:var(--muted-dark);max-width:300px">${esc(tr(SITE, "slogan"))}</p>
          <div class="social">
            <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
            <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
            <a href="${SITE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ICON.tt}</a>
          </div>
        </div>
        <div><h3>${t("foot.projects")}</h3><ul>${usedAreas.map(a => `<li><a href="${L("projects.html?area=" + a.id)}">${esc(tr(a, "name"))}</a></li>`).join("")}<li><a href="${L("projects.html?status=done")}">${t("foot.delivered")}</a></li></ul></div>
        <div><h3>${t("foot.company")}</h3><ul><li><a href="${L("about.html")}">${t("nav.about")}</a></li><li><a href="${L("contact.html")}">${t("nav.contact")}</a></li><li><a href="${L("index.html#calculator")}">${t("foot.calc")}</a></li></ul></div>
        <div><h3>${t("foot.contact")}</h3><ul>
          <li><a href="tel:+2${SITE.phone}" class="latin" style="display:inline-block">${SITE.phoneDisplay}</a></li>
          <li><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${t("foot.whatsapp")}</a></li>
          <li>${esc(tr(SITE, "address"))}</li></ul></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ONE Development. ${t("foot.rights")}</span><span>${t("foot.loc")}</span></div>
    </div>
  </footer>
  <div class="float-contact">
    <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" class="fc-wa" aria-label="${t("aria.wa")}">${ICON.wa}</a>
    <a href="tel:+2${SITE.phone}" class="fc-call" aria-label="${t("aria.call")}">${ICON.call}</a>
  </div>`;
}

/* ===== SEO helpers ===== */
function setSEO({ title, description, path, image, jsonld }) {
  document.title = title;
  const set = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith("link") ? "link" : "meta"); const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/); el.setAttribute(m[1], m[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };
  const url = SITE.url + "/" + (path || "");
  set('meta[name="description"]', "content", description);
  set('link[rel="canonical"]', "href", url);
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", description);
  set('meta[property="og:url"]', "content", url);
  if (image) set('meta[property="og:image"]', "content", SITE.url + "/" + image);
  set('meta[name="twitter:title"]', "content", title);
  set('meta[name="twitter:description"]', "content", description);
  // روابط اللغتين لمحركات البحث
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(l => l.remove());
  const base = SITE.url + "/" + (path || "").replace(/[?&]lang=\w+/, "");
  const withLang = (u, lg) => u + (u.includes("?") ? "&" : "?") + "lang=" + lg;
  [["ar", base], ["en", withLang(base, "en")], ["x-default", base]].forEach(([lg, href]) => { const l = document.createElement("link"); l.rel = "alternate"; l.hreflang = lg; l.href = href; document.head.appendChild(l); });
  set('link[rel="canonical"]', "href", IS_EN ? withLang(base, "en") : base);
  set('meta[property="og:locale"]', "content", IS_EN ? "en_US" : "ar_EG");
  if (jsonld) { const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(jsonld); document.head.appendChild(s); }
}

/* ===== Project card ===== */
function minPrice(p) { return p.units?.length ? Math.min(...p.units.map(u => u.price)) : 0; }
const plotNo = p => p.plot || ((p.name_en || p.name || "").match(/[A-Z]?\d+/) || [p.id])[0];
function projectCard(p, i = 0) {
  const done = p.status === "done", soon = p.status === "soon", a = A(p.area), com = kindOf(a) === "com", href = L(`project.html?id=${encodeURIComponent(p.id)}`), name = tr(p, "name");
  return `<article class="card reveal">
    <a href="${href}" class="card-media curtain" aria-label="${esc(name)}">
      <img src="${esc(safeImg(p.gallery?.[0]) || "assets/img/b1.svg")}" alt="${esc(name)} – ${esc(tr(a, "name") || "")}" loading="lazy" width="640" height="800">
      <span class="status ${done ? "done" : soon ? "soon" : ""}">${STATUS_LABELS[p.status] || ""}</span>${com ? `<span class="kind-tag">${t("kind.com")}</span>` : ""}
    </a>
    ${!done && p.progress ? `<div class="progress" aria-label="${t("card.progress", { x: p.progress })}"><i style="width:${p.progress}%"></i></div>` : ""}
    <div class="sign">
      <div class="sign-no"><small>${com ? (IS_EN ? "Bldg" : "مبنى") : IS_EN ? "Plot" : "قطعة"}</small><span class="latin">${esc(plotNo(p))}</span></div>
      <div class="sign-info"><h3><a href="${href}">${esc(name)}</a></h3><span class="meta">${esc(tr(a, "name") || "")}</span><span class="meta">${esc(tr(p, "stage") || "")}</span></div>
    </div>
    <div class="card-foot"><span>${t("card.from")} <b>${money(minPrice(p))}</b> ${CUR}</span><a class="link-line" href="${href}">${t("card.details")} ${ARR}</a></div>
    <div class="card-cta"><a class="cc-book" href="${L(`contact.html?project=${encodeURIComponent(p.id)}#lead`)}" data-book data-project="${esc(p.id)}">${t(done ? "card.ask" : soon ? "card.reg" : "card.interest")}</a><a class="cc-more" href="${href}">${t("card.details")}</a><a class="cc-wa" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t("p.waText", { n: name, a: tr(a, "name") || "" }))}" target="_blank" rel="noopener" aria-label="${t("aria.wa")} – ${esc(name)}">${ICON.wa}</a></div>
  </article>`;
}

/* ===== حاسبة الأقساط: شروط كل وحدة لوحده ===== */
function mountCalculator(root, fixedProject) {
  const state = { pid: fixedProject?.id || (projects.find(p => p.featured) || projects[0])?.id, years: 1, annualOn: false };
  const proj = () => projects.find(p => p.id === state.pid);
  const num = v => +String(v).replace(/[^\d]/g, "") || 0;

  root.innerHTML = `
  <div class="calc">
    <div class="calc-inputs">
      ${fixedProject ? "" : `<label class="field">${t("calc.project")}<select data-k="pid">${projects.map(p => `<option value="${esc(p.id)}">${esc(tr(p, "name"))} – ${esc(tr(A(p.area), "name") || "")}</option>`).join("")}</select></label>`}
      <div class="calc-terms" data-o="terms" aria-label="${t("calc.termsAria")}"></div>
      <label class="field"><span data-o="unitLbl">${t("calc.unit")}</span><select data-k="unit"></select></label>
      <div class="field">
        <label for="c-price">${t("calc.price")}</label>
        <div class="money-field"><input id="c-price" data-k="price" inputmode="numeric" autocomplete="off"><span class="cur">${CUR}</span></div>
      </div>
      <div class="field">
        <label for="c-down">${t("calc.down")}</label>
        <div class="money-field"><input id="c-down" data-k="down" inputmode="numeric" autocomplete="off"><span class="cur">${CUR}</span></div>
        <div class="hint" data-o="downHint"></div>
        <div class="quick" data-o="downQuick" role="group" aria-label="${t("calc.quickAria")}"></div>
      </div>
      <div class="field">${t("calc.duration")}<div class="years" data-o="years" role="group" aria-label="${t("calc.durAria")}"></div></div>
      <div class="field" data-o="annualWrap">
        <label class="toggle"><input type="checkbox" data-k="annualOn"> ${t("calc.addAnnual")}</label>
        <div class="annual-box" data-o="annualBox"><div>
          <div class="money-field" style="margin-top:14px"><input data-k="annual" inputmode="numeric" autocomplete="off" aria-label="${t("calc.annualAria")}"><span class="cur">${CUR}</span></div>
          <div class="hint" data-o="annualHint" style="margin-top:8px"></div>
        </div></div>
      </div>
    </div>
    <div class="calc-out on-dark" aria-live="polite">
      <div class="out-main"><small>${t("calc.monthly")}</small><b data-o="monthly"></b></div>
      <div class="out-row"><span>${t("calc.price")}</span><b data-o="price"></b></div>
      <div class="out-row"><span>${t("calc.downOut")}</span><b data-o="downV"></b></div>
      <div class="out-row" data-o="annualRow"><span>${t("calc.annualOut")}</span><b data-o="annualV"></b></div>
      <div class="out-row"><span>${t("calc.remaining")}</span><b data-o="remaining"></b></div>
      <div class="out-row"><span>${t("calc.count")}</span><b data-o="count"></b></div>
      <a href="${L("contact.html#lead")}" class="btn btn-accent" data-o="cta">${t("calc.cta")} ${ARR}</a>
      <p class="calc-note">${t("calc.note")}</p>
    </div>
  </div>`;
  const q = s => root.querySelector(s), o = k => q(`[data-o="${k}"]`);
  const unitSel = q('[data-k="unit"]'), priceIn = q('[data-k="price"]'), downIn = q('[data-k="down"]'), annualIn = q('[data-k="annual"]'), annualOn = q('[data-k="annualOn"]');
  const fmtIn = el => { const n = num(el.value); el.value = n ? money(n) : ""; };

  function setupProject() {
    const p = proj(); if (!p) return; const plan = planOf(p);
    o("unitLbl").textContent = t(kindOf(A(p.area)) === "com" ? "calc.unitC" : "calc.unit");
    unitSel.innerHTML = (p.units || []).map((u, i) => `<option value="${i}">${esc(tr(u, "type"))} ${u.area} m² – ${money(u.price)} ${CUR}</option>`).join("");
    priceIn.value = money(p.units?.[0]?.price || 0);
    state.years = plan.maxYears; state.annualOn = false; annualOn.checked = false; annualIn.value = "";
    downIn.value = money(num(priceIn.value) * plan.minDown / 100);
    o("terms").innerHTML = `<span><b>${plan.minDown}%</b>${IS_EN ? "Min. down payment" : "أقل مقدم"}</span><span><b>${plan.maxYears}</b>${IS_EN ? "Max. years" : "أقصى عدد سنوات"}</span><span><b>${plan.maxAnnual}%</b>${plan.maxAnnual > 0 ? (IS_EN ? "Max. annual payments" : "أقصى دفعات سنوية") : t("calc.noAnnual")}</span>`;
    o("years").innerHTML = Array.from({ length: plan.maxYears }, (_, i) => i + 1).map(y => `<button type="button" data-y="${y}" aria-pressed="${y === state.years}">${yearsLabel(y)}</button>`).join("");
    o("annualWrap").hidden = !(plan.maxAnnual > 0);
    o("annualBox").classList.remove("open");
    renderQuick(); update();
  }
  function renderQuick() {
    const plan = planOf(proj()), price = num(priceIn.value);
    const opts = [...new Set([plan.minDown, plan.minDown + 10, plan.minDown + 20, 50].filter(x => x <= 90 && x >= plan.minDown))];
    o("downQuick").innerHTML = opts.map(x => `<button type="button" data-pct="${x}" aria-pressed="${Math.round(num(downIn.value) / price * 100) === x}">${x}%</button>`).join("");
  }
  let tracked = false;
  function update(animate) {
    if (animate && !tracked) { tracked = true; Analytics.track("calculator_use", { project_id: state.pid }); }
    const plan = planOf(proj()), price = num(priceIn.value), down = num(downIn.value);
    const minDownV = price * plan.minDown / 100;
    const annual = state.annualOn ? num(annualIn.value) : 0;
    const maxAnnualTotal = price * plan.maxAnnual / 100, maxAnnualEach = state.years ? maxAnnualTotal / state.years : 0;
    const dh = o("downHint"), ah = o("annualHint");
    let ok = true;
    if (down < minDownV) { dh.className = "hint err"; dh.innerHTML = t("calc.errMinDown", { x: plan.minDown, v: money(minDownV) + " " + CUR }); ok = false; }
    else if (down > price) { dh.className = "hint err"; dh.textContent = t("calc.errDownGt"); ok = false; }
    else { dh.className = "hint"; dh.innerHTML = `<span>${t("calc.downPct", { x: price ? (down / price * 100).toFixed(1).replace(/\.0$/, "") : 0 })}</span><span>${t("calc.minIs", { v: money(minDownV) + " " + CUR })}</span>`; }
    if (state.annualOn) {
      if (annual > maxAnnualEach + 0.5) { ah.className = "hint err"; ah.innerHTML = t("calc.errAnnual", { y: yearsLabel(state.years), v: money(maxAnnualEach) + " " + CUR, x: plan.maxAnnual }); ok = false; }
      else { ah.className = "hint"; ah.innerHTML = `<span>${t("calc.annualTimes", { t: timesLabel(state.years) })}</span><span>${t("calc.maxIs", { v: money(maxAnnualEach) + " " + CUR })}</span>`; }
    }
    const r = calcPlan({ price, down: Math.min(down, price), annual, years: state.years });
    const m = o("monthly");
    m.innerHTML = ok ? `${money(r.monthly)}<span>${CUR}</span>` : `—`;
    if (animate) { m.classList.remove("pulse"); void m.offsetWidth; m.classList.add("pulse"); }
    o("price").textContent = money(price) + " " + CUR;
    o("downV").textContent = money(down) + " " + CUR;
    o("annualRow").hidden = !state.annualOn || !annual;
    o("annualV").textContent = `${money(annual)} × ${state.years}`;
    o("remaining").textContent = money(r.remaining) + " " + CUR;
    o("count").textContent = pInst(r.months);
    o("cta").href = L("contact.html?project=" + encodeURIComponent(state.pid) + "#lead");
    root.querySelectorAll("[data-pct]").forEach(b => b.setAttribute("aria-pressed", price && Math.round(down / price * 100) === +b.dataset.pct));
  }
  const pidSel = q('[data-k="pid"]');
  pidSel && (pidSel.value = state.pid, pidSel.addEventListener("change", () => { state.pid = pidSel.value; setupProject(); }));
  unitSel.addEventListener("change", () => {
    const plan = planOf(proj()), u = proj().units[+unitSel.value];
    priceIn.value = money(u.price); downIn.value = money(u.price * plan.minDown / 100); renderQuick(); update(true);
  });
  priceIn.addEventListener("input", () => { fmtIn(priceIn); update(); });
  downIn.addEventListener("input", () => { fmtIn(downIn); update(); });
  annualIn.addEventListener("input", () => { fmtIn(annualIn); update(); });
  [priceIn, downIn, annualIn].forEach(i => i.addEventListener("change", () => update(true)));
  annualOn.addEventListener("change", () => {
    state.annualOn = annualOn.checked; o("annualBox").classList.toggle("open", state.annualOn);
    if (state.annualOn && !num(annualIn.value)) { const plan = planOf(proj()); annualIn.value = money(Math.floor(num(priceIn.value) * plan.maxAnnual / 100 / state.years / 2 / 1000) * 1000); }
    update(true);
  });
  root.addEventListener("click", e => {
    const y = e.target.closest("[data-y]"), pc = e.target.closest("[data-pct]");
    if (y) { state.years = +y.dataset.y; root.querySelectorAll("[data-y]").forEach(b => b.setAttribute("aria-pressed", b === y)); update(true); }
    if (pc) { downIn.value = money(num(priceIn.value) * +pc.dataset.pct / 100); update(true); }
  });
  setupProject();
  return { selectUnit(i) { unitSel.value = i; unitSel.dispatchEvent(new Event("change")); } };
}

/* ===== Lead form ===== */
function bindLeadForm(form, presetProject) {
  if (!form) return;
  const sel = form.querySelector('[name="project"]');
  if (sel) {
    sel.innerHTML = projects.map(p => `<option value="${esc(p.id)}">${esc(tr(p, "name"))} – ${esc(tr(A(p.area), "name") || "")}</option>`).join("") + `<option value="">${t("form.notSure")}</option>`;
    const want = presetProject || new URLSearchParams(location.search).get("project");
    if (want) sel.value = want;
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    const msg = form.querySelector(".form-msg"), phone = form.phone.value.replace(/[\s-]/g, "");
    if (!form.name.value.trim() || !/^(01[0125]\d{8}|\+?\d{10,15})$/.test(phone)) {
      msg.className = "form-msg show err"; msg.textContent = t("form.err"); return;
    }
    const pid = sel ? sel.value : (presetProject || "");
    Store.addLead({ name: form.name.value.trim(), phone, project: pid, message: form.message?.value.trim() || "", source: page, lang: LANG });
    Analytics.track("generate_lead", { project_id: pid || "general", page_type: page });
    // في الإنتاج: fetch("/api/leads", { method: "POST", body: new FormData(form) })
    msg.className = "form-msg show ok"; msg.textContent = t("form.thanks", { name: form.name.value.trim() });
    form.reset(); if (sel && presetProject) sel.value = presetProject;
  });
}
const LEAD_FORM = (title = t("cta.call"), hideProject = false) => `
  <form class="form lead-form" novalidate>
    <label>${t("form.name")}<input name="name" required autocomplete="name"></label>
    <label>${t("form.phone")}<input name="phone" type="tel" required autocomplete="tel" dir="ltr" class="phone-in" placeholder="01XXXXXXXXX"></label>
    <label class="full" ${hideProject ? "hidden" : ""}>${t("form.project")}<select name="project"></select></label>
    <label class="full">${t("form.message")}<textarea name="message" rows="2"></textarea></label>
    <button class="btn btn-dark full" type="submit">${title} ${ARR}</button>
    <p class="form-msg" role="status"></p>
  </form>`;

/* ===== Animations ===== */
const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* تقسيم العنوان إلى كلمات تصعد تباعًا (بدون كسر الوسوم الداخلية مثل <em>) */
function splitWords(el) {
  if (el.dataset.split) return; el.dataset.split = 1; el.classList.add("split-words");
  let i = 0;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const w = document.createElement("span"); w.className = "w";
        const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
        w.appendChild(inner); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
}
function initReveal() {
  if (!REDUCE) document.querySelectorAll(".section-title, .page-hero h1, .hero-panel h1, .p-hero h1").forEach(splitWords);
  document.querySelectorAll(".section-title.reveal, .page-hero h1.reveal").forEach(e => e.classList.remove("reveal"));
  document.querySelectorAll("[data-stagger]").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", (i % 6) * 0.09 + "s")));
  document.querySelectorAll(".grid").forEach(g => [...g.children].forEach((c, i) => { c.style.setProperty("--d", (i % 3) * 0.12 + "s"); c.querySelector(".curtain")?.style.setProperty("--d", (i % 3) * 0.12 + "s"); }));
  document.querySelectorAll(".intro .media, .featured .media, .gallery button, .split .media").forEach(e => { if (!e.classList.contains("curtain")) { e.classList.add("curtain"); e.classList.remove("img-reveal"); } });
  const els = document.querySelectorAll(".reveal:not(.in), .img-reveal:not(.in), .curtain:not(.in), .split-words:not(.in), .section-head:not(.in), .kicker:not(.in), [data-count]:not(.counted)");
  if (!("IntersectionObserver" in window) || REDUCE) { els.forEach(e => { e.classList.add("in"); if (e.dataset.count) countUp(e, true); }); return; }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in"); if (en.target.dataset.count) countUp(en.target); io.unobserve(en.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach(e => io.observe(e));
  initParallaxAll();
}
function countUp(el, instant) {
  el.classList.add("counted");
  const to = +el.dataset.count, dur = 1400, t0 = performance.now();
  if (instant) { el.textContent = to; return; }
  const tick = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
/* بارالاكس خفيف للصور: data-parallax="0.1" */
let pxEls = [];
function initParallaxAll() {
  if (REDUCE) return;
  document.querySelectorAll(".intro .media img, .area-p img, .featured .media, .page-hero.with-image .bg, .p-hero .bg").forEach(e => { if (!e.dataset.parallax) e.dataset.parallax = e.matches(".featured .media, .p-hero .bg") ? "0.06" : "0.1"; });
  pxEls = [...document.querySelectorAll("[data-parallax]")];
  dCollect();
  onScrollFx();
}
function initParallax() {}
let ticking = false, lastY = 0;
function onScrollFx() {
  const y = window.scrollY, vh = innerHeight;
  const bar = document.querySelector(".scroll-progress");
  if (bar) bar.style.transform = `scaleX(${Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
  const h = document.querySelector(".site-header");
  if (h && !document.body.classList.contains("menu-open")) h.classList.toggle("hide-up", y > 500 && y > lastY + 4 ? true : y < lastY - 4 ? false : h.classList.contains("hide-up"));
  lastY = y;
  pxEls.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; const k = +el.dataset.parallax, c = r.top + r.height / 2 - vh / 2; el.style.transform = `translate3d(0,${(-c * k).toFixed(1)}px,0) scale(${1 + k})`; });
  dFrame(y, vh);
  ticking = false;
}
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFx); } }, { passive: true });
window.addEventListener("resize", () => requestAnimationFrame(onScrollFx));
/* انتقال ناعم عند فتح صفحة داخلية */
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"); if (!a || REDUCE || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
  const href = a.getAttribute("href"); if (!/^[\w-]+\.html/.test(href) || href.split("#")[0] === location.pathname.split("/").pop() + location.search) return;
  e.preventDefault(); document.body.classList.add("leaving"); setTimeout(() => { location.href = href; }, 280);
});
window.addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("leaving"); });
(() => { const b = document.createElement("div"); b.className = "scroll-progress"; document.body.appendChild(b); })();

/* =====================================================================
   CMS: بيطبّق النصوص والصور المحفوظة من لوحة التحكم على الصفحة
   ===================================================================== */
function applyCMS(root = document) {
  const c = Store.content();
  root.querySelectorAll("[data-cms]").forEach(el => { const k = el.dataset.cms, v = IS_EN ? (c[k + "@en"] ?? c[k]) : c[k]; if (v != null) el.textContent = v; });
  root.querySelectorAll("[data-cms-img]").forEach(el => { const v = safeImg(c[el.dataset.cmsImg]); if (v) el.src = v; });
  root.querySelectorAll("[data-cms-bg]").forEach(el => { const v = safeImg(c[el.dataset.cmsBg]); if (v) el.style.backgroundImage = `url("${v}")`; });
}
const cms = k => { const c = Store.content(); return (IS_EN ? (c[k + "@en"] ?? c[k]) : c[k]) ?? ""; };

/* =====================================================================
   Analytics: Google Analytics 4 (بعد موافقة الزائر) + إحصائيات داخلية للوحة التحكم
   ===================================================================== */
const Analytics = {
  loaded: false,
  id() { return String(Store.settings().gaId || SITE.gaId || "").trim(); },
  consent() { try { return localStorage.getItem("one_consent"); } catch (e) { return null; } },
  setConsent(v) { try { localStorage.setItem("one_consent", v); } catch (e) {} if (v === "granted") this.load(); },
  load() {
    const id = this.id();
    if (this.loaded || !/^G-[A-Z0-9]{4,}$/.test(id) || this.consent() !== "granted") return;
    this.loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", id, { anonymize_ip: true, page_title: document.title, language: LANG });
    const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  },
  record(fn) {
    const a = Store.get("analytics", { views: {}, pviews: {}, events: {}, daily: {}, sources: {} });
    fn(a); Store.set("analytics", a);
  },
  pageview() {
    const day = new Date().toISOString().slice(0, 10);
    let ref = "direct"; try { if (document.referrer) ref = new URL(document.referrer).hostname.replace(/^www\./, "") || "direct"; } catch (e) {}
    this.record(a => {
      a.views[page || "other"] = (a.views[page || "other"] || 0) + 1;
      a.daily[day] = (a.daily[day] || 0) + 1;
      if (ref !== location.hostname) a.sources[ref] = (a.sources[ref] || 0) + 1;
      const days = Object.keys(a.daily).sort(); while (days.length > 60) delete a.daily[days.shift()];
    });
  },
  track(name, params = {}) {
    this.record(a => {
      a.events[name] = (a.events[name] || 0) + 1;
      if (name === "view_project" && params.project_id) a.pviews[params.project_id] = (a.pviews[params.project_id] || 0) + 1;
    });
    if (this.loaded && window.gtag) gtag("event", name, params);
  },
  banner() {
    if (!this.id() || this.consent()) return;
    const b = document.createElement("div");
    b.className = "consent"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", t("consent.aria"));
    b.innerHTML = `<p>${t("consent.text")} <a href="${L("contact.html")}" class="link-line">${t("consent.more")}</a></p>
      <div><button type="button" class="btn btn-dark" data-c="granted">${t("consent.ok")}</button><button type="button" class="btn btn-ghost" data-c="denied">${t("consent.no")}</button></div>`;
    b.addEventListener("click", e => { const x = e.target.closest("[data-c]"); if (x) { this.setConsent(x.dataset.c); b.classList.add("out"); setTimeout(() => b.remove(), 500); } });
    document.body.appendChild(b);
  }
};
// تتبع الضغطات المهمة
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  const pid = new URLSearchParams(location.search).get("id") || "";
  if (a.href.includes("wa.me")) Analytics.track("click_whatsapp", { project_id: pid, page_type: page });
  else if (a.href.startsWith("tel:")) Analytics.track("click_call", { project_id: pid, page_type: page });
  else if (a.hasAttribute("download") || /\.pdf(#|$)/i.test(a.getAttribute("href") || "")) Analytics.track("download_layout", { project_id: pid });
});


/* ===== مبدّل التصميم للمعاينة (يُخفى بزر ×، والتصميم الافتراضي يُختار من لوحة التحكم) ===== */
(() => {
  let hidden = false; try { hidden = localStorage.getItem("one_ts_hide") === "1"; } catch (e) {}
  if (hidden && !new URLSearchParams(location.search).get("theme")) return;
  const cur = document.documentElement.dataset.theme || "a";
  const names = IS_EN ? { a: "Signage", b: "Night luxe", c: "Soft modern", d: "Bold gold" } : { a: "اللافتات", b: "الفخامة الليلية", c: "العصري الناعم", d: "الذهبي الجريء" };
  const w = document.createElement("div"); w.className = "theme-switch"; w.setAttribute("role", "group"); w.setAttribute("aria-label", IS_EN ? "Design" : "التصميم");
  w.innerHTML = `<span>${IS_EN ? "Design" : "التصميم"}</span>` + ["a", "b", "c", "d"].map(k => `<button type="button" data-th="${k}" aria-pressed="${k === cur}">${names[k]}</button>`).join("") + `<button type="button" class="x" aria-label="${IS_EN ? "Hide" : "إخفاء"}">×</button>`;
  w.addEventListener("click", e => {
    const b = e.target.closest("[data-th]");
    if (b) { try { localStorage.setItem("one_theme", b.dataset.th); } catch (er) {} document.documentElement.dataset.theme = b.dataset.th; w.querySelectorAll("[data-th]").forEach(x => x.setAttribute("aria-pressed", x === b)); window.scrollBy(0, 1); window.scrollBy(0, -1); }
    if (e.target.closest(".x")) { try { localStorage.setItem("one_ts_hide", "1"); } catch (er) {} w.remove(); }
  });
  document.body.appendChild(w);
})();

renderChrome();
applyCMS();
applyI18n();
Analytics.pageview();
Analytics.load();
Analytics.banner();


/* =====================================================================
   التصميم D: بارالاكس على كل الصفحات + نافذة حجز معاينة + شريط تواصل ثابت
   (كله يعمل فقط عندما يكون التصميم D مفعّلًا، ويتوقف عند التبديل لتصميم آخر)
   ===================================================================== */
const isD = () => document.documentElement.dataset.theme === "d";
let dEls = { bg: [], img: [], orb: [] }, dWas = false;
function dCollect() {
  if (REDUCE) return;
  // حلقات زخرفية مأخوذة من دائرة شعار ONE، تتحرك بسرعة مختلفة عن المحتوى
  document.querySelectorAll("main > .section:not([data-orbs]), main .section:not([data-orbs])").forEach((sec, i) => {
    sec.dataset.orbs = 1;
    [["a", -0.22], ["b", 0.14]].forEach(([k, sp]) => { const o = document.createElement("span"); o.className = `d-orb d-orb-${k} ${i % 2 ? "alt" : ""}`; o.dataset.sp = sp; o.setAttribute("aria-hidden", "true"); sec.prepend(o); });
  });
  dEls.bg = [...document.querySelectorAll(".hero-d, .page-hero, .p-hero, .featured, .p-hero .bg, .featured .media, .footer-cta, .s-com")];
  dEls.img = [...document.querySelectorAll(".card-media img, .gallery img, .news .th img, .d-collage img, .hd-card img")];
  dEls.orb = [...document.querySelectorAll(".d-orb")];
  // كل المكونات: لكل نوع سرعة، والأعمدة المتجاورة تتحرك بسرعات مختلفة قليلًا لإحساس العمق
  const col3 = i => [0.022, -0.026, 0.022][i % 3], col4 = i => [0.03, -0.018, 0.036, -0.01][i % 4];
  const PX = [
    [".section-head", 0.05], [".grid > .card", col3], [".areas-wrap", 0.03], [".news > *", col3], [".stats > div", col4], [".keyfacts > div", col4],
    [".values > *", col3], [".featured .txt", 0.04], [".intro .big", 0.035], [".intro .ticks", 0.02], [".d-chips span", i => ((i % 4) - 1.5) * 0.012],
    [".pillars", 0.04], [".calc-out", -0.03], [".calc-inputs", 0.015], [".footer-cta > *", 0.05], [".contact-band > *", col3], [".two-col > *", col3],
    [".steps > *", col4], [".faq details", 0.012], [".fp-side", 0], [".area-head", 0.04], [".kind-tabs, .chips", 0.03]
  ];
  dEls.px = [];
  PX.forEach(([sel, k]) => document.querySelectorAll(sel).forEach(el => {
    if (el.closest(".fp, dialog, .cta-dock, .site-header") || getComputedStyle(el).position === "sticky") return;
    const idx = [...el.parentElement.children].indexOf(el), v = typeof k === "function" ? k(idx) : k;
    if (v) { el.dataset.pk = v; dEls.px.push(el); }
  }));
  // نص رؤوس الصفحات الداخلية يبطئ ويخفت مثل الواجهة الرئيسية
  dEls.heroTxt = [...document.querySelectorAll(".page-hero:not(.with-image) > .container, .page-hero.with-image > .container, .p-hero > .container")];
}
function dReset() {
  [...dEls.img, ...dEls.orb, ...(dEls.px || []), ...(dEls.heroTxt || []), ...document.querySelectorAll(".hd-inner, .hd-card")].forEach(e => { e.style.translate = ""; e.style.opacity = ""; });
  dEls.bg.forEach(e => e.style.removeProperty("--py"));
}
function dFrame(y, vh) {
  if (REDUCE) return;
  const on = isD();
  if (!on) { if (dWas) { dReset(); dWas = false; } return; }
  dWas = true;
  const m = innerWidth < 760 ? 0.55 : 1;
  // الواجهة: النص يبطئ ويخفت، والبطاقات تصعد بسرعات مختلفة
  const hero = document.querySelector(".hero-d");
  if (hero && y < hero.offsetHeight + 200) {
    const inner = hero.querySelector(".hd-inner");
    if (inner) { inner.style.translate = `0 ${(y * 0.32 * m).toFixed(1)}px`; inner.style.opacity = Math.max(0, 1 - y / (vh * 0.85)).toFixed(3); }
    hero.querySelectorAll(".hd-card").forEach(c => { c.style.translate = `0 ${(-y * (c.classList.contains("mid") ? 0.06 : 0.16) * m).toFixed(1)}px`; });
  }
  const vis = r => r.bottom > -150 && r.top < vh + 150;
  // الخلفيات المنقوشة والصور الخلفية تتحرك أبطأ من الصفحة
  dEls.bg.forEach(el => { const r = el.getBoundingClientRect(); if (vis(r)) el.style.setProperty("--py", (r.top * m).toFixed(1) + "px"); });
  // الصور داخل إطاراتها: كل صورة تنزلق داخل الإطار (والكولاج بسرعات متدرجة لإحساس العمق)
  dEls.img.forEach((el, i) => {
    const r = el.getBoundingClientRect(); if (!vis(r)) return;
    const c = r.top + r.height / 2 - vh / 2;
    const k = el.closest(".d-collage") ? 0.05 + ((+el.style.getPropertyValue("--i") || i) % 4) * 0.035 : el.closest(".hd-card") ? 0.04 : 0.07;
    el.style.translate = `0 ${(-c * k * m).toFixed(1)}px`;
  });
  (dEls.px || []).forEach(el => {
    const r = el.getBoundingClientRect(); if (!vis(r)) return;
    const c = r.top + r.height / 2 - vh / 2, v = Math.max(-46, Math.min(46, -c * +el.dataset.pk * m));
    el.style.translate = `0 ${v.toFixed(1)}px`;
  });
  (dEls.heroTxt || []).forEach(el => { if (y > vh * 1.2) return; el.style.translate = `0 ${(Math.min(y, vh) * 0.22 * m).toFixed(1)}px`; el.style.opacity = Math.max(0.15, 1 - y / (vh * 0.9)).toFixed(3); });
  dEls.orb.forEach(el => { const s = el.parentElement.getBoundingClientRect(); if (!vis(s)) return; el.style.translate = `0 ${((s.top + s.height / 2 - vh / 2) * +el.dataset.sp * m).toFixed(1)}px`; });
  dDock(y, vh);
}

/* ===== نافذة «احجز معاينة»: نموذج قصير (اسم + رقم) بدل الانتقال لصفحة أخرى ===== */
const bookDlg = (() => {
  const d = document.createElement("dialog"); d.className = "bk-dlg"; d.setAttribute("aria-labelledby", "bkT");
  d.innerHTML = `<button type="button" class="bk-x" aria-label="${t("bk.close")}">×</button>
    <div class="bk-head"><p class="bk-k" id="bkK"></p><h2 id="bkT">${t("bk.title")}</h2><p class="bk-s">${t("bk.sub")}</p></div>
    ${LEAD_FORM(t("bk.submit"))}
    <a class="bk-wa" target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp}">${ICON.wa}<span>${t("bk.orWa")}</span></a>`;
  document.body.appendChild(d);
  const form = d.querySelector("form"); bindLeadForm(form);
  d.querySelector(".bk-x").addEventListener("click", () => d.close());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  return { open(pid, unit, msgKey) {
    const sel = form.querySelector('[name="project"]'), p = projects.find(x => x.id === pid);
    if (sel) sel.value = pid || "";
    form.message.closest("label").hidden = !unit;
    d.querySelector("#bkK").textContent = p ? `${tr(p, "name")} · ${tr(A(p.area), "name") || ""}` : "ONE Development";
    form.message.value = unit ? t(msgKey || "bk.unitMsg", { u: unit }) : "";
    form.querySelector(".form-msg").className = "form-msg";
    if (p) d.querySelector(".bk-wa").href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t("p.waText", { n: tr(p, "name"), a: tr(A(p.area), "name") || "" }))}`;
    d.showModal(); setTimeout(() => form.name.focus(), 60);
    Analytics.track("open_booking", { project_id: pid || "general", page_type: page });
  } };
})();
document.addEventListener("click", e => {
  const b = e.target.closest("[data-book]"); if (!b || !bookDlg || (!isD() && !b.hasAttribute("data-book-all"))) return;
  e.preventDefault(); e.stopPropagation();
  bookDlg.open(b.dataset.project || window.DOCK_PROJECT || "", b.dataset.unit || "", b.dataset.msg);
}, true);

/* ===== شريط التواصل الثابت: على الموبايل دائمًا، وعلى الكمبيوتر بعد تجاوز الواجهة ===== */
const dock = document.createElement("div");
dock.className = "cta-dock"; dock.setAttribute("role", "region"); dock.setAttribute("aria-label", t("dock.title"));
function setDock({ title = t("dock.title"), sub = t("dock.sub"), project = "", wa = "" } = {}) {
  window.DOCK_PROJECT = project;
  dock.innerHTML = `<div class="cd-txt"><b>${esc(title)}</b><small>${sub}</small></div>
    <div class="cd-btns"><a class="cd-call" href="tel:+2${SITE.phone}" aria-label="${t("aria.call")}">${ICON.call}<span>${t("dock.call")}</span></a>
    <a class="cd-wa" href="https://wa.me/${SITE.whatsapp}${wa ? "?text=" + encodeURIComponent(wa) : ""}" target="_blank" rel="noopener" aria-label="${t("aria.wa")}">${ICON.wa}<span>${t("dock.wa")}</span></a>
    <a class="cd-book" href="${L(`contact.html${project ? "?project=" + encodeURIComponent(project) : ""}#lead`)}" data-book ${project ? `data-project="${esc(project)}"` : ""}>${t("dock.book")}</a></div>`;
}
setDock(); document.body.appendChild(dock);
function dDock(y, vh) {
  const mobile = innerWidth < 760;
  // يختفي الشريط عندما يكون نموذج التواصل أو الفوتر ظاهرًا، حتى لا يكرر نفس الدعوة فوقها
  const hideAt = [...document.querySelectorAll(".lead-form:not(.bk-dlg *), .site-footer")].some(el => { const r = el.getBoundingClientRect(); return r.top < vh - 40 && r.bottom > 80; });
  dock.classList.toggle("show", !hideAt && (mobile || y > vh * 0.6));
}
document.documentElement.classList.add("has-dock");


/* =====================================================================
   المخطط التفاعلي: اختيار الدور ثم الشقة من المسقط المعماري الحقيقي
   ===================================================================== */
function mountFloorPlan(root, p) {
  const plan = planFor(p); if (!root || !plan) return;
  const inv = inventoryOf(p), floors = [...new Set(inv.map(u => u.floor))].sort((a, b) => a - b);
  const fl = f => (f === 0 ? t("fp.ground") : t("fp.floorN", { n: f }));
  const stL = s => t("st." + s);
  const avail = f => inv.filter(u => u.floor === f && u.status === "available").length;
  const plS = planOf(p);
  const fac0 = facadeFor(p), facUnits = fac0 ? fac0.units.filter(r => inv.some(u => u.code === r.code)) : [];
  const fac = facUnits.length ? fac0 : null, facFloors = [...new Set(facUnits.map(r => inv.find(u => u.code === r.code).floor))];
  const st = { floor: floors.find(f => avail(f) > 0) ?? floors[0], code: null, only: false, land: null, view: fac ? "fac" : "plan" };
  if (fac) st.floor = facFloors.slice().sort((a, b) => a - b).find(f => inv.some(u => u.floor === f && u.status === "available")) ?? st.floor;
  const svgNS = "http://www.w3.org/2000/svg";
  root.innerHTML = `<div class="fp">
    <div class="fp-side">
      <div class="fp-floors" role="tablist" aria-label="${t("fp.floor")}"></div>
      <div class="fp-tools"><label class="fp-only"><input type="checkbox"> ${t("fp.only")}</label>
        <div class="fp-legend">${UNIT_STATUS.map(s => `<span><i class="lg-${s}"></i>${stL(s)}</span>`).join("")}</div></div>
      <div class="fp-card" aria-live="polite"></div>
    </div>
    <div class="fp-stage">
      ${fac ? `<div class="fp-views" role="tablist" aria-label="${t("fp.views")}"><button type="button" role="tab" data-v="fac">${t("fp.vFac")}</button><button type="button" role="tab" data-v="plan">${t("fp.vPlan")}</button></div>
      <div class="fp-facwrap"><div class="fp-fac" style="aspect-ratio:${fac.w}/${fac.h}"><div class="fp-fac3d"><img src="${esc(safeImg(fac.img) || "")}" alt="${esc(t("fp.facAlt", { n: tr(p, "name") }))}" width="${fac.w}" height="${fac.h}" loading="lazy"><div class="fp-hs"></div></div></div><p class="fp-facnote">${p.facade?.img ? t("fp.facNote2") : t("fp.facNote", { n: facFloors.length })}</p></div>` : ""}
      <div class="fp-planwrap"><div class="fp-svg"></div></div>
      <div class="fp-tip" role="tooltip" hidden></div>
    </div>
  </div>
  <p class="fp-note">${t("fp.note")}</p>`;
  const $f = root.querySelector(".fp-floors"), $card = root.querySelector(".fp-card"), $svg = root.querySelector(".fp-svg"), $tip = root.querySelector(".fp-tip");
  const unitsOn = () => inv.filter(u => u.floor === st.floor);
  const roomName = k => t("rm." + k);
  function drawFloors() {
    $f.innerHTML = floors.map(f => `<button type="button" role="tab" aria-selected="${f === st.floor}" data-f="${f}"><b>${fl(f)}</b><small>${t("fp.availN", { n: avail(f) })}</small></button>`).join("");
  }
  function drawSvg() {
    const land = (root.querySelector(".fp-stage").clientWidth || $svg.clientWidth) > 640; st.land = land;
    const vb = land ? "-0.5 -0.6 31 16.2" : "-0.6 -0.5 16.2 31";
    const gT = land ? "translate(0,15) rotate(-90)" : "";
    // النصوص: أسماء الغرف تبقى أفقية دائمًا، والأبعاد تتبع اتجاه خط القياس وتُقرأ دائمًا من اليسار
    const gr = land ? -90 : 0;
    const up = (x, y, a = null) => { let fin = a == null ? 0 : a + gr; while (fin < -90) fin += 180; while (fin >= 90) fin -= 180; const loc = fin - gr; return loc ? ` transform="rotate(${loc} ${x} ${y})"` : ""; };
    const pts = poly => poly.map(q => q.join(",")).join(" ");
    const G = plan.g, cx = q => q.poly.reduce((a, v) => a + v[0], 0) / q.poly.length;
    const units = unitsOn();
    const u2 = plan.units.map(pu => ({ ...pu, inv: units.find(u => u.pos === pu.pos) })).filter(x => x.inv);
    $svg.innerHTML = `<svg viewBox="${vb}" xmlns="${svgNS}" role="group" aria-label="${esc(tr(plan, "title"))} – ${fl(st.floor)}">
      <g transform="${gT}">
        <rect class="fp-plot" x="0" y="0" width="${plan.w}" height="${plan.h}" rx=".2"/>
        <rect class="fp-bld" x="2.5" y="5" width="10" height="23"/>
        ${u2.map(x => `<polygon class="fp-u st-${x.inv.status}${st.only && x.inv.status !== "available" ? " dim" : ""}${st.code === x.inv.code ? " sel" : ""}" data-code="${x.inv.code}" points="${pts(x.poly)}" tabindex="0" role="button" aria-pressed="${st.code === x.inv.code}" aria-label="${esc(t("fp.unit", { c: x.inv.code }))}، ${stL(x.inv.status)}، ${x.area} m²"/>`).join("")}
        <polygon class="fp-core" points="${pts(plan.core)}"/>
        <path class="fp-dim" d="${G.dim}"/><path class="fp-plotl" d="${G.plot}"/><path class="fp-stair" d="${G.stair}"/>
        <path class="fp-wall" d="${G.wall} ${G.thin}"/><path class="fp-op" d="${G.op}"/><path class="fp-col" d="${G.col}"/>
        ${plan.dims.map(d => `<text class="fp-dt" x="${d.x}" y="${d.y}"${up(d.x, d.y, -d.r)}>${esc(d.t)}</text>`).join("")}
        ${plan.rooms.map(r => `<text class="fp-rm" x="${r.x}" y="${r.y}"${up(r.x, r.y)}><tspan x="${r.x}" dy="-.1">${roomName(r.k)}</tspan><tspan class="fp-rd" x="${r.x}" dy=".5">${r.d}</tspan></text>`).join("")}
        <text class="fp-rm fp-cl" x="7.5" y="23.6"${up(7.5, 23.6)}>${t("fp.core")}</text>
        ${u2.map(x => { const X = cx(x) < 7.5 ? 4.6 : 10.4, Y = 21.4; return `<g class="fp-badge st-${x.inv.status}"><rect x="${X - 1.05}" y="${Y - 0.42}" width="2.1" height="0.84" rx=".42"${up(X, Y)}/><text x="${X}" y="${Y + 0.02}"${up(X, Y)}>${x.inv.code}</text></g>`; }).join("")}
        <text class="fp-street" x="7.5" y="29.75"${up(7.5, 29.75)}>${t("fp.street")}</text>
      </g></svg>`;
  }
  function drawCard() {
    const u = inv.find(x => x.code === st.code);
    if (!u) { $card.innerHTML = `<p class="fp-pick">${t("fp.pick")}</p>`; return; }
    const pu = plan.units.find(x => x.pos === u.pos), name = tr(p, "name");
    const down = Math.round(u.price * plS.minDown / 100), mon = calcPlan({ price: u.price, down, annual: 0, years: plS.maxYears }).monthly;
    const label = `${t("fp.unit", { c: u.code })} · ${fl(u.floor)} · ${pu.area} m² · ${money(u.price)} ${CUR}`;
    const living = plan.rooms.find(r => r.u === u.pos && r.k === "living");
    const cta = u.status === "available" ? t("fp.book") : u.status === "reserved" ? t("fp.interest") : t("fp.similar");
    $card.innerHTML = `<div class="fp-ch"><div><small>${esc(name)} · ${fl(u.floor)} · ${t("fp.side" + u.pos)}</small><h3>${t("fp.unit", { c: u.code })}</h3></div><span class="fp-st st-${u.status}">${stL(u.status)}</span></div>
      <dl class="fp-dl">
        <div><dt>${t("fp.area")}</dt><dd><span class="latin">${pu.area}</span> m²</dd></div>
        <div><dt>${t("fp.rooms")}</dt><dd>${t("fp.roomsV", { b: plan.spec.beds, t: plan.spec.baths })}</dd></div>
        <div><dt>${roomName("living")}</dt><dd class="latin">${living ? living.d : "—"} m</dd></div>
        <div><dt>${t("fp.price")}</dt><dd><b class="latin">${money(u.price)}</b> ${CUR}</dd></div>
        ${u.status !== "sold" ? `<div><dt>${t("fp.down")} (${plS.minDown}%)</dt><dd class="latin">${money(down)} ${CUR}</dd></div>
        <div><dt>${t("fp.monthly")}</dt><dd>${t("fp.monthlyV", { m: money(mon), c: CUR, y: yearsLabel(plS.maxYears) })}</dd></div>` : ""}
      </dl>
      ${u.status !== "available" ? `<p class="fp-msg">${t(u.status === "reserved" ? "fp.reservedNote" : "fp.soldNote")}</p>` : ""}
      <div class="fp-acts"><a class="fp-book" href="#contact" data-book data-book-all data-project="${esc(p.id)}" data-unit="${esc(label)}" data-msg="${u.status === "available" ? "bk.unitMsg" : u.status === "reserved" ? "bk.interestMsg" : "bk.similarMsg"}">${cta}</a>
        ${u.status !== "sold" ? `<button type="button" class="fp-calc" data-price="${u.price}">${t("fp.calc")}</button>` : ""}</div>`;
  }
  function drawFac() {
    if (!fac) return;
    root.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-selected", b.dataset.v === st.view));
    root.querySelector(".fp-facwrap").hidden = st.view !== "fac"; root.querySelector(".fp-planwrap").hidden = st.view !== "plan";
    const [gy0, gy1] = fac.ground || [];
    root.querySelector(".fp-hs").innerHTML = facUnits.map(r => {
      const u = inv.find(x => x.code === r.code), f = u.floor;
      return `<button type="button" class="fh st-${u.status}${st.code === u.code ? " sel" : ""}${st.only && u.status !== "available" ? " dim" : ""}" data-code="${u.code}" data-floor="${f}" style="left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.h}%" aria-label="${esc(t("fp.unit", { c: u.code }))}، ${fl(f)}، ${stL(u.status)}"><span class="fh-pill"><i></i><b class="latin">${esc(u.code)}</b><span>${stL(u.status)}</span></span></button>`;
    }).join("") + (gy0 != null ? `<span class="fh-ground" style="top:${gy0}%;height:${gy1 - gy0}%">${t("fp.groundFac")}</span>` : "");
  }
  const render = () => { drawFloors(); drawFac(); if (st.view === "plan") drawSvg(); drawCard(); };
  const pick = code => { st.code = code; drawFac(); if (st.view === "plan") drawSvg(); drawCard(); Analytics.track("select_unit", { project_id: p.id, unit: code }); };
  const firstAvail = () => (unitsOn().find(u => u.status === "available") || unitsOn()[0])?.code;
  st.code = firstAvail();
  $f.addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; st.floor = +b.dataset.f; st.code = firstAvail(); if (st.view === "fac" && !facFloors.includes(st.floor)) st.view = "plan"; render(); });
  if (fac) {
    root.querySelector(".fp-views").addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (!b) return; st.view = b.dataset.v; render(); });
    const fwrap = root.querySelector(".fp-fac"), f3 = root.querySelector(".fp-fac3d");
    // الضغط على شقة في الواجهة: يحددها ثم يعرض مسقطها من ملف DXF
    root.querySelector(".fp-hs").addEventListener("click", e => {
      const h = e.target.closest(".fh"); if (!h) return;
      st.floor = +h.dataset.floor; st.code = h.dataset.code; st.view = "plan"; render();
      Analytics.track("select_unit", { project_id: p.id, unit: st.code, from: "facade" });
      const sg = root.querySelector(".fp-stage").getBoundingClientRect(); if (sg.top < 90) root.querySelector(".fp-stage").scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
    });
    // إحساس ثلاثي الأبعاد: الصورة تميل مع حركة الماوس، وطبقة الشقق تطفو فوقها
    if (!REDUCE) {
      fwrap.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const r = fwrap.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; f3.style.transform = `rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`; f3.style.setProperty("--lx", (x + 0.5) * 100 + "%"); f3.style.setProperty("--ly", (y + 0.5) * 100 + "%"); });
      fwrap.addEventListener("pointerleave", () => { f3.style.transform = ""; });
    }
  }
  $f.addEventListener("keydown", e => { if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return; const bs = [...$f.children], i = bs.findIndex(b => b.getAttribute("aria-selected") === "true"); const dir = (e.key === "ArrowLeft") === (document.dir === "rtl") ? 1 : -1; const n = bs[(i + dir + bs.length) % bs.length]; n.click(); $f.querySelector(`[data-f="${n.dataset.f}"]`)?.focus(); });
  root.querySelector(".fp-only input").addEventListener("change", e => { st.only = e.target.checked; drawFac(); if (st.view === "plan") drawSvg(); });
  $svg.addEventListener("click", e => { const u = e.target.closest(".fp-u"); if (u) pick(u.dataset.code); });
  $svg.addEventListener("keydown", e => { const u = e.target.closest(".fp-u"); if (u && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(u.dataset.code); $svg.querySelector(`[data-code="${u.dataset.code}"]`)?.focus(); } });
  $svg.addEventListener("pointermove", e => {
    const el = e.target.closest(".fp-u"); if (!el || e.pointerType === "touch") { $tip.hidden = true; return; }
    const u = inv.find(x => x.code === el.dataset.code), r = root.querySelector(".fp-stage").getBoundingClientRect();
    $tip.innerHTML = `<b>${t("fp.unit", { c: u.code })}</b> · ${stL(u.status)}<br><span class="latin">${money(u.price)}</span> ${CUR}`;
    $tip.hidden = false; $tip.style.left = (e.clientX - r.left) + "px"; $tip.style.top = (e.clientY - r.top) + "px";
  });
  $svg.addEventListener("pointerleave", () => { $tip.hidden = true; });
  $card.addEventListener("click", e => {
    const c = e.target.closest(".fp-calc"); if (!c) return;
    const sec = document.getElementById("calc"), pi = sec?.querySelector('[data-k="price"]'); if (!pi) return;
    sec.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth" });
    setTimeout(() => { pi.value = money(+c.dataset.price); pi.dispatchEvent(new Event("input", { bubbles: true })); }, 350);
  });
  let lastLand = null;
  new ResizeObserver(() => { const land = root.querySelector(".fp-stage").clientWidth > 640; if (land !== lastLand) { lastLand = land; if (st.view === "plan") drawSvg(); } }).observe(root.querySelector(".fp-stage"));
  render();
}
