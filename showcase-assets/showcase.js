(function () {
  "use strict";
  const CFG = window.STUDIO_CONFIG || {};
  const CATEGORIES = window.SHOWCASE_CATEGORIES || [];
  const TONES = window.SHOWCASE_TONES || [];
  const DEMOS = window.SHOWCASE_DEMOS || [];

  const state = {
    category: "all",
    tone: "all",
    query: "",
    activeDemoId: null,
    viewport: "desktop",
    s1DemoId: "lumiere-skin",
    s2Cat: "events",
    s2DemoId: "noir-atelier",
    activeScene: 0,
    lastFocusEl: null,
    lastEnquiryFocusEl: null
  };

  /* Dynamically measured pixel timeline marks (zero nested scroll traps!) */
  let marks = {
    vh: 900,
    s0End: 650,
    s1Start: 420,
    s1Peak: 1120,
    s1End: 1650,
    s2Start: 1380,
    s2Peak: 1960,
    s2End: 2450,
    s3Start: 2180,
    s3Peak: 2780,
    s3End: 3250,
    s4RiseStart: 2950,
    s4Start: 3500,
    s4Scroll: 600,
    s4End: 4100,
    s5RiseStart: 4100,
    s5Start: 4620,
    s5Scroll: 300,
    s5End: 4920,
    totalMax: 4920
  };
  let lastPointerActiveScene = -1;

  function measureTimeline(keepFilterPin = false) {
    const runway = $("#scrollRunway");
    if (!isDesktopStage()) {
      if (runway) runway.style.height = "";
      return;
    }
    const prevY = window.scrollY;
    const prevInS4 = prevY >= marks.s4RiseStart - 20 && prevY <= marks.s5RiseStart + 80;

    const vh = Math.max(540, window.innerHeight);
    const gInner = $("#galleryInner");
    const pInner = $("#processInner");
    const s4Scroll = gInner ? Math.max(0, Math.ceil(gInner.scrollHeight - vh)) : 0;
    const s5Scroll = pInner ? Math.max(0, Math.ceil(pInner.scrollHeight - vh)) : 0;

    // Tight, balanced, responsive scroll lengths — zero dead zones!
    const s0Len = Math.round(vh * 0.62);
    const s1Len = Math.round(vh * 0.92);
    const s2Len = Math.round(vh * 0.78);
    const s3Len = Math.round(vh * 0.80);
    const s4Rise = Math.round(vh * 0.56);
    const s5Rise = Math.round(vh * 0.52);

    const s0End = s0Len;
    const s1Start = Math.round(s0End * 0.66);
    const s1End = s0End + s1Len;
    const s1Peak = Math.round(s0End + s1Len * 0.48);

    const s2Start = s1End - Math.round(vh * 0.24);
    const s2End = s1End + s2Len;
    const s2Peak = Math.round(s1End + s2Len * 0.46);

    const s3Start = s2End - Math.round(vh * 0.22);
    const s3End = s2End + s3Len;
    const s3Peak = Math.round(s2End + s3Len * 0.48);

    // Gallery sheet rises cleanly over Scene 3, scrolls 1:1 with cards,
    // and Process sheet rises IMMEDIATELY at the exact pixel the last card ends!
    const s4RiseStart = s3End - Math.round(vh * 0.26);
    const s4Start = s4RiseStart + s4Rise;
    const s4End = s4Start + s4Scroll;

    const s5RiseStart = s4End;
    const s5Start = s5RiseStart + s5Rise;
    const s5End = s5Start + s5Scroll;

    marks = {
      vh,
      s0End,
      s1Start,
      s1Peak,
      s1End,
      s2Start,
      s2Peak,
      s2End,
      s3Start,
      s3Peak,
      s3End,
      s4RiseStart,
      s4Start,
      s4Scroll,
      s4End,
      s5RiseStart,
      s5Start,
      s5Scroll,
      s5End,
      totalMax: Math.max(1, s5End)
    };

    if (runway) runway.style.height = `${marks.totalMax + vh}px`;

    // If user filtered Gallery cards while browsing Scene 4 and the list got shorter,
    // snap smoothly to the top of Scene 4 instead of landing in empty space or Scene 5
    if (keepFilterPin && prevInS4 && prevY > marks.s4End) {
      window.scrollTo({ top: marks.s4Start, behavior: "instant" });
    }
  }
  const ARC_IDS = ["noir-atelier", "lumiere-skin", "aarohan-builders", "av-creation", "enrich-glow", "aurora-3d"];
  const ARC_POSES = [
    { ty: 24, rot: -7.5, z: 1 },
    { ty: 8, rot: -3.5, z: 2 },
    { ty: 0, rot: -1.2, z: 3 },
    { ty: 0, rot: 1.2, z: 4 },
    { ty: 8, rot: 3.5, z: 3 },
    { ty: 24, rot: 7.5, z: 2 }
  ];

  /* 6 Outer-Wing Floating Orbit Cards for Scene 3 — center headline corridor stays 100% clear! */
  const ORBIT_DEFS = [
    { id: "noir-atelier", left: "4%", top: "13%", rot: -7, dx: -1, dy: -0.7 },
    { id: "av-creation", left: "5%", top: "42%", rot: 3.5, dx: -0.8, dy: 0.05 },
    { id: "aarohan-builders", left: "6%", bottom: "7%", rot: -5, dx: -0.9, dy: 0.75 },
    { id: "aura-dental", right: "5.5%", top: "13%", rot: 7, dx: 1, dy: -0.7 },
    { id: "ahilyanagar-decor", right: "6%", top: "42%", rot: -3.5, dx: 0.8, dy: 0.05 },
    { id: "enrich-glow", right: "6%", bottom: "7%", rot: 5, dx: 0.9, dy: 0.75 }
  ];

  const S2_PICKS = [
    { cat: "events", label: "Events", demoId: "noir-atelier" },
    { cat: "clinics", label: "Clinics", demoId: "aura-dental" },
    { cat: "builders", label: "Builders", demoId: "aarohan-builders" },
    { cat: "ecommerce", label: "Commerce", demoId: "palassh-flowers" }
  ];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const cleanDigits = (s) => String(s || "").replace(/\D/g, "");
  const isReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isDesktopStage = () =>
    window.innerWidth >= 920 && !isReducedMotion();
  const isMobileAnim = () =>
    window.innerWidth < 920 && !isReducedMotion();
  const isFinePointer = () => window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  let mobileObserver = null;
  let deckTicking = false;
  let lastStageMode = "";

  function clearStageInlineStyles() {
    [
      "#heroWaves", "#heroCenter", "#s1Phone", "#s1Sheen",
      "#s1Ring1", "#s1Ring2", "#s1Ring3", "#s1Heading",
      "#opTl", "#opTr", "#opBl", "#opBr",
      "#s2Card", "#s2Panel", "#s3Center"
    ].forEach((sel) => {
      const el = $(sel);
      if (el) { el.style.transform = ""; el.style.opacity = ""; }
    });
    $$(".arc-card").forEach((c) => {
      c.style.transform = "";
      ["--stx", "--sty", "--srx", "--sry", "--srz"].forEach((v) => c.style.removeProperty(v));
    });
    $$(".s3-card").forEach((c) => { c.style.transform = ""; c.style.opacity = ""; });
  }

  const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const loadedScenes = new Set();

  function loadLazyImg(img) {
    if (!img || !img.dataset.src) return;
    const src = img.dataset.src;
    img.removeAttribute("data-src");
    img.src = src;
  }

  function loadSceneImages(sceneIdx) {
    const idx = Number(sceneIdx);
    if (loadedScenes.has(idx)) return;
    loadedScenes.add(idx);
    const el = $(`#scene${idx}`);
    if (!el) return;
    $$("img[data-src]", el).forEach(loadLazyImg);
  }

  let lazyObserver = null;
  function setupLazyImages() {
    if (!("IntersectionObserver" in window)) {
      [1, 2, 3, 4].forEach(loadSceneImages);
      return;
    }
    if (lazyObserver) { lazyObserver.disconnect(); lazyObserver = null; }
    if (isDesktopStage()) return;

    lazyObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          if (target.tagName === "IMG") {
            loadLazyImg(target);
          } else if (target.id === "scene1" || target.id === "scene2" || target.id === "scene3") {
            loadSceneImages(target.id.replace("scene", ""));
          }
          obs.unobserve(target);
        });
      },
      { rootMargin: "400px 0px" }
    );

    ["#scene1", "#scene2", "#scene3"].forEach((sel) => {
      const el = $(sel);
      if (el && !loadedScenes.has(Number(sel.slice(-1)))) lazyObserver.observe(el);
    });
    $$("#demoGrid img[data-src]").forEach((img) => {
      if (loadedScenes.has(4)) loadLazyImg(img);
      else lazyObserver.observe(img);
    });
  }

  function disableMobileAnim() {
    document.documentElement.classList.remove("js-mobile-anim");
    if (mobileObserver) { mobileObserver.disconnect(); mobileObserver = null; }
  }

  function updateMobileDeckTilt() {
    const deck = $("#arcDeck");
    if (!deck || !isMobileAnim()) return;
    const cards = $$(".arc-card", deck);
    if (!cards.length) return;
    const dr = deck.getBoundingClientRect();
    const deckMid = dr.left + dr.width / 2;
    const span = Math.max(180, dr.width * 0.62);
    cards.forEach((c) => {
      const cr = c.getBoundingClientRect();
      const mid = cr.left + cr.width / 2;
      const d = clamp((mid - deckMid) / span, -1.2, 1.2);
      const absD = Math.abs(d);
      const sc = lerp(1.0, 0.90, clamp(absD, 0, 1));
      const ry = clamp(-d * 14, -15, 15);
      const ty = clamp(absD * 10, 0, 12);
      c.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    });
  }

  function setupMobileReveals() {
    if (!isMobileAnim() || !("IntersectionObserver" in window)) {
      disableMobileAnim();
      return;
    }
    document.documentElement.classList.add("js-mobile-anim");
    if (!mobileObserver) {
      mobileObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("m-in");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }

    const targets = [
      ...$$(".s1-center-heading, .s2-head, .s3-center, .gallery-head, .filter-bar, .process-head, .cta-banner, .footer-grid"),
      ...$$(".s3-card"),
      ...$$(".demo-card"),
      ...$$(".b-card")
    ];
    targets.forEach((el, idx) => {
      const isS3 = el.classList.contains("s3-card");
      if (!isS3 && !el.classList.contains("m-reveal")) {
        el.classList.add("m-reveal");
        const delay = el.classList.contains("demo-card")
          ? (idx % 2) * 70
          : el.classList.contains("b-card")
            ? (idx % 3) * 85
            : 0;
        if (delay) el.style.setProperty("--md", `${delay}ms`);
      }
      if (!el.classList.contains("m-in")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add("m-in");
        } else {
          mobileObserver.observe(el);
        }
      }
    });
  }

  function applyMobileTimeline() {
    const vh = Math.max(480, window.innerHeight);

    // Scene 0: gentle hero lift + wave drift on vertical scroll
    const s0 = $("#scene0");
    if (s0) {
      const r0 = s0.getBoundingClientRect();
      const out0 = clamp(-r0.top / Math.max(1, r0.height * 0.85), 0, 1);
      const hc = $("#heroCenter");
      if (hc) {
        hc.style.transform = `translate3d(0, ${(-out0 * 34).toFixed(1)}px, 0) scale(${lerp(1, 0.94, out0).toFixed(3)})`;
        hc.style.opacity = lerp(1, 0.55, out0).toFixed(3);
      }
      const hw = $("#heroWaves");
      if (hw) hw.style.transform = `translate3d(${(-out0 * 52).toFixed(1)}px, ${(-out0 * 14).toFixed(1)}px, 0)`;
    }

    // Scene 1: continuous 3D phone reveal + sheen + radar rings
    const s1 = $("#scene1");
    if (s1) {
      const r1 = s1.getBoundingClientRect();
      const p1 = clamp((vh - r1.top) / Math.max(1, vh + r1.height), 0, 1);
      const phone = $("#s1Phone");
      if (phone) {
        const ry = lerp(-17, 15, p1);
        const rx = lerp(15, -6, p1);
        const rz = lerp(-2.4, 2.0, p1);
        const sc = lerp(0.87, 1.04, Math.sin(p1 * Math.PI));
        const ty = lerp(24, -14, p1);
        phone.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }
      const sheen = $("#s1Sheen");
      if (sheen) {
        sheen.style.opacity = (0.22 + Math.sin(p1 * Math.PI) * 0.62).toFixed(2);
      }
      const ringScale = lerp(0.78, 1.08, p1);
      ["#s1Ring1", "#s1Ring2", "#s1Ring3"].forEach((sel, idx) => {
        const el = $(sel);
        if (el) el.style.transform = `scale(${(ringScale + idx * 0.03).toFixed(3)})`;
      });
    }

    // Scene 2: niche studio preview card & panel 3D tilt-in
    const s2 = $("#scene2");
    if (s2) {
      const r2 = s2.getBoundingClientRect();
      const in2 = smoothstep(vh * 0.98, vh * 0.22, r2.top);
      const card = $("#s2Card");
      if (card) {
        card.style.transform = `perspective(960px) translate3d(0, ${((1 - in2) * 32).toFixed(1)}px, 0) rotateX(${((1 - in2) * 11).toFixed(2)}deg) scale(${lerp(0.93, 1, in2).toFixed(3)})`;
      }
      const panel = $("#s2Panel");
      if (panel) {
        panel.style.transform = `translate3d(0, ${((1 - in2) * 40).toFixed(1)}px, 0)`;
      }
    }

    // Scene 3: opposing vertical parallax drift across 2-column grid
    const s3 = $("#scene3");
    if (s3) {
      const r3 = s3.getBoundingClientRect();
      const p3 = clamp((vh - r3.top) / Math.max(1, vh + r3.height), 0, 1);
      $$(".s3-card").forEach((card, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        const ty = (p3 - 0.5) * 26 * dir;
        const rot = dir * lerp(2.2, -1.6, p3);
        card.style.opacity = "";
        card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });
    }

    updateMobileDeckTilt();
  }

  function getCatIcon(name) {
    const map = {
      grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
      sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>',
      clinic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 7-6-14-3 7H2"/></svg>',
      building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg>',
      bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>'
    };
    return map[name] || map.grid;
  }

  function countByCategory(id) {
    return id === "all" ? DEMOS.length : DEMOS.filter((d) => d.category === id).length;
  }

  function getFilteredDemos() {
    const q = state.query.trim().toLowerCase();
    return DEMOS.filter((d) => {
      if (state.category !== "all" && d.category !== state.category) return false;
      if (state.tone !== "all" && d.tone !== state.tone) return false;
      if (!q) return true;
      return [d.title, d.audience, d.categoryLabel, d.styleBadge, d.location, d.summary].join(" ").toLowerCase().includes(q);
    });
  }

  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#08080D" : "#F6F2E9");
    try { localStorage.setItem("hub-theme", next); } catch (_) {}
    showToast(next === "dark" ? "Obsidian dark theme" : "Cream editorial theme");
  }

  function triggerEnquiry(demo) {
    const msg = demo
      ? `Hi! I liked the "${demo.title}" (${demo.styleBadge}) site on your portfolio. Can we build something like this?`
      : CFG.whatsappIntro || "Hi! I checked your website portfolio and want a site for my business.";
    const digits = cleanDigits(CFG.whatsappNumber);
    if (digits.length >= 8) {
      window.open(`https://wa.me/${digits}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
      return;
    }
    state.lastEnquiryFocusEl = document.activeElement;
    $("#enquiryTitle").textContent = demo ? demo.title : "Enquire";
    $("#enquiryMessage").value = msg;
    const bd = $("#enquiryBackdrop");
    bd.classList.add("is-open");
    bd.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => $("#enquiryCloseBtn")?.focus(), 220);
  }

  function closeEnquiry() {
    const bd = $("#enquiryBackdrop");
    bd.classList.remove("is-open");
    bd.setAttribute("aria-hidden", "true");
    if (!state.activeDemoId) document.body.classList.remove("modal-open");
    state.lastEnquiryFocusEl?.focus?.();
    state.lastEnquiryFocusEl = null;
  }

  /* ===================== SCENE JUMP HELPER ===================== */
  function maxScroll() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function jumpToScene(idx) {
    const i = clamp(Number(idx) || 0, 0, 5);
    if (i >= 1 && i <= 4) loadSceneImages(i);
    if (i === 4) { loadSceneImages(1); loadSceneImages(2); loadSceneImages(3); }
    if (isDesktopStage()) {
      measureTimeline();
      const targets = [0, marks.s1Peak, marks.s2Peak, marks.s3Peak, marks.s4Start, marks.s5Start];
      window.scrollTo({ top: Math.round(targets[i] || 0), behavior: "smooth" });
    } else {
      const el = $(`#scene${i}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ===================== BUILD SCENE 0..5 CONTENT ===================== */
  function hydrateBranding() {
    $("#heroEyebrowText").textContent = `${DEMOS.length} LIVE DEMOS`;
    $("#footerYear").textContent = String(new Date().getFullYear());
    const footChips = $("#footerCatChips");
    if (footChips) {
      footChips.innerHTML = CATEGORIES.filter((c) => c.id !== "all")
        .map((c) => `<span class="footer-chip">${esc(c.label)} · ${countByCategory(c.id)}</span>`)
        .join("");
    }
  }

  function renderArcDeck() {
    const deck = $("#arcDeck");
    if (!deck) return;
    const picks = ARC_IDS.map((id) => DEMOS.find((d) => d.id === id)).filter(Boolean);
    deck.innerHTML = picks
      .map((d, i) => {
        const pose = ARC_POSES[i] || { ty: 0, rot: 0, z: 1 };
        return `
          <button type="button" class="arc-card" data-preview-id="${esc(d.id)}"
            style="--ty:${pose.ty}px;--rot:${pose.rot}deg;z-index:${pose.z}"
            aria-label="Preview ${esc(d.title)}">
            <img src="${esc(d.thumbnail)}" alt="${esc(d.title)}" loading="eager" fetchpriority="high" decoding="async">
            <span class="arc-card-inner">
              <span class="arc-top">
                <span>
                  <span class="arc-cat">${esc(d.categoryLabel)}</span>
                  <span class="arc-title" style="display:block">${esc(d.title)}</span>
                </span>
                <span class="arc-arrow" aria-hidden="true">→</span>
              </span>
              <span class="arc-tag">${esc(d.styleBadge)}</span>
            </span>
          </button>`;
      })
      .join("");
  }

  function applyS1Demo(demoId, forceLoad = false) {
    const d = DEMOS.find((x) => x.id === demoId) || DEMOS[0];
    if (!d) return;
    state.s1DemoId = d.id;
    const img = $("#s1Img");
    if (img) {
      if (forceLoad || loadedScenes.has(1)) {
        loadedScenes.add(1);
        img.removeAttribute("data-src");
        img.style.opacity = "0.2";
        setTimeout(() => { img.src = d.thumbnail; img.alt = d.title; img.style.opacity = "1"; }, 110);
      } else {
        img.dataset.src = d.thumbnail;
        img.alt = d.title;
      }
    }
    $("#s1Url").textContent = d.displayUrl;
    $("#s1Style").textContent = d.styleBadge;
    $("#s1Cat").textContent = d.categoryLabel;
    $("#s1Title").textContent = d.title;
    $("#s1Summary").textContent = d.summary;
    $("#s1Swatches").innerHTML = (d.palette || []).slice(0, 3).map((hex) => `<i style="background:${esc(hex)}"></i>`).join("");
    $$(".mp-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.s1Demo === d.id));
  }

  function renderS2Tabs() {
    const wrap = $("#s2Tabs");
    if (!wrap) return;
    wrap.innerHTML = S2_PICKS.map(
      (p) => `<button type="button" class="s2-tab${state.s2Cat === p.cat ? " is-active" : ""}" data-s2-cat="${p.cat}" data-s2-demo="${p.demoId}" role="tab" aria-selected="${state.s2Cat === p.cat}">${esc(p.label)}</button>`
    ).join("");
    applyS2Demo(state.s2Cat, state.s2DemoId, false);
  }

  function applyS2Demo(cat, demoId, forceLoad = true) {
    const d = DEMOS.find((x) => x.id === demoId) || DEMOS.find((x) => x.category === cat) || DEMOS[0];
    if (!d) return;
    state.s2Cat = cat;
    state.s2DemoId = d.id;
    const img = $("#s2Img");
    if (img) {
      if (forceLoad || loadedScenes.has(2)) {
        loadedScenes.add(2);
        img.removeAttribute("data-src");
        img.style.opacity = "0.25";
        setTimeout(() => { img.src = d.thumbnail; img.alt = d.title; img.style.opacity = "1"; }, 110);
      } else {
        img.dataset.src = d.thumbnail;
        img.alt = d.title;
      }
    }
    $("#s2Badge").textContent = d.styleBadge;
    $("#s2Url").textContent = d.displayUrl;
    $("#s2Loc").textContent = d.location;
    $("#s2NichePill").textContent = `${d.categoryLabel} · ${countByCategory(d.category)} Live Demos`;
    $("#s2Title").textContent = d.title;
    $("#s2Desc").textContent = d.summary;
    $("#s2Features").innerHTML = (d.highlights || []).slice(0, 3).map((h) => `<span class="s2-feat">${esc(h)}</span>`).join("");
    $("#s2Swatches").innerHTML = (d.palette || []).slice(0, 3).map((hex) => `<i style="background:${esc(hex)}"></i>`).join("");
    $("#s2OpenLabel").textContent = `Preview ${d.title}`;
    $$(".s2-tab").forEach((b) => {
      const on = b.dataset.s2Cat === cat;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }

  function renderS3OrbitCards() {
    const layer = $("#s3OrbitLayer");
    if (!layer) return;
    layer.innerHTML = ORBIT_DEFS.map((cfg, i) => {
      const d = DEMOS.find((x) => x.id === cfg.id);
      if (!d) return "";
      const pos = [
        cfg.left ? `left:${cfg.left}` : "",
        cfg.right ? `right:${cfg.right}` : "",
        cfg.top ? `top:${cfg.top}` : "",
        cfg.bottom ? `bottom:${cfg.bottom}` : ""
      ].filter(Boolean).join(";");
      return `
        <button type="button" class="s3-card" data-preview-id="${esc(d.id)}" data-orbit-idx="${i}"
          style="${pos};z-index:${2 + (i % 3)}" aria-label="Preview ${esc(d.title)}">
          <img src="${BLANK_IMG}" data-src="${esc(d.thumbnail)}" alt="${esc(d.title)}" loading="lazy" decoding="async">
          <span class="s3-card-meta">
            <strong>${esc(d.title)}</strong>
            <span>${esc(d.categoryLabel)}</span>
          </span>
        </button>`;
    }).join("");
  }

  function renderCategoryPills() {
    const rail = $("#categoryRail");
    if (!rail) return;
    rail.innerHTML = CATEGORIES.map(
      (c) => `
      <button type="button" class="cat-pill${state.category === c.id ? " is-active" : ""}" data-cat="${esc(c.id)}" aria-pressed="${state.category === c.id}">
        ${getCatIcon(c.icon)}
        <span>${esc(c.label)}</span>
        <span class="cat-badge">${countByCategory(c.id)}</span>
      </button>`
    ).join("");
  }

  function renderToneChips() {
    const rail = $("#toneRail");
    if (!rail) return;
    rail.innerHTML = TONES.map(
      (t) => `<button type="button" class="tone-chip${state.tone === t.id ? " is-active" : ""}" data-tone="${esc(t.id)}">${esc(t.label)}</button>`
    ).join("");
  }

  function bindCardInteractions() {
    if (!isFinePointer()) return;
    $$(".demo-card").forEach((card) => {
      const frame = $(".photo-frame", card);
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 5.2).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 6.2).toFixed(2)}deg`);
        if (frame) {
          const fr = frame.getBoundingClientRect();
          frame.style.setProperty("--mx", `${(((e.clientX - fr.left) / fr.width) * 100).toFixed(1)}%`);
          frame.style.setProperty("--my", `${(((e.clientY - fr.top) / fr.height) * 100).toFixed(1)}%`);
        }
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  function renderDemos() {
    const grid = $("#demoGrid");
    const status = $("#galleryStatus");
    const list = getFilteredDemos();
    if (status) status.innerHTML = `<strong>${list.length}</strong> / ${DEMOS.length}`;
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><h3>No matching sites</h3><button type="button" class="btn-pill-dark" id="resetFiltersBtn">Reset filters</button></div>`;
      $("#resetFiltersBtn")?.addEventListener("click", () => {
        state.category = "all"; state.tone = "all"; state.query = "";
        $("#searchInput").value = ""; $("#searchClear").classList.remove("is-visible");
        renderCategoryPills(); renderToneChips(); renderDemos();
      });
      return;
    }
    grid.innerHTML = list
      .map((d, i) => {
        const dots = (d.palette || []).slice(0, 3).map((hex) => `<i style="background:${esc(hex)}"></i>`).join("");
        const badgeCls = d.isExternalLive ? "frame-top-badge frame-top-badge--live" : "frame-top-badge";
        return `
          <article class="demo-card" data-demo-id="${esc(d.id)}">
            <div class="photo-frame" data-preview-id="${esc(d.id)}" role="button" tabindex="0" aria-label="Preview ${esc(d.title)}">
              <img src="${loadedScenes.has(4) ? esc(d.thumbnail) : BLANK_IMG}"${loadedScenes.has(4) ? "" : ` data-src="${esc(d.thumbnail)}"`} alt="${esc(d.thumbnailAlt)}" loading="lazy" decoding="async">
              <div class="frame-spotlight" aria-hidden="true"></div>
              <div class="frame-scrim" aria-hidden="true"></div>
              <span class="${badgeCls}">${esc(d.styleBadge)}</span>
              <span class="frame-index">${String(i + 1).padStart(2, "0")}</span>
              <div class="frame-hover-bar">
                <span class="frame-preview-pill">Preview Live →</span>
                <span class="frame-open-tag">${esc(d.location)}</span>
              </div>
            </div>
            <div class="card-caption">
              <div class="card-title-col">
                <h3 class="card-title">${esc(d.title)}</h3>
                <span class="card-sub">${esc(d.audience)}</span>
              </div>
              <div class="card-tools">
                <span class="swatch-mini" aria-hidden="true">${dots}</span>
                <a class="mini-act" href="${esc(d.demoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(d.title)}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M7 17L17 7M7 7h10v10"/></svg>
                </a>
                <button type="button" class="mini-act mini-act--wa" data-wa-demo="${esc(d.id)}" aria-label="WhatsApp about ${esc(d.title)}">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.02.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z"/></svg>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");
    bindCardInteractions();
    if (isDesktopStage()) {
      measureTimeline(true);
      requestTick();
    } else {
      setupMobileReveals();
      setupLazyImages();
    }
  }

  /* ===================== TRUE 6-CHAPTER 3D TIMELINE ENGINE ===================== */
  const ptr = { x: 0, y: 0 };
  let ticking = false;

  function setScene(el, visible, opacity, tf, allowPointer = true) {
    if (!el) return;
    el.classList.toggle("is-active", visible);
    el.style.visibility = visible ? "visible" : "hidden";
    el.style.opacity = opacity.toFixed(3);
    el.style.transform = tf;
    el.style.pointerEvents = visible && allowPointer && opacity > 0.45 ? "auto" : "none";
  }

  function applyTimeline() {
    ticking = false;
    const y = window.scrollY;
    const m = marks;
    const p = clamp(y / Math.max(1, m.totalMax), 0, 1);

    const prog = $("#scrollProgress");
    if (prog) prog.style.transform = `scaleX(${p.toFixed(4)})`;

    // Ambient depth blobs drift smoothly across full timeline
    const blobs = $$(".dg-blob");
    if (blobs[0]) blobs[0].style.transform = `translate3d(${(p * 180).toFixed(1)}px, ${(Math.sin(p * 6) * 40).toFixed(1)}px, 0)`;
    if (blobs[1]) blobs[1].style.transform = `translate3d(${(-p * 160).toFixed(1)}px, ${(Math.cos(p * 5) * 50).toFixed(1)}px, 0)`;
    if (blobs[2]) blobs[2].style.transform = `translate3d(${(Math.sin(p * 4) * 90).toFixed(1)}px, ${(-p * 80).toFixed(1)}px, 0)`;

    const mode = isDesktopStage() ? "desktop" : isMobileAnim() ? "mobile" : "reduced";
    if (mode !== lastStageMode) {
      lastStageMode = mode;
      clearStageInlineStyles();
      if (mode === "mobile") {
        setupMobileReveals();
        setupLazyImages();
      } else {
        disableMobileAnim();
        setupLazyImages();
      }
    }

    if (mode !== "desktop") {
      [0, 1, 2, 3, 4, 5].forEach((i) => {
        const s = $(`#scene${i}`);
        if (s) { s.style.opacity = ""; s.style.visibility = ""; s.style.transform = ""; s.style.pointerEvents = ""; }
      });
      const gi = $("#galleryInner"), pi = $("#processInner");
      if (gi) gi.style.transform = "";
      if (pi) pi.style.transform = "";
      if (mode === "mobile") {
        applyMobileTimeline();
      }
      return;
    }

    // Lazy-load images just before each desktop scene enters view (never at y=0)
    if (y > 40) loadSceneImages(1);
    if (y >= m.s2Start - m.vh * 0.45) loadSceneImages(2);
    if (y >= m.s3Start - m.vh * 0.45) loadSceneImages(3);
    if (y >= m.s4RiseStart - m.vh * 0.55) loadSceneImages(4);

    // Active chapter indicator (exact pixel boundaries)
    let activeIdx = 0;
    if (y >= m.s5RiseStart + (m.s5Start - m.s5RiseStart) * 0.45) activeIdx = 5;
    else if (y >= m.s4RiseStart + (m.s4Start - m.s4RiseStart) * 0.45) activeIdx = 4;
    else if (y >= m.s3Start + (m.s3Peak - m.s3Start) * 0.35) activeIdx = 3;
    else if (y >= m.s2Start + (m.s2Peak - m.s2Start) * 0.35) activeIdx = 2;
    else if (y >= m.s1Start + (m.s1Peak - m.s1Start) * 0.35) activeIdx = 1;
    if (activeIdx !== lastPointerActiveScene) {
      lastPointerActiveScene = activeIdx;
      state.activeScene = activeIdx;
      $$("[data-jump-scene]", $("#chapterNav")).forEach((b) => b.classList.toggle("is-active", Number(b.dataset.jumpScene) === activeIdx));
      $$(".rail-dot").forEach((b) => b.classList.toggle("is-active", Number(b.dataset.jumpScene) === activeIdx));
    }

    // ---------- SCENE 0: HERO ----------
    const s0Out = smoothstep(0, m.s0End, y);
    const s0Op = 1 - s0Out;
    setScene($("#scene0"), s0Op > 0.01, s0Op, `scale(${lerp(1, 0.90, s0Out).toFixed(4)})`);
    const hc = $("#heroCenter");
    if (hc) hc.style.transform = `translate3d(0, ${(-s0Out * 62).toFixed(1)}px, 0) scale(${lerp(1, 0.92, s0Out).toFixed(4)})`;
    const hw = $("#heroWaves");
    if (hw) hw.style.transform = `translate3d(${(-s0Out * 88).toFixed(1)}px, ${(-s0Out * 28).toFixed(1)}px, 0)`;
    const arcCards = $$(".arc-card");
    arcCards.forEach((c, i) => {
      const off = i - (arcCards.length - 1) / 2;
      c.style.setProperty("--stx", `${(off * s0Out * 86).toFixed(1)}px`);
      c.style.setProperty("--sty", `${(Math.abs(off) * s0Out * 34 + s0Out * 114).toFixed(1)}px`);
      c.style.setProperty("--srx", `${(s0Out * 16).toFixed(1)}deg`);
      c.style.setProperty("--sry", `${(-off * s0Out * 15).toFixed(1)}deg`);
      c.style.setProperty("--srz", `${(off * s0Out * 7).toFixed(1)}deg`);
    });

    // ---------- SCENE 1: CENTERED 3D PHONE ----------
    const s1In = smoothstep(m.s1Start, m.s1Peak - m.vh * 0.14, y);
    const s1Out = smoothstep(m.s1End - m.vh * 0.24, m.s1End + m.vh * 0.08, y);
    const s1Op = s1In * (1 - s1Out);
    setScene($("#scene1"), s1Op > 0.01, s1Op, `translate3d(0, ${((1 - s1In) * 42 - s1Out * 26).toFixed(1)}px, 0) scale(${(lerp(0.92, 1, s1In) * lerp(1, 0.94, s1Out)).toFixed(4)})`);

    const s1Local = clamp((y - m.s1Start) / Math.max(1, m.s1End - m.s1Start), 0, 1);
    const pRotY = lerp(-32, 22, s1Local) + ptr.x * 14;
    const pRotX = lerp(20, -5, s1Local) - ptr.y * 10;
    const pRotZ = lerp(-3.5, 2, s1Local);
    const pScale = lerp(0.78, 1.05, Math.sin(s1Local * Math.PI * 0.78));
    const pTY = lerp(70, -10, s1Local);
    const phoneEl = $("#s1Phone");
    if (phoneEl) {
      phoneEl.style.transform = `translate3d(0, ${pTY.toFixed(1)}px, 0) perspective(1100px) rotateY(${pRotY.toFixed(2)}deg) rotateX(${pRotX.toFixed(2)}deg) rotateZ(${pRotZ.toFixed(2)}deg) scale(${pScale.toFixed(4)})`;
    }
    const sheen = $("#s1Sheen");
    if (sheen) sheen.style.opacity = (0.35 + (1 - Math.abs(s1Local - 0.5) * 2) * 0.55).toFixed(2);
    const burst = smoothstep(0.18, 0.44, s1Local);
    [
      ["#opTl", -burst * 42 + ptr.x * -16, -burst * 16 + ptr.y * -12, -5],
      ["#opTr", burst * 44 + ptr.x * 18, -burst * 14 + ptr.y * -10, 4],
      ["#opBl", -burst * 48 + ptr.x * -14, burst * 20 + ptr.y * 10, -3],
      ["#opBr", burst * 46 + ptr.x * 20, burst * 22 + ptr.y * 12, 6]
    ].forEach(([sel, tx, ty, rot]) => {
      const el = $(sel);
      if (el) {
        el.style.opacity = (burst * (1 - s1Out)).toFixed(3);
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot}deg) scale(${lerp(0.72, 1, burst).toFixed(3)})`;
      }
    });
    const rScale = lerp(0.68, 1.12, s1Local);
    ["#s1Ring1", "#s1Ring2", "#s1Ring3"].forEach((sel, idx) => {
      const rEl = $(sel);
      if (rEl) rEl.style.transform = `scale(${(rScale + idx * 0.04).toFixed(3)})`;
    });

    // ---------- SCENE 2: INTERACTIVE NICHE STUDIO ----------
    const s2In = smoothstep(m.s2Start, m.s2Peak - m.vh * 0.1, y);
    const s2Out = smoothstep(m.s2End - m.vh * 0.22, m.s2End + m.vh * 0.08, y);
    const s2Op = s2In * (1 - s2Out);
    setScene($("#scene2"), s2Op > 0.01, s2Op, `translate3d(0, ${((1 - s2In) * 44).toFixed(1)}px, 0) scale(${(lerp(0.92, 1, s2In) * lerp(1, 0.93, s2Out)).toFixed(4)})`);
    const s2Card = $("#s2Card");
    if (s2Card) {
      s2Card.style.transform = `perspective(1200px) rotateY(${(lerp(-18, 4, s2In) + ptr.x * 6).toFixed(2)}deg) rotateX(${(lerp(10, 0, s2In) - ptr.y * 4).toFixed(2)}deg) translate3d(${((1 - s2In) * -32).toFixed(1)}px, 0, 0)`;
    }
    const s2Panel = $("#s2Panel");
    if (s2Panel) s2Panel.style.transform = `translate3d(${((1 - s2In) * 38).toFixed(1)}px, 0, 0)`;

    // ---------- SCENE 3: 3D OUTER-WING ORBIT ----------
    const s3In = smoothstep(m.s3Start, m.s3Peak - m.vh * 0.1, y);
    const s3Out = smoothstep(m.s4RiseStart + m.vh * 0.1, m.s4Start + 20, y);
    const s3Op = s3In * (1 - s3Out);
    setScene($("#scene3"), s3Op > 0.01, s3Op, `scale(${lerp(1, 0.94, s3Out).toFixed(4)})`);
    const s3c = $("#s3Center");
    if (s3c) s3c.style.transform = `translate3d(0, ${((1 - s3In) * 26).toFixed(1)}px, 0) scale(${lerp(0.86, 1, s3In).toFixed(4)})`;
    const s3Drift = clamp((y - m.s3Start) / Math.max(1, m.s4Start - m.s3Start), 0, 1);
    $$(".s3-card").forEach((card, i) => {
      const d = ORBIT_DEFS[i];
      if (!d) return;
      const tx = d.dx * lerp(-14, 14, s3Drift) + ptr.x * (d.dx * -14);
      const ty = d.dy * lerp(58, -14, s3Drift) + ptr.y * (d.dy * -12);
      const sc = lerp(0.76, 1.0, s3In);
      const ry = d.dx * lerp(-22, 6, s3Drift) + ptr.x * 8;
      const rx = d.dy * lerp(12, -5, s3Drift);
      card.style.opacity = (s3In * (1 - s3Out * 0.65)).toFixed(3);
      card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) perspective(1100px) rotate(${d.rot}deg) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    });

    // ---------- SCENE 4: RISING FULL-SCREEN GALLERY SHEET + 1:1 PIXEL SCROLL ----------
    const s4In = smoothstep(m.s4RiseStart, m.s4Start, y);
    const s4Out = smoothstep(m.s5RiseStart, m.s5Start, y);
    const s4Vis = y >= m.s4RiseStart - 20 && s4Out < 0.999;
    const s4Y = (1 - s4In) * m.vh;
    setScene($("#scene4"), s4Vis, s4Vis ? 1 : 0, `translate3d(0, ${s4Y.toFixed(1)}px, 0) scale(${lerp(1, 0.96, s4Out).toFixed(4)})`, s4In > 0.72 && s4Out < 0.35);
    const gInner = $("#galleryInner");
    if (gInner) {
      const gOff = clamp(y - m.s4Start, 0, m.s4Scroll);
      gInner.style.transform = `translate3d(0, ${(-gOff).toFixed(1)}px, 0)`;
    }

    // ---------- SCENE 5: RISING PROCESS + CTA + FOOTER SHEET + 1:1 PIXEL SCROLL ----------
    const s5In = smoothstep(m.s5RiseStart, m.s5Start, y);
    const s5Vis = y >= m.s5RiseStart - 20;
    const s5Y = (1 - s5In) * m.vh;
    setScene($("#scene5"), s5Vis, s5Vis ? 1 : 0, `translate3d(0, ${s5Y.toFixed(1)}px, 0)`, s5In > 0.65);
    const pInner = $("#processInner");
    if (pInner) {
      const pOff = clamp(y - m.s5Start, 0, m.s5Scroll);
      pInner.style.transform = `translate3d(0, ${(-pOff).toFixed(1)}px, 0)`;
    }
  }

  function requestTick() {
    if (!ticking) { ticking = true; requestAnimationFrame(applyTimeline); }
  }

  /* ===================== MODAL & PREVIEW LOGIC ===================== */
  function setViewport(vp) {
    state.viewport = vp;
    $$(".vp-btn").forEach((b) => {
      const a = b.dataset.vp === vp;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-pressed", String(a));
    });
    $("#iframeShell")?.setAttribute("data-viewport", vp);
    $("#previewStage")?.classList.toggle("is-framed", vp !== "desktop");
  }

  function renderExternalLiveCase(demo) {
    const c = $("#liveCaseShell");
    $("#iframeShell").hidden = true;
    c.hidden = false;
    $("#viewportSwitcher").style.visibility = "hidden";
    const imgs = demo.galleryImages || [{ src: demo.thumbnail, caption: demo.title }];
    c.innerHTML = `
      <div class="live-case-grid">
        <div class="live-case-gallery">
          <div class="live-case-main-img"><img id="liveMainImg" src="${esc(imgs[0].src)}" alt="${esc(imgs[0].caption)}"></div>
          <p class="live-case-caption" id="liveMainCaption">${esc(imgs[0].caption)}</p>
          <div class="live-case-thumbs">${imgs.map((m, i) => `<button type="button" class="live-thumb-btn${i === 0 ? " is-active" : ""}" data-live-thumb="${i}"><img src="${esc(m.src)}" alt="${esc(m.caption)}"></button>`).join("")}</div>
        </div>
        <div class="live-case-info">
          <h3 style="font-size:1.7rem;font-weight:800;letter-spacing:-0.03em">${esc(demo.title)}</h3>
          <p style="font-size:0.9rem;color:var(--ink-soft)">${esc(demo.summary)}</p>
          <ul class="live-spec-list">${(demo.techStack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <a class="btn-pill-dark" href="${esc(demo.demoUrl)}" target="_blank" rel="noopener noreferrer">Open ${esc(demo.displayUrl)} ↗</a>
        </div>
      </div>`;
    $$("[data-live-thumb]", c).forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.liveThumb);
        const im = $("#liveMainImg");
        im.style.opacity = "0.3";
        setTimeout(() => { im.src = imgs[idx].src; $("#liveMainCaption").textContent = imgs[idx].caption; im.style.opacity = "1"; }, 120);
        $$("[data-live-thumb]", c).forEach((x, j) => x.classList.toggle("is-active", j === idx));
      })
    );
  }

  function openPreview(demoId, push = true) {
    const demo = DEMOS.find((d) => d.id === demoId);
    if (!demo) return;
    if (!state.activeDemoId) state.lastFocusEl = document.activeElement;
    state.activeDemoId = demoId;
    $("#previewTitle").textContent = demo.title;
    $("#previewSubtitle").textContent = `${demo.audience} · ${demo.styleBadge}`;
    $("#previewOpenTab").href = demo.demoUrl;

    if (demo.isExternalLive) {
      $("#previewIframe").src = "about:blank";
      renderExternalLiveCase(demo);
    } else {
      $("#liveCaseShell").hidden = true;
      $("#iframeShell").hidden = false;
      $("#viewportSwitcher").style.visibility = "visible";
      const loader = $("#iframeLoader");
      loader.hidden = false;
      clearTimeout(openPreview._t);
      openPreview._t = setTimeout(() => { loader.hidden = true; }, 900);
      const iframe = $("#previewIframe");
      iframe.onload = () => { clearTimeout(openPreview._t); loader.hidden = true; };
      iframe.src = demo.demoUrl;
      setViewport(state.viewport);
    }

    const bd = $("#previewBackdrop");
    bd.classList.remove("is-closing");
    bd.classList.add("is-open");
    bd.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    bd.addEventListener("transitionend", () => {
      if (state.activeDemoId === demoId && bd.classList.contains("is-open")) $("#previewCloseBtn")?.focus();
    }, { once: true });
    setTimeout(() => { if (state.activeDemoId === demoId) $("#previewCloseBtn")?.focus(); }, 460);
    if (push) try { window.history.pushState({ demoPreview: demoId }, "", window.location.href); } catch (_) {}
    syncUrlQuery();
  }

  function closePreview(fromPop = false) {
    const bd = $("#previewBackdrop");
    if (!bd.classList.contains("is-open")) return;
    bd.classList.add("is-closing");
    bd.classList.remove("is-open");
    bd.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    state.activeDemoId = null;
    setTimeout(() => { bd.classList.remove("is-closing"); if (!state.activeDemoId) $("#previewIframe").src = "about:blank"; }, 240);
    state.lastFocusEl?.focus?.();
    state.lastFocusEl = null;
    if (!fromPop && window.history.state?.demoPreview) {
      try { window.history.back(); return; } catch (_) {}
    }
    syncUrlQuery();
  }

  function stepPreview(delta) {
    const list = getFilteredDemos().length ? getFilteredDemos() : DEMOS;
    const i = list.findIndex((d) => d.id === state.activeDemoId);
    openPreview(list[(i + delta + list.length) % list.length].id, false);
  }

  function syncUrlQuery() {
    try {
      const url = new URL(window.location.href);
      state.category !== "all" ? url.searchParams.set("category", state.category) : url.searchParams.delete("category");
      state.activeDemoId ? url.searchParams.set("demo", state.activeDemoId) : url.searchParams.delete("demo");
      window.history.replaceState(window.history.state, "", url.toString());
    } catch (_) {}
  }

  async function copyShareLink(catOverride) {
    let link = window.location.href;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("demo");
      const target = catOverride || state.category;
      target && target !== "all" ? url.searchParams.set("category", target) : url.searchParams.delete("category");
      link = url.toString();
    } catch (_) {}
    try { await navigator.clipboard.writeText(link); showToast("Link copied"); } catch (_) {}
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-scene]");
      if (jump) { e.preventDefault(); jumpToScene(jump.dataset.jumpScene); return; }

      const catJump = e.target.closest("[data-cat-jump]");
      if (catJump) {
        state.category = catJump.dataset.catJump;
        renderCategoryPills(); renderDemos(); syncUrlQuery();
        jumpToScene(4);
        return;
      }

      const cat = e.target.closest("[data-cat]");
      if (cat) {
        state.category = cat.dataset.cat;
        renderCategoryPills(); renderDemos(); syncUrlQuery();
        return;
      }

      const tone = e.target.closest("[data-tone]");
      if (tone) {
        state.tone = tone.dataset.tone;
        renderToneChips(); renderDemos();
        return;
      }

      const s1Btn = e.target.closest("[data-s1-demo]");
      if (s1Btn) { applyS1Demo(s1Btn.dataset.s1Demo, true); return; }

      const s2Tab = e.target.closest("[data-s2-cat]");
      if (s2Tab) { applyS2Demo(s2Tab.dataset.s2Cat, s2Tab.dataset.s2Demo, true); return; }

      const pv = e.target.closest("[data-preview-id]");
      if (pv) { openPreview(pv.dataset.previewId); return; }

      const wa = e.target.closest("[data-wa-demo]");
      if (wa) triggerEnquiry(DEMOS.find((d) => d.id === wa.dataset.waDemo));
    });

    $("#s1OpenBtn")?.addEventListener("click", () => openPreview(state.s1DemoId));
    $("#s2OpenBtn")?.addEventListener("click", () => openPreview(state.s2DemoId));
    $("#s2FilterBtn")?.addEventListener("click", () => {
      state.category = state.s2Cat;
      renderCategoryPills(); renderDemos(); syncUrlQuery();
      jumpToScene(4);
    });
    $("#themeToggleBtn")?.addEventListener("click", toggleTheme);

    $("#searchInput")?.addEventListener("input", (e) => {
      state.query = e.target.value;
      $("#searchClear").classList.toggle("is-visible", state.query.trim().length > 0);
      renderDemos();
    });
    $("#searchClear")?.addEventListener("click", () => {
      $("#searchInput").value = ""; state.query = "";
      $("#searchClear").classList.remove("is-visible");
      renderDemos();
    });

    ["#shareHubBtn", "#heroShareBtn", "#bentoShareBtn", "#footerShareBtn"].forEach((s) => $(s)?.addEventListener("click", () => copyShareLink("all")));
    $("#shareFilteredBtn")?.addEventListener("click", () => copyShareLink());
    ["#headerWaBtn", "#bentoWaBtn", "#footerWaBtn"].forEach((s) => $(s)?.addEventListener("click", () => triggerEnquiry(null)));

    $("#previewCloseBtn")?.addEventListener("click", () => closePreview());
    $("#previewBackdrop")?.addEventListener("click", (e) => { if (e.target === $("#previewBackdrop")) closePreview(); });
    $("#previewPrevBtn")?.addEventListener("click", () => stepPreview(-1));
    $("#previewNextBtn")?.addEventListener("click", () => stepPreview(1));
    $("#previewWaBtn")?.addEventListener("click", () => triggerEnquiry(DEMOS.find((d) => d.id === state.activeDemoId) || null));
    $$(".vp-btn").forEach((b) => b.addEventListener("click", () => setViewport(b.dataset.vp)));

    $("#enquiryCloseBtn")?.addEventListener("click", closeEnquiry);
    $("#enquiryBackdrop")?.addEventListener("click", (e) => { if (e.target === $("#enquiryBackdrop")) closeEnquiry(); });
    $("#enquiryCopyBtn")?.addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#enquiryMessage").value); showToast("Message copied"); } catch (_) {} });
    $("#enquiryWaLaunchBtn")?.addEventListener("click", () => {
      const digits = cleanDigits(CFG.whatsappNumber);
      const url = digits.length >= 8
        ? `https://wa.me/${digits}?text=${encodeURIComponent($("#enquiryMessage").value)}`
        : `https://wa.me/?text=${encodeURIComponent($("#enquiryMessage").value)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (isFinePointer()) {
      window.addEventListener("pointermove", (e) => {
        ptr.x = clamp(e.clientX / Math.max(1, window.innerWidth) - 0.5, -0.5, 0.5);
        ptr.y = clamp(e.clientY / Math.max(1, window.innerHeight) - 0.5, -0.5, 0.5);
        requestTick();
      }, { passive: true });
    }

    document.addEventListener("keydown", (e) => {
      const enqOpen = $("#enquiryBackdrop").classList.contains("is-open");
      const prevOpen = $("#previewBackdrop").classList.contains("is-open");
      if (e.key === "/" && !enqOpen && !prevOpen && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) {
        e.preventDefault(); jumpToScene(4); setTimeout(() => $("#searchInput")?.focus(), 420); return;
      }
      if (e.key === "Escape") enqOpen ? closeEnquiry() : closePreview();
      if (state.activeDemoId && !enqOpen) {
        if (e.key === "ArrowLeft") stepPreview(-1);
        if (e.key === "ArrowRight") stepPreview(1);
      }
    });
    window.addEventListener("popstate", () => { if ($("#previewBackdrop").classList.contains("is-open")) closePreview(true); });
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", () => {
      if (isDesktopStage()) {
        disableMobileAnim();
        measureTimeline();
      } else {
        setupMobileReveals();
      }
      requestTick();
    }, { passive: true });
    if (window.matchMedia) {
      const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMotionChange = () => {
        clearStageInlineStyles();
        if (isDesktopStage()) { disableMobileAnim(); measureTimeline(); }
        else { setupMobileReveals(); }
        requestTick();
      };
      if (mqReduce.addEventListener) mqReduce.addEventListener("change", onMotionChange);
      else if (mqReduce.addListener) mqReduce.addListener(onMotionChange);
    }
    $("#arcDeck")?.addEventListener("scroll", () => {
      if (!deckTicking) {
        deckTicking = true;
        requestAnimationFrame(() => {
          deckTicking = false;
          updateMobileDeckTilt();
        });
      }
    }, { passive: true });

    measureTimeline();
    applyTimeline();
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        if (isDesktopStage()) { measureTimeline(); requestTick(); }
      });
      if ($("#galleryInner")) ro.observe($("#galleryInner"));
      if ($("#processInner")) ro.observe($("#processInner"));
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { measureTimeline(); requestTick(); });
    }
  }

  function init() {
    hydrateBranding();
    renderArcDeck();
    applyS1Demo(state.s1DemoId);
    renderS2Tabs();
    renderS3OrbitCards();
    renderCategoryPills();
    renderToneChips();
    renderDemos();
    bindEvents();
    try {
      const p = new URLSearchParams(window.location.search);
      const cat = p.get("category");
      const demo = p.get("demo");
      if (cat && CATEGORIES.some((c) => c.id === cat)) {
        state.category = cat;
        renderCategoryPills(); renderDemos();
        setTimeout(() => jumpToScene(4), 120);
      }
      if (demo && DEMOS.some((d) => d.id === demo)) requestAnimationFrame(() => openPreview(demo, false));
    } catch (_) {}
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
