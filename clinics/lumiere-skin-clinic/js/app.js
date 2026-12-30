(function () {
  "use strict";
  const D = window.CLINIC_DATA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reducedMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let prefersReduced = Boolean(reducedMQ && reducedMQ.matches);

  const SPOT_DURATION_MS = 6200;
  let spotIndex = 0;
  let spotSeq = 0;
  let spotTextTimer = null;
  let txRenderTimer = null;
  let labSwapTimer = null;
  let curClearTimer = null;
  let focusTimer = null;
  let spotTimer = null;
  let spotRemaining = SPOT_DURATION_MS;
  let spotStartedAt = 0;
  const spotPauseState = { hover: false, focus: false, hidden: Boolean(document.hidden) };
  let activeImgSlot = "A";
  let activeFilter = "all";
  let activeConcern = "glow";
  let selectedSlot = "10:30 AM";
  let lastFocusedEl = null;
  let toastTimer = null;
  let lastDraftMsg = "";

  const isSpotPaused = () => spotPauseState.hover || spotPauseState.focus || spotPauseState.hidden;

  const STAR_PATH = "M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z";
  const STAR_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;
  const PARTIAL_STAR_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="star90"><stop offset="90%" stop-color="currentColor"/><stop offset="90%" stop-color="currentColor" stop-opacity="0.22"/></linearGradient></defs><path fill="url(#star90)" d="${STAR_PATH}"/></svg>`;
  const PLUS_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;

  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getISTNowParts() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    return {
      iso: `${map.year}-${map.month}-${map.day}`,
      hour: Number(map.hour === "24" ? 0 : map.hour),
      minute: Number(map.minute)
    };
  }

  function addDaysISO(baseISO, offsetDays) {
    const [y, m, d] = baseISO.split("-").map(Number);
    const dt = new Date(y, m - 1, d + offsetDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function nextClinicDateISO() {
    const ist = getISTNowParts();
    const candidate = addDaysISO(ist.iso, 1);
    const [y, m, d] = candidate.split("-").map(Number);
    return new Date(y, m - 1, d).getDay() === 0 ? addDaysISO(candidate, 1) : candidate;
  }

  function slotToMinutes(label) {
    const match = String(label).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return 0;
    let h = Number(match[1]) % 12;
    if (match[3].toUpperCase() === "PM") h += 12;
    return h * 60 + Number(match[2]);
  }

  function hydrateBrand() {
    if (!D.brand) return;
    const telHref = `tel:${D.brand.phone.replace(/[^\d+]/g, "")}`;
    $$("[data-brand-name]").forEach((el) => { el.textContent = D.brand.name; });
    $$("[data-brand-sub]").forEach((el) => { el.textContent = D.brand.sub; });
    $$("[data-brand-hours]").forEach((el) => { el.textContent = D.brand.hours; });
    $$("[data-brand-phone]").forEach((el) => {
      el.textContent = D.brand.phone;
      if (el.tagName === "A") el.href = telHref;
    });
    $$("[data-brand-phone-href]").forEach((el) => { el.href = telHref; });
    $$("[data-brand-email]").forEach((el) => {
      el.textContent = D.brand.email;
      el.href = `mailto:${D.brand.email}`;
    });
  }

  function starsMarkup(count = 5) {
    const full = Math.floor(count);
    const hasPartial = count - full >= 0.4;
    return STAR_SVG.repeat(full) + (hasPartial ? PARTIAL_STAR_SVG : "");
  }

  function setPageInert(isInert) {
    [".skip-link", "#siteHeader", "#mainContent", ".site-footer", ".mob-dock", "#scrollTopBtn"].forEach((sel) => {
      const el = $(sel);
      if (el) el.inert = isInert;
    });
  }

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    el.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
      el.setAttribute("aria-hidden", "true");
    }, 2800);
  }

  function prefillTreatment(title) {
    const sel = $("#apptTx");
    if (sel && title) {
      sel.value = title;
      sel.classList.remove("flash");
      void sel.offsetWidth;
      sel.classList.add("flash");
    }
    const book = $("#book");
    if (book) book.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    if (sel) {
      clearTimeout(focusTimer);
      focusTimer = setTimeout(() => sel.focus({ preventScroll: true }), prefersReduced ? 20 : 420);
    }
    showToast(`Selected "${title}" in the booking form`);
  }

  /* ==================== FOCUS TRAP UTILITY ==================== */
  function trapFocusIn(container, e) {
    if (e.key !== "Tab") return;
    const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ==================== STANDARDS MARQUEE (3x FOR ULTRAWIDE) ==================== */
  function renderMarquee() {
    const track = $("#standardsTrack");
    if (!track || !D.marqueeItems) return;
    const html = D.marqueeItems.map((t) => `<span class="std-item">${esc(t)}</span>`).join("");
    track.innerHTML = html + html + html;
  }

  /* ==================== METRICS + COUNT UP ==================== */
  function renderMetrics() {
    $("#metricsGrid").innerHTML = D.metrics
      .map((m, i) => `
        <div class="metric-item reveal" style="--i:${i}">
          <strong ${m.count != null ? `data-count="${m.count}" data-decimals="${m.decimals || 0}" data-suffix="${esc(m.suffix || "")}"` : ""}>${esc(m.value)}</strong>
          <span>${esc(m.label)}</span>
        </div>
      `)
      .join("");
  }

  function animateCounters() {
    if (prefersReduced) return;
    $$("[data-count]").forEach((el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 1150;
      const start = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        const formatted = decimals > 0
          ? val.toFixed(decimals)
          : Math.round(val).toLocaleString("en-IN");
        el.textContent = `${formatted}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ==================== HERO SPOTLIGHT (SAFE CROSSFADE & PAUSE/RESUME) ==================== */
  function buildSpotDots() {
    const host = $("#spotDots");
    if (!host) return;
    host.innerHTML = D.spotlight
      .map((s, i) => `<button type="button" class="spot-dot${i === spotIndex ? " active" : ""}" role="tab" tabindex="${i === spotIndex ? 0 : -1}" aria-selected="${i === spotIndex}" aria-controls="spotCard" data-spot="${i}" aria-label="View protocol ${i + 1}: ${esc(s.title)}"></button>`)
      .join("");
  }

  function syncSpotDots(moveFocus = false) {
    $$("#spotDots .spot-dot").forEach((dot, i) => {
      const active = i === spotIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
      dot.tabIndex = active ? 0 : -1;
      if (active && moveFocus) dot.focus();
    });
  }

  function scheduleSpotTimer(ms) {
    clearTimeout(spotTimer);
    spotTimer = null;
    if (prefersReduced || isSpotPaused()) return;
    spotRemaining = Math.max(400, ms);
    spotStartedAt = performance.now();
    spotTimer = setTimeout(() => renderSpotlight(spotIndex + 1), spotRemaining);
  }

  function restartSpotProgress() {
    const bar = $("#spotProgressBar");
    if (!bar) return;
    bar.classList.remove("running");
    void bar.offsetWidth;
    if (!prefersReduced) bar.classList.add("running");
    spotRemaining = SPOT_DURATION_MS;
    scheduleSpotTimer(SPOT_DURATION_MS);
  }

  function syncSpotlightPause(reason, paused) {
    const wasPaused = isSpotPaused();
    spotPauseState[reason] = paused;
    const nowPaused = isSpotPaused();
    if (wasPaused === nowPaused) return;
    const stage = $(".hero-stage");
    if (stage) stage.classList.toggle("paused", nowPaused);
    if (nowPaused) {
      if (spotTimer) {
        spotRemaining = Math.max(400, spotRemaining - (performance.now() - spotStartedAt));
        clearTimeout(spotTimer);
        spotTimer = null;
      }
    } else {
      scheduleSpotTimer(spotRemaining);
    }
  }

  async function crossfadeSpotImage(item) {
    const imgA = $("#spotImgA");
    const imgB = $("#spotImgB");
    if (!item.image || !imgA || !imgB) return;
    const seq = ++spotSeq;
    const nextEl = activeImgSlot === "A" ? imgB : imgA;
    const curEl = activeImgSlot === "A" ? imgA : imgB;
    const targetSrc = item.image;
    const needsSwap = nextEl.getAttribute("src") !== targetSrc;
    if (needsSwap) nextEl.src = targetSrc;
    nextEl.alt = item.alt || "";
    nextEl.style.objectPosition = item.pos || "50% 45%";

    const needsDecode = needsSwap || !nextEl.complete || nextEl.naturalWidth === 0;
    if (needsDecode && typeof nextEl.decode === "function") {
      try { await nextEl.decode(); } catch (_) { /* Fallback to immediate swap */ }
    }
    if (seq !== spotSeq) return; // Stale async decode cancelled

    clearTimeout(curClearTimer);
    curEl.classList.add("was-active");
    curEl.classList.remove("active");
    curEl.setAttribute("aria-hidden", "true");
    nextEl.classList.remove("was-active");
    nextEl.classList.add("active");
    nextEl.setAttribute("aria-hidden", "false");
    activeImgSlot = activeImgSlot === "A" ? "B" : "A";
    curClearTimer = setTimeout(() => curEl.classList.remove("was-active"), 900);
  }

  function renderSpotlight(idx, opts = {}) {
    const { immediate = false, moveFocus = false } = opts;
    spotIndex = (idx + D.spotlight.length) % D.spotlight.length;
    const item = D.spotlight[spotIndex];
    const copy = $("#spotCopy");

    const applyText = () => {
      $("#spotBadge").textContent = item.badge;
      $("#spotCounter").textContent = `0${spotIndex + 1} / 0${D.spotlight.length}`;
      $("#spotTitle").textContent = item.title;
      $("#spotMeta").textContent = item.meta;
      $("#spotDetail").textContent = item.detail;
      $("#spotBookBtn").dataset.txTitle = item.txTitle;
      $("#spotBookBtn").setAttribute("aria-label", `Book ${item.txTitle}`);
      syncSpotDots(moveFocus);
    };

    clearTimeout(spotTextTimer);
    if (immediate || prefersReduced) {
      if (immediate) buildSpotDots();
      applyText();
      if (immediate) {
        const imgA = $("#spotImgA");
        if (imgA && item.image) {
          imgA.src = item.image;
          imgA.alt = item.alt || "";
          imgA.style.objectPosition = item.pos || "50% 45%";
        }
      } else {
        crossfadeSpotImage(item);
      }
    } else {
      copy.classList.add("switching");
      spotTextTimer = setTimeout(() => {
        applyText();
        copy.classList.remove("switching");
      }, 160);
      crossfadeSpotImage(item);
    }

    restartSpotProgress();
  }

  /* ==================== SLIDING FILTER PILL ==================== */
  function updateRailFades() {
    const rail = $("#filterRail");
    const wrap = $(".filter-rail-wrap");
    if (!rail || !wrap) return;
    const overflow = rail.scrollWidth - rail.clientWidth > 6;
    wrap.classList.toggle("has-overflow-left", overflow && rail.scrollLeft > 6);
    wrap.classList.toggle("has-overflow-right", overflow && rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 6);
  }

  function moveFilterPill() {
    const rail = $("#filterRail");
    const pill = $("#filterPill");
    const activeBtn = $(".f-tab.active", rail);
    if (!rail || !pill || !activeBtn) return;
    pill.style.width = `${activeBtn.offsetWidth}px`;
    pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
    updateRailFades();
  }

  function renderTreatments(animate = true) {
    const grid = $("#txGrid");
    const items = activeFilter === "all"
      ? D.treatments
      : D.treatments.filter((t) => t.category === activeFilter);

    const draw = () => {
      grid.innerHTML = items
        .map((t, i) => `
          <article class="tx-card${animate && !prefersReduced ? " wave-in" : ""}" style="--i:${i}">
            <div>
              <div class="tx-card-top">
                <span class="tx-cat">${esc(t.categoryLabel)}</span>
                <span class="tx-idx" aria-hidden="true">0${i + 1}</span>
              </div>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.summary)}</p>
            </div>
            <div class="tx-meta">
              <div class="tx-specs">
                <span>${esc(t.duration)}</span>
                <span class="tx-downtime">
                  <span class="dt-dot${t.downtimeTone === "mild" ? " dt-dot--mild" : ""}" aria-hidden="true"></span>
                  ${esc(t.downtime)}
                </span>
              </div>
              <button type="button" class="btn btn-outline btn-xs" data-open-tx="${esc(t.id)}">
                <span>Protocol</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        `)
        .join("");
      grid.classList.remove("updating");
      const ann = $("#txAnnouncer");
      if (ann && animate) {
        ann.textContent = `Showing ${items.length} treatment protocol${items.length === 1 ? "" : "s"}.`;
      }
    };

    clearTimeout(txRenderTimer);
    if (!animate || prefersReduced) {
      draw();
      return;
    }
    grid.classList.add("updating");
    txRenderTimer = setTimeout(draw, 140);
  }

  /* ==================== TREATMENT DRAWER ==================== */
  function openTxDrawer(id) {
    const t = D.treatments.find((x) => x.id === id);
    if (!t) return;
    lastFocusedEl = document.activeElement;
    $("#drawerCat").textContent = t.categoryLabel;
    $("#drawerTitle").textContent = t.title;
    $("#drawerSummary").textContent = t.summary;
    $("#drawerMeta").textContent = `${t.duration} · ${t.downtime}`;
    $("#drawerIdeal").textContent = t.idealFor;
    $("#drawerSteps").innerHTML = t.steps
      .map((s, i) => `<li style="--si:${i}"><strong>Step 0${i + 1}:</strong> ${esc(s)}</li>`)
      .join("");
    $("#drawerBookBtn").dataset.prefillTx = t.title;
    const backdrop = $("#txDrawerBackdrop");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    setPageInert(true);
    clearTimeout(focusTimer);
    focusTimer = setTimeout(() => $("#drawerCloseBtn").focus(), 80);
  }

  function closeTxDrawer(restoreFocus = true) {
    const backdrop = $("#txDrawerBackdrop");
    if (!backdrop.classList.contains("open")) return;
    clearTimeout(focusTimer);
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    setPageInert(false);
    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  /* ==================== INTERACTIVE SKIN LAB (GPU TRANSFORM DIVIDER) ==================== */
  function updateCompareVisual(value) {
    const stage = $("#compareStage");
    const v = Math.max(14, Math.min(86, Number(value)));
    const w = stage ? stage.clientWidth : 300;
    const px = ((v / 100) * w).toFixed(1);
    const range = $("#compareRange");
    if (range) {
      range.value = String(Math.round(v));
      range.setAttribute("aria-valuetext", `${Math.round(v)} percent baseline, ${Math.round(100 - v)} percent target view`);
    }
    $("#compareAfter").style.clipPath = `inset(0 0 0 ${v}%)`;
    $("#compareDivider").style.transform = `translate3d(${px}px, 0, 0)`;
    $("#compareHandle").style.transform = `translate3d(${px}px, 0, 0)`;
    // Fade text & corner pills early so the divider never slices through labels (incl. 480px)
    $("#beforeContent").style.opacity = v < 46 ? "0" : "1";
    $("#afterContent").style.opacity = v > 54 ? "0" : "1";
    $("#beforeTag").style.opacity = v < 40 ? "0" : "1";
    $("#afterTag").style.opacity = v > 60 ? "0" : "1";
  }

  function selectConcern(key, immediate = false) {
    const c = D.concerns[key];
    if (!c) return;
    activeConcern = key;
    $$(".c-chip").forEach((b) => {
      const active = b.dataset.concern === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });

    const apply = () => {
      $("#labTitle").textContent = c.title;
      $("#labDesc").textContent = c.desc;
      $("#labTime").textContent = c.time;
      $("#labDown").textContent = c.downtime;
      $("#labPlan").textContent = c.plan;
      $("#compareFocusMetric").textContent = c.focusMetric;
      $("#beforeTag").textContent = c.beforeTag;
      $("#beforeTitle").textContent = c.beforeTitle;
      $("#beforeNote").textContent = c.beforeNote;
      $("#afterTag").textContent = c.afterTag;
      $("#afterTitle").textContent = c.afterTitle;
      $("#afterNote").textContent = c.afterNote;
      $("#mobBeforeTag").textContent = c.beforeTag;
      $("#mobBeforeTitle").textContent = c.beforeTitle;
      $("#mobBeforeNote").textContent = c.beforeNote;
      $("#mobAfterTag").textContent = c.afterTag;
      $("#mobAfterTitle").textContent = c.afterTitle;
      $("#mobAfterNote").textContent = c.afterNote;
      const sr = $("#compareSrSummary");
      if (sr) {
        sr.textContent = `${c.title}: ${c.time}, downtime ${c.downtime}, roadmap ${c.plan}. ${c.beforeTag}: ${c.beforeTitle}, ${c.beforeNote}. ${c.afterTag}: ${c.afterTitle}, ${c.afterNote}.`;
      }
    };

    const info = $("#labInfo");
    clearTimeout(labSwapTimer);
    if (immediate || prefersReduced) {
      apply();
    } else {
      info.classList.add("switching");
      labSwapTimer = setTimeout(() => {
        apply();
        info.classList.remove("switching");
      }, 150);
    }
  }

  function bindCompareDrag() {
    const stage = $("#compareStage");
    if (!stage) return;
    let dragging = false;

    const setFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
      updateCompareVisual(pct);
    };

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.classList.add("dragging");
      stage.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      setFromClientX(e.clientX);
    });
    const endDrag = () => {
      dragging = false;
      stage.classList.remove("dragging");
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
  }

  /* ==================== ROVING TABLIST / RADIOGROUP KEYBOARD NAV ==================== */
  function bindRovingKeys(containerSelector, itemSelector) {
    const host = $(containerSelector);
    if (!host) return;
    host.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      const items = $$(itemSelector, host);
      const curIdx = items.indexOf(document.activeElement);
      if (curIdx === -1) return;
      e.preventDefault();
      let nextIdx = curIdx;
      if (e.key === "ArrowRight") nextIdx = (curIdx + 1) % items.length;
      if (e.key === "ArrowLeft") nextIdx = (curIdx - 1 + items.length) % items.length;
      if (e.key === "Home") nextIdx = 0;
      if (e.key === "End") nextIdx = items.length - 1;
      items[nextIdx].focus();
      items[nextIdx].click();
    });
  }

  /* ==================== REVIEWS & FAQ ==================== */
  function renderReviews() {
    $$("[data-stars]").forEach((el) => {
      el.innerHTML = starsMarkup(Number(el.dataset.stars || 5));
    });
    $("#reviewsGrid").innerHTML = D.reviews
      .map((r, i) => `
        <article class="review-card reveal" style="--i:${i}">
          <div>
            <div class="stars" role="img" aria-label="5 out of 5 stars">${starsMarkup(5)}</div>
            <p class="review-text">"${esc(r.text)}"</p>
          </div>
          <div class="review-author">
            <span class="review-avatar" aria-hidden="true">${esc(r.initials)}</span>
            <div>
              <strong>${esc(r.name)}</strong>
              <span>${esc(r.treatment)}</span>
            </div>
          </div>
        </article>
      `)
      .join("");
  }

  function renderFaqs() {
    $("#faqList").innerHTML = D.faqs
      .map((f, i) => `
        <div class="faq-item reveal${i === 0 ? " open" : ""}" style="--i:${i}">
          <button type="button" class="faq-q" aria-expanded="${i === 0}" aria-controls="faqBody${i}">
            <span>${esc(f.q)}</span>
            <span class="faq-ico" aria-hidden="true">${PLUS_SVG}</span>
          </button>
          <div class="faq-body" id="faqBody${i}">
            <div class="faq-body-inner">
              <div class="faq-a">${esc(f.a)}</div>
            </div>
          </div>
        </div>
      `)
      .join("");
  }

  /* ==================== MOBILE DRAWER ==================== */
  function setMobDrawer(open, restoreFocus = true) {
    const drawer = $("#mobDrawer");
    const isCurrentlyOpen = drawer.classList.contains("open");
    if (open === isCurrentlyOpen) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    $("#mobMenuBtn").setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("lock", open);
    if (open) {
      lastFocusedEl = document.activeElement;
      setPageInert(true);
      clearTimeout(focusTimer);
      focusTimer = setTimeout(() => $("#mobCloseBtn").focus(), 90);
    } else {
      clearTimeout(focusTimer);
      setPageInert(false);
      if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }
  }

  /* ==================== DROPDOWN CLOSE HELPER ==================== */
  function dismissNavDrop() {
    const wrap = $("#navDropWrap");
    const trigger = $("#navTreatmentsTrigger");
    if (!wrap) return;
    wrap.classList.add("drop-closed");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (wrap.contains(document.activeElement) && document.activeElement.blur) {
      document.activeElement.blur();
    }
  }

  /* ==================== SCROLL SPY & SAFE PARALLAX ==================== */
  function initScrollEffects() {
    const header = $("#siteHeader");
    const line = $("#scrollLine");
    const spotParallax = $("#spotParallax");
    const scrollTopBtn = $("#scrollTopBtn");
    const ringFill = $("#scrollRingFill");
    const ringCircumference = 125.66;
    const navLinks = $$("[data-nav]");
    const sections = navLinks.map((a) => ({ link: a, el: document.getElementById(a.dataset.nav) })).filter((s) => s.el);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, y / max);
        header.classList.toggle("scrolled", y > 16);
        line.style.transform = `scaleX(${progress})`;

        if (scrollTopBtn) scrollTopBtn.classList.toggle("show", y > 620);
        if (ringFill) {
          ringFill.style.strokeDashoffset = String((ringCircumference * (1 - progress)).toFixed(2));
        }

        // Clamped to 20px max, well inside the 12% top/bottom image bleed
        if (!prefersReduced && spotParallax && window.innerWidth >= 960 && y < 900) {
          const offset = Math.min(20, y * 0.032);
          spotParallax.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }

        let current = "";
        sections.forEach(({ el }) => {
          const top = el.getBoundingClientRect().top;
          if (top <= 160) current = el.id;
        });
        navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ==================== PHONE VALIDATION ==================== */
  function isValidPhone(raw) {
    const trimmed = raw.trim();
    if (!/^\+?[\d\s()-]+$/.test(trimmed)) return false;
    const digits = trimmed.replace(/\D/g, "");
    if (trimmed.startsWith("+") && !trimmed.startsWith("+91")) {
      return digits.length >= 10 && digits.length <= 15;
    }
    let normalized = digits;
    if (normalized.length === 12 && normalized.startsWith("91")) normalized = normalized.slice(2);
    if (normalized.length === 11 && normalized.startsWith("0")) normalized = normalized.slice(1);
    return /^[6-9]\d{9}$/.test(normalized);
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) { /* Fallback below */ }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  /* ==================== INIT ==================== */
  function init() {
    hydrateBrand();
    renderMarquee();
    renderMetrics();
    renderSpotlight(0, { immediate: true });
    renderTreatments(false);
    selectConcern("glow", true);
    updateCompareVisual(50);
    bindCompareDrag();
    renderReviews();
    renderFaqs();

    // Sync initial roving tabindexes on filter rail & slot pills
    $$(".f-tab").forEach((b) => { b.tabIndex = b.classList.contains("active") ? 0 : -1; });
    $$(".slot-btn").forEach((b) => { b.tabIndex = b.classList.contains("active") ? 0 : -1; });
    moveFilterPill();

    bindRovingKeys("#filterRail", ".f-tab");
    bindRovingKeys(".concern-chips", ".c-chip");
    bindRovingKeys(".slot-pills", ".slot-btn");

    const yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const dateInput = $("#apptDate");
    if (dateInput) {
      const istToday = getISTNowParts().iso;
      dateInput.min = istToday;
      dateInput.max = addDaysISO(istToday, 90);
      dateInput.value = nextClinicDateISO();
    }

    if (reducedMQ && typeof reducedMQ.addEventListener === "function") {
      reducedMQ.addEventListener("change", (ev) => {
        prefersReduced = ev.matches;
        if (prefersReduced) {
          clearTimeout(spotTimer);
          spotTimer = null;
          const bar = $("#spotProgressBar");
          if (bar) bar.classList.remove("running");
        } else {
          restartSpotProgress();
        }
      });
    }

    // Resize updates for pill, GPU compare divider, mobile drawer auto-close, and parallax reset
    const onResize = () => {
      moveFilterPill();
      updateCompareVisual($("#compareRange").value);
      if (window.innerWidth >= 960) {
        if ($("#mobDrawer").classList.contains("open")) setMobDrawer(false, false);
      } else if ($("#spotParallax")) {
        $("#spotParallax").style.transform = "";
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    const filterRail = $("#filterRail");
    if (filterRail) filterRail.addEventListener("scroll", updateRailFades, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize);
    }

    const scrollTopBtn = $("#scrollTopBtn");
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    }

    // Nav dropdown hover/focus management
    const navDropWrap = $("#navDropWrap");
    const navTreatmentsTrigger = $("#navTreatmentsTrigger");
    if (navDropWrap) {
      if (navTreatmentsTrigger) {
        navTreatmentsTrigger.addEventListener("click", () => dismissNavDrop());
      }
      navDropWrap.addEventListener("mouseenter", () => {
        navDropWrap.classList.remove("drop-closed");
        if (navTreatmentsTrigger) navTreatmentsTrigger.setAttribute("aria-expanded", "true");
      });
      navDropWrap.addEventListener("mouseleave", () => {
        navDropWrap.classList.remove("drop-closed");
        if (navTreatmentsTrigger) navTreatmentsTrigger.setAttribute("aria-expanded", "false");
      });
      navDropWrap.addEventListener("focusin", () => {
        navDropWrap.classList.remove("drop-closed");
        if (navTreatmentsTrigger) navTreatmentsTrigger.setAttribute("aria-expanded", "true");
      });
      navDropWrap.addEventListener("focusout", (e) => {
        if (!navDropWrap.contains(e.relatedTarget) && navTreatmentsTrigger) {
          navTreatmentsTrigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Pause hero auto-advance cleanly across hover, focus, and hidden tab
    const stage = $(".hero-stage");
    if (stage) {
      stage.addEventListener("mouseenter", () => syncSpotlightPause("hover", true));
      stage.addEventListener("mouseleave", () => syncSpotlightPause("hover", false));
      stage.addEventListener("focusin", () => syncSpotlightPause("focus", true));
      stage.addEventListener("focusout", (e) => {
        if (!stage.contains(e.relatedTarget)) syncSpotlightPause("focus", false);
      });
    }
    document.addEventListener("visibilitychange", () => {
      syncSpotlightPause("hidden", document.hidden);
    });

    // Throttled cursor-tracked card sheen on desktop mouse only
    let glowRaf = false;
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || glowRaf) return;
      const card = e.target.closest(".tx-card");
      if (!card) return;
      glowRaf = true;
      const { clientX, clientY } = e;
      requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${clientX - rect.left}px`);
        card.style.setProperty("--my", `${clientY - rect.top}px`);
        glowRaf = false;
      });
    }, { passive: true });

    // Delegated click handler
    document.addEventListener("click", (e) => {
      const spot = e.target.closest("[data-spot]");
      if (spot) { renderSpotlight(Number(spot.dataset.spot)); return; }

      const ftab = e.target.closest(".f-tab");
      if (ftab) {
        activeFilter = ftab.dataset.filter;
        $$(".f-tab").forEach((b) => {
          const active = b === ftab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
          b.tabIndex = active ? 0 : -1;
        });
        ftab.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", inline: "center", block: "nearest" });
        moveFilterPill();
        renderTreatments(true);
        return;
      }

      const jump = e.target.closest("[data-jump-filter]");
      if (jump) {
        activeFilter = jump.dataset.jumpFilter;
        $$(".f-tab").forEach((b) => {
          const active = b.dataset.filter === activeFilter;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
          b.tabIndex = active ? 0 : -1;
        });
        dismissNavDrop();
        moveFilterPill();
        renderTreatments(true);
        return;
      }

      const openTx = e.target.closest("[data-open-tx]");
      if (openTx) { openTxDrawer(openTx.dataset.openTx); return; }

      const concern = e.target.closest(".c-chip");
      if (concern) { selectConcern(concern.dataset.concern); return; }

      const faqQ = e.target.closest(".faq-q");
      if (faqQ) {
        const item = faqQ.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        faqQ.setAttribute("aria-expanded", String(isOpen));
        return;
      }

      const slotBtn = e.target.closest(".slot-btn");
      if (slotBtn) {
        selectedSlot = slotBtn.dataset.slot;
        $$(".slot-btn").forEach((b) => {
          const active = b === slotBtn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-checked", String(active));
          b.tabIndex = active ? 0 : -1;
        });
        const dEl = $("#apptDate");
        const stEl = $("#apptStatus");
        if (dEl && dEl.classList.contains("is-invalid")) {
          dEl.classList.remove("is-invalid");
          dEl.removeAttribute("aria-invalid");
          if (stEl && stEl.style.color === "var(--danger)") stEl.textContent = "";
        }
      }
    });

    $("#spotNextBtn").addEventListener("click", () => renderSpotlight(spotIndex + 1));
    $("#spotBookBtn").addEventListener("click", () => {
      prefillTreatment($("#spotBookBtn").dataset.txTitle || "Luminance Picosecond Laser");
    });
    $("#labBookBtn").addEventListener("click", () => {
      const c = D.concerns[activeConcern];
      prefillTreatment(c ? c.txTitle : "General MD Skin Consultation");
    });

    $("#drawerCloseBtn").addEventListener("click", () => closeTxDrawer(true));
    $("#txDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("#txDrawerBackdrop")) closeTxDrawer(true);
    });
    $("#drawerBookBtn").addEventListener("click", () => {
      const tx = $("#drawerBookBtn").dataset.prefillTx;
      closeTxDrawer(false);
      prefillTreatment(tx);
    });

    $("#mobMenuBtn").addEventListener("click", () => setMobDrawer(true));
    $("#mobCloseBtn").addEventListener("click", () => setMobDrawer(false, true));
    $$("[data-mob-link]").forEach((a) => a.addEventListener("click", () => setMobDrawer(false, false)));

    $("#compareRange").addEventListener("input", (e) => updateCompareVisual(e.target.value));

    // Form validation & WhatsApp/Copy handoff
    const nameInput = $("#apptName");
    const phoneInput = $("#apptPhone");
    const fallbackBox = $("#apptFallback");
    const copyDraftBtn = $("#copyDraftBtn");
    const status = $("#apptStatus");

    [nameInput, phoneInput, dateInput].filter(Boolean).forEach((inp) => {
      inp.addEventListener("input", () => {
        inp.classList.remove("is-invalid");
        inp.removeAttribute("aria-invalid");
        if (status && status.style.color === "var(--danger)") status.textContent = "";
      });
    });

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener("click", async () => {
        if (!lastDraftMsg) return;
        const ok = await copyTextSafe(lastDraftMsg);
        showToast(ok ? "Appointment details copied" : "Unable to copy — please call our desk");
      });
    }

    $("#apptForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const branch = $("#apptBranch").value;
      const tx = $("#apptTx").value;
      const date = dateInput ? dateInput.value : "";
      const istNow = getISTNowParts();

      [nameInput, phoneInput, dateInput].filter(Boolean).forEach((el) => {
        el.classList.remove("is-invalid");
        el.removeAttribute("aria-invalid");
      });
      if (fallbackBox) fallbackBox.hidden = true;

      if (name.length < 2) {
        status.style.color = "var(--danger)";
        status.textContent = "Please enter your full name (at least 2 characters).";
        nameInput.classList.add("is-invalid");
        nameInput.setAttribute("aria-invalid", "true");
        nameInput.focus();
        return;
      }
      if (!isValidPhone(phone)) {
        status.style.color = "var(--danger)";
        status.textContent = "Please enter a valid 10-digit Indian mobile number (or +country code).";
        phoneInput.classList.add("is-invalid");
        phoneInput.setAttribute("aria-invalid", "true");
        phoneInput.focus();
        return;
      }
      if (!date || date < istNow.iso || (dateInput && dateInput.max && date > dateInput.max)) {
        status.style.color = "var(--danger)";
        status.textContent = `Please select a valid date between today and ${dateInput && dateInput.max ? dateInput.max : "90 days ahead"} (IST).`;
        dateInput.classList.add("is-invalid");
        dateInput.setAttribute("aria-invalid", "true");
        dateInput.focus();
        return;
      }
      const [yy, mm, dd] = date.split("-").map(Number);
      if (new Date(yy, mm - 1, dd).getDay() === 0) {
        status.style.color = "var(--danger)";
        status.textContent = "Our clinics are closed on Sundays. Please pick a Mon – Sat date.";
        dateInput.classList.add("is-invalid");
        dateInput.setAttribute("aria-invalid", "true");
        dateInput.focus();
        return;
      }
      if (date === istNow.iso && slotToMinutes(selectedSlot) <= istNow.hour * 60 + istNow.minute) {
        status.style.color = "var(--danger)";
        status.textContent = `The ${selectedSlot} IST slot has already passed today. Please choose a later slot or date.`;
        dateInput.classList.add("is-invalid");
        dateInput.setAttribute("aria-invalid", "true");
        dateInput.focus();
        return;
      }

      lastDraftMsg = `Hi Lumière Skin Clinic! I'd like to book a dermatologist appointment.\nName: ${name}\nPhone: ${phone}\nBranch: ${branch}\nConcern/Protocol: ${tx}\nPreferred Date: ${date} at ${selectedSlot} IST`;
      const waNum = String(D.brand.whatsappNumber || "").replace(/\D/g, "");
      if (!waNum) {
        status.style.color = "var(--sage)";
        status.textContent = `Draft ready for ${date} (${selectedSlot} IST). Direct WhatsApp isn't linked yet — copy details or call ${D.brand.phone}.`;
        if (fallbackBox) fallbackBox.hidden = false;
        showToast("Appointment draft ready — copy or call desk");
        return;
      }

      const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(lastDraftMsg)}`;
      const win = window.open(waUrl, "_blank", "noopener,noreferrer");
      status.style.color = "var(--sage)";
      if (!win) {
        status.textContent = `Pop-up blocked. Please copy your ${date} (${selectedSlot} IST) details or call our desk below.`;
        showToast("Pop-up blocked — copy details or call desk");
      } else {
        status.textContent = `Appointment draft ready for ${date} (${selectedSlot} IST). Opening WhatsApp…`;
        showToast("Opening WhatsApp with your slot details");
      }
      if (fallbackBox) fallbackBox.hidden = false;
    });

    // Intersection observers for reveals & counters
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          if (en.target.closest(".metrics-strip") || en.target.classList.contains("metric-item")) {
            animateCounters();
          }
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));

    const metricsStrip = $(".metrics-strip");
    if (metricsStrip && metricsStrip.getBoundingClientRect().top < window.innerHeight) {
      $$(".metric-item", metricsStrip).forEach((el) => el.classList.add("in"));
      animateCounters();
    }

    initScrollEffects();

    // Global keyboard handling: Escape, focus traps, spotlight roving arrows
    document.addEventListener("keydown", (e) => {
      const txOpen = $("#txDrawerBackdrop").classList.contains("open");
      const mobOpen = $("#mobDrawer").classList.contains("open");
      if (txOpen) trapFocusIn($("#txDrawerBackdrop"), e);
      if (mobOpen) trapFocusIn($("#mobDrawer"), e);

      if (e.key === "Escape") {
        if (txOpen) closeTxDrawer(true);
        if (mobOpen) setMobDrawer(false, true);
        dismissNavDrop();
      }
      if (e.target.closest && e.target.closest("#spotDots")) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          renderSpotlight(spotIndex + 1, { moveFocus: true });
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          renderSpotlight(spotIndex - 1, { moveFocus: true });
        } else if (e.key === "Home") {
          e.preventDefault();
          renderSpotlight(0, { moveFocus: true });
        } else if (e.key === "End") {
          e.preventDefault();
          renderSpotlight(D.spotlight.length - 1, { moveFocus: true });
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
