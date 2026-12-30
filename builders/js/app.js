/**
 * ============================================================================
 * AAROHAN URBAN SPACES — INTERACTIVE APPLICATION ENGINE
 * Zero external runtime dependencies; safe over both file:// and HTTP/HTTPS.
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.BUILDER_DATA;
  if (!DATA) return;

  const state = {
    heroIndex: 0,
    activeProcess: 0,
    activeFilter: "all",
    activeProject: DATA.projects[0],
    drawerTab: "exterior",
    cfgProjectIdx: 0,
    cfgTypologyIdx: 0,
    cfgFloor: 18
  };

  /* ---------- Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $("#toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 3800);
  }

  /* ---------- Brand & Footer Hydration ---------- */
  function hydrateBrand() {
    const b = DATA.brand;
    $("#headerBrandName").textContent = b.name;
    $("#headerBrandSub").textContent = b.subName;
    $("#footerAddressText").textContent = b.address;
    $("#footerPhoneLink").textContent = b.phoneDisplay;
    $("#footerPhoneLink").href = b.phoneHref;
    $("#footerEmailLink").textContent = b.email;
    $("#footerEmailLink").href = `mailto:${b.email}`;
    $("#footerReraNote").textContent = b.reraNote;
    $("#footerYear").textContent = b.copyrightYear;

    const footerLinks = $("#footerProjectLinks");
    footerLinks.innerHTML = DATA.projects
      .map(
        (p) =>
          `<li><button type="button" data-open-project="${p.id}">${p.name} &middot; ${p.categoryLabel}</button></li>`
      )
      .join("");
  }

  /* ---------- Scroll Header & Right-Edge Progress Rail ---------- */
  function initScrollMechanics() {
    const header = $("#siteHeader");
    const railFill = $("#scrollRailFill");

    const updateScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      header.classList.toggle("is-scrolled", y > 44);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      if (railFill) railFill.style.height = `${pct.toFixed(2)}%`;
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    // IntersectionObserver reveal with generous threshold
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-in"));
    }
  }

  /* ---------- Hero Metrics & Flagship Spotlight Switcher ---------- */
  function renderHeroMetrics() {
    const wrap = $("#metricsContainer");
    const cells = DATA.metrics
      .map(
        (m) => `
      <div class="metric-cell">
        <div class="metric-value">${m.value}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
      )
      .join("");

    wrap.innerHTML = `${cells}
      <a href="#about" class="scroll-cue" aria-label="Scroll to legacy section">
        <span class="mouse-pill" aria-hidden="true"></span>
        <span>SCROLL DOWN</span>
      </a>`;
  }

  function renderHeroSpotlight(idx) {
    state.heroIndex = idx % DATA.projects.length;
    const p = DATA.projects[state.heroIndex];
    $("#heroSpotCategory").textContent = p.categoryLabel.toUpperCase();
    $("#heroSpotImg").src = p.heroImage;
    $("#heroSpotImg").alt = p.name;
    $("#heroSpotName").textContent = p.name;
    $("#heroSpotMeta").textContent = `${p.location} · ${p.configurations}`;
    $("#heroSpotPrice").textContent = `From ${p.priceFrom} · RERA ${p.reraId}`;

    const dots = $("#heroSpotDots");
    dots.innerHTML = DATA.projects
      .map(
        (proj, i) =>
          `<button type="button" class="spotlight-dot ${i === state.heroIndex ? "is-active" : ""}" data-spot-idx="${i}" aria-label="Preview ${proj.name}"></button>`
      )
      .join("");
  }

  function initHeroSpotlight() {
    renderHeroSpotlight(0);
    let paused = false;
    const box = $(".hero-spotlight");

    box.addEventListener("mouseenter", () => (paused = true));
    box.addEventListener("mouseleave", () => (paused = false));
    box.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-spot-idx]");
      if (dot) {
        renderHeroSpotlight(Number(dot.dataset.spotIdx));
      }
    });

    $("#heroSpotOpenBtn").addEventListener("click", () => {
      openProjectDrawer(DATA.projects[state.heroIndex].id);
    });

    setInterval(() => {
      if (!paused) renderHeroSpotlight(state.heroIndex + 1);
    }, 5500);
  }

  /* ---------- Interactive Craft Process Showcase ---------- */
  const PROCESS_ICONS = [
    `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
      <path d="M3 20L20 3M20 3H12M20 3V11"/>
      <path d="M5 12V19H12"/>
      <rect x="13" y="13" width="6" height="6"/>
    </svg>`,
    `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
      <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/>
      <line x1="12" y1="22" x2="12" y2="12"/>
      <line x1="21" y1="7" x2="12" y2="12"/>
      <line x1="3" y1="7" x2="12" y2="12"/>
    </svg>`,
    `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
      <path d="M4 21V9l8-6 8 6v12"/>
      <path d="M9 21V13h6v8"/>
      <path d="M2 21h20"/>
    </svg>`
  ];

  function renderProcess(idx) {
    state.activeProcess = idx;
    const list = $("#processStepsList");
    list.innerHTML = DATA.processSteps
      .map(
        (step, i) => `
      <button type="button" class="process-step-btn ${i === idx ? "is-active" : ""}" role="tab" aria-selected="${i === idx}" data-step-idx="${i}">
        <span class="step-index">${step.num}</span>
        <div>
          <div class="step-name">${step.title}</div>
          <div class="step-sub">${step.short}</div>
        </div>
        <svg class="step-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M5 12h14M13 5l7 7-7 7"/>
        </svg>
      </button>`
      )
      .join("");

    const active = DATA.processSteps[idx];
    $("#processDetailCard").innerHTML = `
      <div class="process-card-top">
        <div class="process-icon-box">${PROCESS_ICONS[idx]}</div>
        <div class="process-card-num">${active.num}</div>
      </div>
      <p class="process-card-quote">&ldquo;${active.quote}&rdquo;</p>
      <p class="body-copy">${active.description}</p>
      <div class="process-specs">
        ${active.specs.map((s) => `<span class="spec-chip">${s}</span>`).join("")}
      </div>
    `;
  }

  function initProcess() {
    renderProcess(0);
    $("#processStepsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-step-idx]");
      if (btn) renderProcess(Number(btn.dataset.stepIdx));
    });
  }

  /* ---------- Signature Portfolio Grid & Filtering ---------- */
  function renderProjectsGrid(filter = "all") {
    state.activeFilter = filter;
    const items =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === filter);

    const grid = $("#projectsGrid");
    grid.innerHTML = items
      .map(
        (p) => `
      <article class="project-card" tabindex="0" data-open-project="${p.id}" aria-label="Inspect ${p.name}">
        <div class="project-card-media">
          <img src="${p.heroImage}" alt="${p.name} — ${p.typology} in ${p.location}" loading="lazy">
          <div class="project-card-scrim">
            <div class="project-status-row">
              <span class="status-badge ${p.category === "ready" ? "status-badge--live" : ""}">
                <i></i>${p.categoryLabel}
              </span>
              <span class="status-badge">${p.priceFrom}</span>
            </div>
            <div class="project-card-overlay-info">
              <div class="project-loc">${p.location}</div>
              <h3 class="project-name">${p.name}</h3>
              <div class="project-config">${p.configurations}</div>
              <div class="project-hover-cta">
                <span class="btn btn--primary btn--sm">View Case Study &rarr;</span>
              </div>
            </div>
          </div>
        </div>
        <div class="project-card-foot">
          <span>RERA: <strong>${p.reraId}</strong></span>
          <span>${p.possession}</span>
        </div>
      </article>`
      )
      .join("");
  }

  function initPortfolioFilters() {
    renderProjectsGrid("all");

    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderProjectsGrid(btn.dataset.filter);
      });
    });

    // Header mega-dropdown filter jump
    $$("[data-filter-jump]").forEach((link) => {
      link.addEventListener("click", () => {
        const target = link.dataset.filterJump;
        $$("[data-filter]").forEach((b) =>
          b.classList.toggle("is-active", b.dataset.filter === target)
        );
        renderProjectsGrid(target);
      });
    });
  }

  /* ---------- Redevelopment Phases, Awards, Reviews, Journal, FAQ ---------- */
  function renderStaticCollections() {
    $("#redevPhasesGrid").innerHTML = DATA.redevelopmentPhases
      .map(
        (ph) => `
      <div class="phase-box">
        <div class="phase-box-num">${ph.num}</div>
        <h4>${ph.title}</h4>
        <p>${ph.desc}</p>
      </div>`
      )
      .join("");

    const laurelSvg = (year) => `
      <div class="award-wreath">
        <svg width="110" height="84" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
          <path d="M36 74C20 64 14 44 22 24M32 66C19 56 16 40 24 27M28 56C20 46 21 34 29 25" />
          <path d="M84 74C100 64 106 44 98 24M88 66C101 56 104 40 96 27M92 56C100 46 99 34 91 25" />
          <circle cx="60" cy="45" r="24" stroke-dasharray="2 3" opacity="0.5"/>
        </svg>
        <span class="award-year" style="position:absolute;">${year}</span>
      </div>`;

    $("#awardsGrid").innerHTML = DATA.awards
      .map(
        (a, i) => `
      <div class="award-card ${i === 0 ? "is-featured" : ""} reveal">
        ${laurelSvg(a.year)}
        <h3>${a.title}</h3>
        <p class="award-body">${a.body}</p>
        <div class="award-org">${a.org}</div>
      </div>`
      )
      .join("");

    const starRow = Array(5)
      .fill(
        `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
      )
      .join("");

    $("#reviewsStack").innerHTML = DATA.reviews
      .map(
        (r) => `
      <div class="review-card">
        <div class="review-head">
          <div class="review-author">${r.author}</div>
          <div class="review-stars" aria-label="5 out of 5 stars">${starRow}</div>
        </div>
        <p class="review-quote">&ldquo;${r.quote}&rdquo;</p>
        <div class="review-meta">${r.project}</div>
      </div>`
      )
      .join("");

    $("#journalGrid").innerHTML = DATA.journal
      .map(
        (post) => `
      <article class="journal-card reveal" tabindex="0" data-open-journal="${post.id}">
        <div class="journal-thumb">
          <img src="${post.image}" alt="${post.title}" loading="lazy">
        </div>
        <div class="journal-body">
          <div>
            <div class="journal-tag">${post.tag}</div>
            <h3 class="journal-title">${post.title}</h3>
            <p class="journal-excerpt">${post.excerpt}</p>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.14em; color: var(--terracotta); text-transform: uppercase;">
            Read Architectural Note &rarr;
          </span>
        </div>
      </article>`
      )
      .join("");

    $("#faqList").innerHTML = DATA.faqs
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true"></span>
        </button>
        <div class="faq-panel">
          <div class="faq-panel-inner">
            <p>${item.a}</p>
          </div>
        </div>
      </div>`
      )
      .join("");

    $("#faqList").addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.parentElement;
      const wasOpen = item.classList.contains("is-open");
      $$(".faq-item", $("#faqList")).forEach((el) => {
        el.classList.remove("is-open");
        $(".faq-trigger", el).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ---------- Interactive Residence & Investment Configurator ---------- */
  function updateConfiguratorOutput() {
    const p = DATA.projects[state.cfgProjectIdx];
    const spec = p.floorSpecs[state.cfgTypologyIdx] || p.floorSpecs[0];
    const floorDiff = Math.max(0, state.cfgFloor - 4);
    const typologyMultiplier = [1, 1.38, 1.84][state.cfgTypologyIdx] || 1;
    const floorRiseCr = floorDiff * 0.018; // realistic incremental floor rise
    const estimatedCr = p.basePriceCr * typologyMultiplier + floorRiseCr;

    // 80% LTV over 20 years at 8.5% annual interest
    const principalLakhs = estimatedCr * 100 * 0.8;
    const r = 0.085 / 12;
    const n = 240;
    const emiLakhs = (principalLakhs * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    $("#cfgFloorReadout").textContent = `Level ${String(state.cfgFloor).padStart(2, "0")}`;
    $("#cfgPriceOutput").textContent = `₹ ${estimatedCr.toFixed(2)} Cr*`;
    $("#cfgEmiOutput").textContent = `Est. Home Loan EMI ~ ₹ ${emiLakhs.toFixed(2)} L / mo (80% LTV · 20 Yrs @ 8.5%)`;
    $("#cfgSummaryProject").textContent = `${p.name} (${spec.label})`;
    $("#cfgSummaryArea").textContent = `${spec.area} + ${spec.deck}`;
    $("#cfgSummaryPossession").textContent = p.possession;
    $("#cfgSummaryRera").textContent = p.reraId;
  }

  function renderConfiguratorOptions() {
    const pWrap = $("#cfgProjectOpts");
    pWrap.innerHTML = DATA.projects
      .map(
        (p, i) => `
      <button type="button" class="config-pill ${i === state.cfgProjectIdx ? "is-active" : ""}" data-cfg-proj="${i}">
        ${p.name}
      </button>`
      )
      .join("");

    const currentProj = DATA.projects[state.cfgProjectIdx];
    const tWrap = $("#cfgTypologyOpts");
    tWrap.innerHTML = currentProj.floorSpecs
      .map(
        (sp, i) => `
      <button type="button" class="config-pill ${i === state.cfgTypologyIdx ? "is-active" : ""}" data-cfg-typ="${i}">
        ${sp.label}
      </button>`
      )
      .join("");

    updateConfiguratorOutput();
  }

  function initConfigurator() {
    renderConfiguratorOptions();

    $("#cfgProjectOpts").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cfg-proj]");
      if (!btn) return;
      state.cfgProjectIdx = Number(btn.dataset.cfgProj);
      state.cfgTypologyIdx = 0;
      renderConfiguratorOptions();
    });

    $("#cfgTypologyOpts").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cfg-typ]");
      if (!btn) return;
      state.cfgTypologyIdx = Number(btn.dataset.cfgTyp);
      renderConfiguratorOptions();
    });

    $("#cfgFloorSlider").addEventListener("input", (e) => {
      state.cfgFloor = Number(e.target.value);
      updateConfiguratorOutput();
    });

    $("#cfgReserveBtn").addEventListener("click", () => {
      const p = DATA.projects[state.cfgProjectIdx];
      const sp = p.floorSpecs[state.cfgTypologyIdx];
      openInquiryModal(`${p.name} — ${sp.label} (Level ${state.cfgFloor})`);
    });

    $("#cfgInspectProjectBtn").addEventListener("click", () => {
      openProjectDrawer(DATA.projects[state.cfgProjectIdx].id);
    });
  }

  /* ---------- Interactive Architectural Case Study Drawer ---------- */
  function buildFloorPlanSVG(p) {
    return `
      <div style="padding: 28px; background: #FAF6F0; display: grid; gap: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-family:var(--font-mono); font-size:0.64rem; letter-spacing:0.16em; color:var(--terracotta);">ARCHITECTURAL TYPICAL PLATE · ${p.name.toUpperCase()}</span>
            <h4 style="font-family:var(--font-serif); font-size:1.5rem; margin-top:2px;">Vastu-Aligned Cross-Ventilated Schematic</h4>
          </div>
          <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--ink-muted);">SCALE NTS · NORTH &#8593;</span>
        </div>
        <svg viewBox="0 0 760 360" style="width:100%; height:auto; background:#FFFFFF; border:1px solid rgba(23,22,20,0.12);" aria-label="Architectural unit layout schematic">
          <!-- Structural Grid -->
          <defs>
            <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(194,94,24,0.08)" stroke-width="0.7"/>
            </pattern>
          </defs>
          <rect width="760" height="360" fill="url(#bpGrid)"/>

          <!-- Outer Structural Envelope -->
          <rect x="48" y="38" width="664" height="284" fill="none" stroke="#171614" stroke-width="3"/>
          <!-- Cantilevered Sky Deck -->
          <rect x="48" y="38" width="664" height="58" fill="rgba(194,94,24,0.08)" stroke="#C25E18" stroke-width="1.5" stroke-dasharray="6 4"/>
          <text x="380" y="72" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" fill="#C25E18" letter-spacing="2">WRAP-AROUND SKY DECK · 7'-6" WIDE</text>

          <!-- Private Foyer -->
          <rect x="48" y="250" width="136" height="72" fill="rgba(23,22,20,0.04)" stroke="#171614" stroke-width="1.5"/>
          <text x="116" y="290" text-anchor="middle" font-family="Space Mono, monospace" font-size="10" fill="#171614">PRIVATE FOYER</text>

          <!-- Living & Dining Pavilion -->
          <rect x="184" y="96" width="276" height="226" fill="none" stroke="#171614" stroke-width="1.5"/>
          <text x="322" y="198" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="22" font-weight="600" fill="#171614">Living &amp; Dining Pavilion</text>
          <text x="322" y="220" text-anchor="middle" font-family="Space Mono, monospace" font-size="10" fill="#847B71">24'-6" x 16'-0" CLEAR</text>

          <!-- Master Suite -->
          <rect x="460" y="96" width="252" height="140" fill="none" stroke="#171614" stroke-width="1.5"/>
          <text x="586" y="162" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="19" font-weight="600" fill="#171614">Principal Suite</text>
          <text x="586" y="182" text-anchor="middle" font-family="Space Mono, monospace" font-size="10" fill="#847B71">16'-0" x 13'-6"</text>

          <!-- Culinary Studio -->
          <rect x="48" y="96" width="136" height="154" fill="none" stroke="#171614" stroke-width="1.5"/>
          <text x="116" y="168" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="17" font-weight="600" fill="#171614">Culinary Zone</text>
          <text x="116" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="9.5" fill="#847B71">12'-0" x 10'-6"</text>

          <!-- Guest / Study Wing -->
          <rect x="460" y="236" width="252" height="86" fill="none" stroke="#171614" stroke-width="1.5"/>
          <text x="586" y="276" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="17" font-weight="600" fill="#171614">Suite II &amp; Study</text>
          <text x="586" y="294" text-anchor="middle" font-family="Space Mono, monospace" font-size="9.5" fill="#847B71">14'-0" x 12'-0"</text>

          <!-- Compass -->
          <circle cx="712" cy="312" r="18" fill="#FAF6F0" stroke="#C25E18" stroke-width="1"/>
          <path d="M712 298L716 312L712 309L708 312Z" fill="#C25E18"/>
          <text x="712" y="325" text-anchor="middle" font-family="Space Mono, monospace" font-size="8" fill="#171614">N</text>
        </svg>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap:10px;">
          ${p.floorSpecs
            .map(
              (s) => `
            <div style="background:#FFFFFF; border:1px solid rgba(23,22,20,0.12); padding:14px;">
              <div style="font-weight:600; font-size:0.9rem;">${s.label}</div>
              <div style="font-size:0.82rem; color:var(--terracotta); margin-top:2px;">${s.area}</div>
              <div style="font-size:0.75rem; color:var(--ink-muted); margin-top:2px;">${s.deck}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function renderDrawerGalleryStage() {
    const p = state.activeProject;
    const stage = $("#drawerGalleryStage");
    if (state.drawerTab === "floorplan") {
      stage.innerHTML = buildFloorPlanSVG(p);
    } else {
      const imgSrc = p.gallery[state.drawerTab] || p.heroImage;
      stage.innerHTML = `<img src="${imgSrc}" alt="${p.name} ${state.drawerTab} view" style="width:100%; height:360px; object-fit:cover;">`;
    }
  }

  function openProjectDrawer(projectId) {
    const p = DATA.projects.find((x) => x.id === projectId) || DATA.projects[0];
    state.activeProject = p;
    state.drawerTab = "exterior";

    $("#drawerHeroImg").src = p.heroImage;
    $("#drawerHeroImg").alt = p.name;
    $("#drawerProjectLoc").textContent = `${p.location} · ${p.categoryLabel}`;
    $("#drawerProjectTitle").textContent = p.name;
    $("#drawerProjectSub").textContent = `${p.subtitle} — ${p.typology}`;

    $("#drawerSpecsStrip").innerHTML = `
      <div class="drawer-spec"><span>Configurations</span><strong>${p.configurations}</strong></div>
      <div class="drawer-spec"><span>RERA Carpet</span><strong>${p.carpetArea}</strong></div>
      <div class="drawer-spec"><span>Structure</span><strong>${p.floors}</strong></div>
      <div class="drawer-spec"><span>Indicative Guide</span><strong>${p.priceFrom}</strong></div>
    `;

    $("#drawerQuote").textContent = `“${p.quote}”`;
    $("#drawerDesc").textContent = p.description;

    $("#drawerAmenities").innerHTML = p.amenities
      .map((a) => `<div class="amenity-chip"><span></span>${a}</div>`)
      .join("");

    $("#drawerConnectivity").innerHTML = p.connectivity
      .map(
        (c) => `
      <div class="connectivity-row">
        <span>${c.place}</span>
        <strong>${c.time}</strong>
      </div>`
      )
      .join("");

    $("#drawerReraFooter").textContent = `MahaRERA No: ${p.reraId} · Possession: ${p.possession}`;

    $$("[data-drawer-tab]").forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.drawerTab === "exterior")
    );
    renderDrawerGalleryStage();

    const backdrop = $("#projectDrawerBackdrop");
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $$(".modal-backdrop").forEach((m) => {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
  }

  function openInquiryModal(subject = "Private Site Visit") {
    closeAllModals();
    $("#modalInquirySubject").value = subject;
    const modal = $("#inquiryModalBackdrop");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openJournalModal(postId) {
    const post = DATA.journal.find((j) => j.id === postId);
    if (!post) return;
    $("#journalModalTag").textContent = post.tag;
    $("#journalModalTitle").textContent = post.title;
    $("#journalModalImg").src = post.image;
    $("#journalModalImg").alt = post.title;
    $("#journalModalBody").textContent = post.body;
    const modal = $("#journalModalBackdrop");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function initInteractions() {
    // Global click delegation for project cards, journal cards, inquiry triggers, toast hints
    document.addEventListener("click", (e) => {
      const projTrigger = e.target.closest("[data-open-project]");
      if (projTrigger) {
        openProjectDrawer(projTrigger.dataset.openProject);
        return;
      }

      const journalTrigger = e.target.closest("[data-open-journal]");
      if (journalTrigger) {
        openJournalModal(journalTrigger.dataset.openJournal);
        return;
      }

      const inquiryTrigger = e.target.closest("[data-open-inquiry]");
      if (inquiryTrigger) {
        openInquiryModal(inquiryTrigger.dataset.openInquiry);
        return;
      }

      const toastTrigger = e.target.closest("[data-toast]");
      if (toastTrigger) {
        e.preventDefault();
        showToast(toastTrigger.dataset.toast);
      }
    });

    // Keyboard support for clickable cards
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        closeMobileDrawer();
      }
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-open-project], [data-open-journal]");
        if (card) {
          e.preventDefault();
          card.click();
        }
      }
    });

    // Drawer gallery tabs
    $$("[data-drawer-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.drawerTab = tab.dataset.drawerTab;
        $$("[data-drawer-tab]").forEach((t) =>
          t.classList.toggle("is-active", t.dataset.drawerTab === state.drawerTab)
        );
        renderDrawerGalleryStage();
      });
    });

    $("#closeDrawerBtn").addEventListener("click", closeAllModals);
    $("#closeInquiryBtn").addEventListener("click", closeAllModals);
    $("#closeJournalBtn").addEventListener("click", closeAllModals);

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    $("#drawerVisitBtn").addEventListener("click", () => {
      openInquiryModal(`Private Tour — ${state.activeProject.name}`);
    });

    $("#drawerBrochureBtn").addEventListener("click", () => {
      openInquiryModal(`Official Brochure Request — ${state.activeProject.name}`);
    });

    $("#journalConsultBtn").addEventListener("click", () => {
      openInquiryModal("Advisory Consultation via Journal");
    });

    // Mobile drawer
    const mobileBtn = $("#mobileMenuBtn");
    const mobileDrawer = $("#mobileDrawer");
    const closeMobileDrawer = () => {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileBtn.setAttribute("aria-expanded", "false");
    };

    mobileBtn.addEventListener("click", () => {
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      mobileBtn.setAttribute("aria-expanded", "true");
    });
    $("#mobileCloseBtn").addEventListener("click", closeMobileDrawer);
    $$("[data-mobile-link]").forEach((a) => a.addEventListener("click", closeMobileDrawer));

    // Form handlers
    const bindForm = (formId, onDone) => {
      const form = $(formId);
      if (!form) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("[name='name']").value.trim();
        const phone = form.querySelector("[name='phone']").value.trim();
        if (!name || phone.length < 7) {
          showToast("Please enter your name and a valid contact number.");
          return;
        }
        form.reset();
        if (onDone) onDone();
        showToast(`Thank you, ${name}. Our Advisory Studio will reach out shortly.`);
      });
    };

    bindForm("#footerInquiryForm");
    bindForm("#modalInquiryForm", closeAllModals);
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateBrand();
    renderHeroMetrics();
    initHeroSpotlight();
    initProcess();
    initPortfolioFilters();
    renderStaticCollections();
    initConfigurator();
    initInteractions();
    initScrollMechanics();
  });
})();
