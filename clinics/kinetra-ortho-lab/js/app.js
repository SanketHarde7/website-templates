/* ==========================================================================
   KINETRA — MAIN INTERACTION ENGINE
   Scroll choreography, magnetic CTAs, drawers, dynamic 7-day booking & pass
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.KINETRA_DATA;
  const STORAGE_KEY = "kinetra_demo_bookings_v1";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    selectedDate: "",
    selectedSlot: "",
    activeTechId: DATA.techChapters[0].id
  };

  /* ---------- Utilities ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2800);
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
    updatePassBadge();
  }

  function updatePassBadge() {
    const count = loadBookings().length;
    const badge = $("#passCount");
    if (!badge) return;
    badge.dataset.count = String(count);
    badge.textContent = count > 0 ? String(count) : "";
  }

  /* ---------- Scroll Progress, Header, Hero Parallax & Seam Contour Drawing ---------- */
  function initScrollChoreography() {
    const rail = $("#scrollRail");
    const header = $("#siteHeader");
    const heroBg = $("#heroBgMedia");
    const seamPaths = $$(".seam-draw");
    const navLinks = $$(".nav-links a[href^='#']");
    const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const vh = window.innerHeight || 1;
        const max = Math.max(1, document.documentElement.scrollHeight - vh);
        if (rail) rail.style.transform = `scaleX(${Math.min(1, y / max)})`;
        if (header) header.classList.toggle("is-scrolled", y > 28);

        if (!reducedMotion && heroBg && y < vh * 1.4) {
          const shift = Math.min(90, y * 0.22);
          const scale = 1.04 + Math.min(0.06, y / (vh * 16));
          heroBg.style.transform = `translate3d(0, ${shift}px, 0) scale(${scale})`;
        }

        if (!reducedMotion && seamPaths.length) {
          seamPaths.forEach((p) => {
            const box = p.closest(".seam, .divider-arc");
            if (!box) return;
            const r = box.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, (vh * 0.98 - r.top) / (vh * 0.62)));
            p.style.setProperty("--draw", String(Math.round(progress * 100)));
          });
        }

        let currentId = "";
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= vh * 0.36 && rect.bottom >= 140) {
            currentId = sec.id;
          }
        }
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
        });
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // IntersectionObserver reveal animations
    const reveals = $$(".k-reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Animated Proof Counters ---------- */
  function initCounters() {
    const nodes = $$("[data-count-to]");
    if (!nodes.length) return;

    const run = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const suffix = el.dataset.suffix || "";
      const decimals = Number(el.dataset.decimals || 0);
      if (reducedMotion) {
        el.innerHTML = `${target.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}<span>${suffix}</span>`;
        return;
      }
      const start = performance.now();
      const duration = 1250;
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        const formatted = decimals
          ? val.toFixed(decimals)
          : Math.round(val).toLocaleString("en-IN");
        el.innerHTML = `${formatted}<span>${suffix}</span>`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(run);
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    nodes.forEach((n) => io.observe(n));
  }

  /* ---------- Magnetic Buttons (Desktop Only) ---------- */
  function initPointerPolish() {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    const menu = $("#mobileMenu");
    const openBtn = $("#menuOpenBtn");
    const closeBtn = $("#menuCloseBtn");
    if (!menu || !openBtn || !closeBtn) return;

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("is-locked", open);
    };

    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));
  }

  /* ---------- Dark Technology Chapter Showcase ---------- */
  function initTechShowcase() {
    const tabsEl = $("#techTabs");
    const imgEl = $("#techImg");
    const mediaWrap = $("#techMediaWrap");
    const badgeEl = $("#techBadge");
    const metricLabelEl = $("#techMetricLabel");
    const metricValEl = $("#techMetricValue");
    const descEl = $("#techDesc");
    const specsEl = $("#techSpecs");

    if (!tabsEl || !imgEl) return;

    function renderChapter(chapter) {
      mediaWrap.classList.add("is-switching");
      window.setTimeout(() => {
        imgEl.src = chapter.image;
        imgEl.alt = chapter.alt;
        imgEl.style.objectPosition = chapter.id === "decompression" ? "center 65%" : "center center";
        badgeEl.textContent = chapter.badge;
        metricLabelEl.textContent = chapter.metricLabel;
        metricValEl.textContent = chapter.metricValue;
        descEl.textContent = chapter.description;
        specsEl.innerHTML = chapter.specs
          .map((s) => `<div class="tech-spec"><small>${s.k}</small><strong>${s.v}</strong></div>`)
          .join("");
        mediaWrap.classList.remove("is-switching");
      }, 170);
    }

    tabsEl.innerHTML = DATA.techChapters
      .map(
        (c, i) => `
        <button type="button" class="tech-tab ${i === 0 ? "is-active" : ""}" data-tech="${c.id}">
          <span class="tech-tab-idx">${c.index}</span>
          <span>
            <strong class="tech-tab-title">${c.title}</strong>
            <span class="tech-tab-sub">${c.subtitle}</span>
          </span>
          <span class="tech-tab-arrow" aria-hidden="true">→</span>
        </button>`
      )
      .join("");

    $$(".tech-tab", tabsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.tech;
        if (id === state.activeTechId) return;
        state.activeTechId = id;
        $$(".tech-tab", tabsEl).forEach((b) => b.classList.toggle("is-active", b.dataset.tech === id));
        const chapter = DATA.techChapters.find((c) => c.id === id);
        if (chapter) renderChapter(chapter);
      });
    });

    renderChapter(DATA.techChapters[0]);
  }

  /* ---------- Care Pathways Bento + Detail Drawer ---------- */
  function renderPathways() {
    const grid = $("#pathwaysGrid");
    if (!grid) return;

    grid.innerHTML = DATA.pathways
      .map(
        (p, idx) => `
        <button type="button" class="pathway-card k-reveal" style="--delay:${idx * 65}ms" data-pathway="${p.id}">
          <div>
            <span class="pathway-tag">${p.tag}</span>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
          </div>
          <div class="pathway-foot">
            <span>${p.fee} · ${p.duration}</span>
            <span class="pathway-plus" aria-hidden="true">+</span>
          </div>
        </button>`
      )
      .join("");

    $$(".pathway-card", grid).forEach((btn) => {
      btn.addEventListener("click", () => openPathwayDrawer(btn.dataset.pathway));
    });
  }

  /* ---------- Specialists ---------- */
  function renderDoctors() {
    const grid = $("#doctorsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.doctors
      .map(
        (d, idx) => `
        <article class="doc-card k-reveal" style="--delay:${idx * 85}ms">
          <div class="doc-photo-wrap">
            <img src="${d.photo}" alt="${d.name}, ${d.role}" loading="lazy">
            <span class="doc-exp-badge">${d.experience} experience</span>
          </div>
          <div class="doc-body">
            <div>
              <h3>${d.name}</h3>
              <div class="doc-role">${d.role}</div>
              <div class="doc-cred">${d.credentials}</div>
            </div>
            <p class="doc-bio">${d.bio}</p>
            <div class="doc-tags">
              ${d.focus.map((f) => `<span>${f}</span>`).join("")}
            </div>
            <div class="doc-foot">
              <div class="doc-fee">
                <small>45 min consult</small>
                <strong>${d.fee}</strong>
              </div>
              <button type="button" class="btn btn--primary btn--sm" data-book-doc="${d.id}">
                <span>Book with ${d.shortName}</span>
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    $$("[data-book-doc]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openBookingDrawer({ doctorId: btn.dataset.bookDoc }));
    });
  }

  /* ---------- Patient Stories & FAQs ---------- */
  function renderStoriesAndFaqs() {
    const storiesGrid = $("#storiesGrid");
    if (storiesGrid) {
      storiesGrid.innerHTML = DATA.stories
        .map(
          (s, idx) => `
          <article class="story-card k-reveal" style="--delay:${idx * 75}ms">
            <span class="story-outcome">✓ ${s.outcome}</span>
            <p class="story-quote">“${s.quote}”</p>
            <div class="story-author">
              <div>
                <strong>${s.name}</strong>
                <span>${s.meta}</span>
              </div>
              <div class="story-cond">${s.condition}</div>
            </div>
          </article>`
        )
        .join("");
    }

    const faqList = $("#faqList");
    if (faqList) {
      faqList.innerHTML = DATA.faqs
        .map(
          (f, i) => `
          <div class="faq-item ${i === 0 ? "is-open" : ""}">
            <button type="button" class="faq-q" aria-expanded="${i === 0}">
              <span>${f.q}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-a-wrap">
              <div class="faq-a-inner"><p>${f.a}</p></div>
            </div>
          </div>`
        )
        .join("");

      $$(".faq-q", faqList).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".faq-item");
          const isOpen = item.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", String(isOpen));
        });
      });
    }

    const insRow = $("#insurersRow");
    if (insRow) {
      insRow.innerHTML =
        `<span class="insurers-label">Insurance Documentation Ready</span>` +
        DATA.insurers.map((name) => `<span class="insurer-chip">${name}</span>`).join("");
    }
  }

  /* ---------- Drawer Controller ---------- */
  const backdrop = $("#drawerBackdrop");
  const bookingDrawer = $("#bookingDrawer");
  const pathwayDrawer = $("#pathwayDrawer");
  const passDrawer = $("#passDrawer");

  function closeAllDrawers() {
    [bookingDrawer, pathwayDrawer, passDrawer].forEach((d) => {
      if (d) {
        d.classList.remove("is-open");
        d.setAttribute("aria-hidden", "true");
      }
    });
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  function openDrawer(drawer) {
    closeAllDrawers();
    const menu = $("#mobileMenu");
    if (menu && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
    }
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("is-locked");
  }

  function openPathwayDrawer(pathwayId) {
    const p = DATA.pathways.find((item) => item.id === pathwayId);
    if (!p) return;
    const doc = DATA.doctors.find((d) => d.id === p.doctorId) || DATA.doctors[0];
    $("#pathwayDrawerTitle").textContent = p.title;
    $("#pathwayDrawerBody").innerHTML = `
      <span class="pathway-tag" style="align-self:flex-start;">${p.tag}</span>
      <p style="font-size:15.5px; color:var(--ink-soft); line-height:1.6;">${p.summary}</p>
      <div class="triage-metrics">
        <div class="t-metric"><small>Consultation</small><strong>${p.fee}</strong></div>
        <div class="t-metric"><small>Typical Course</small><strong>${p.sessions}</strong></div>
      </div>
      <div>
        <div class="triage-group-label">Included in Protocol</div>
        <ul class="pathway-drawer-list">
          ${p.includes
            .map(
              (item) => `
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>
                <span>${item}</span>
              </li>`
            )
            .join("")}
        </ul>
      </div>
      <div class="triage-doctor">
        <div class="t-doc-info">
          <img class="t-doc-avatar" src="${doc.photo}" alt="${doc.name}">
          <div>
            <div class="t-doc-name">${doc.name}</div>
            <div class="t-doc-role">Program Lead · ${doc.fee}</div>
          </div>
        </div>
      </div>
      <button type="button" class="btn btn--cobalt btn--block" id="pathwayBookNow">
        <span>Schedule ${p.title}</span>
      </button>
    `;
    $("#pathwayBookNow").addEventListener("click", () => {
      openBookingDrawer({ concern: p.title, doctorId: p.doctorId });
    });
    openDrawer(pathwayDrawer);
  }

  /* ---------- Booking Form & Dynamic 7-Day Date Strip ---------- */
  function buildDateStrip() {
    const strip = $("#dateStrip");
    if (!strip) return;
    const days = [];
    const now = new Date();
    for (let i = 0; i < 8 && days.length < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      if (d.getDay() === 0) continue; // Skip Sunday (closed)
      const iso = d.toISOString().slice(0, 10);
      const dayLabel = i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" });
      const dateNum = d.getDate();
      days.push({ iso, dayLabel, dateNum, full: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) });
    }
    if (!state.selectedDate && days.length) state.selectedDate = days[0].iso;

    strip.innerHTML = days
      .map(
        (d) => `
        <button type="button" class="date-chip ${d.iso === state.selectedDate ? "is-active" : ""}" data-date="${d.iso}" data-full="${d.full}">
          <small>${d.dayLabel}</small>
          <strong>${d.dateNum}</strong>
        </button>`
      )
      .join("");

    $$(".date-chip", strip).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDate = btn.dataset.date;
        $$(".date-chip", strip).forEach((b) => b.classList.toggle("is-active", b.dataset.date === state.selectedDate));
      });
    });
  }

  function buildTimeSlots() {
    const morning = $("#morningSlots");
    const evening = $("#eveningSlots");
    if (!morning || !evening) return;

    const render = (list) =>
      list
        .map(
          (s) => `
          <button type="button" class="slot-chip ${s.time === state.selectedSlot ? "is-active" : ""}" data-slot="${s.time}" ${s.available ? "" : "disabled"}>
            ${s.time}
          </button>`
        )
        .join("");

    morning.innerHTML = render(DATA.timeSlots.morning);
    evening.innerHTML = render(DATA.timeSlots.evening);

    $$(".slot-chip").forEach((btn) => {
      if (btn.disabled) return;
      btn.addEventListener("click", () => {
        state.selectedSlot = btn.dataset.slot;
        $$(".slot-chip").forEach((b) => b.classList.toggle("is-active", b.dataset.slot === state.selectedSlot));
        $("#slotError").textContent = "";
      });
    });
  }

  function populateDoctorSelect() {
    const sel = $("#bookDoctor");
    if (!sel) return;
    sel.innerHTML = DATA.doctors
      .map((d) => `<option value="${d.id}">${d.name} (${d.fee})</option>`)
      .join("");
  }

  function openBookingDrawer(opts = {}) {
    buildDateStrip();
    buildTimeSlots();
    if (opts.doctorId) $("#bookDoctor").value = opts.doctorId;
    if (opts.concern) $("#bookConcern").value = opts.concern;
    $("#bookingFormWrap").hidden = false;
    $("#bookingSuccessWrap").hidden = true;
    openDrawer(bookingDrawer);
  }

  function initBookingSubmit() {
    const form = $("#bookingForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#patientName").value.trim();
      const phone = $("#patientPhone").value.replace(/\D/g, "");
      const concern = $("#bookConcern").value.trim() || "General Ortho Assessment";
      const doctorId = $("#bookDoctor").value;
      const note = $("#patientNote").value.trim();

      let ok = true;
      $("#nameError").textContent = "";
      $("#phoneError").textContent = "";
      $("#slotError").textContent = "";

      if (name.length < 2) {
        $("#nameError").textContent = "Please enter your full name.";
        ok = false;
      }
      if (phone.length < 10) {
        $("#phoneError").textContent = "Enter a valid 10-digit mobile number.";
        ok = false;
      }
      if (!state.selectedSlot) {
        $("#slotError").textContent = "Select an available time slot.";
        ok = false;
      }
      if (!ok) return;

      const doc = DATA.doctors.find((d) => d.id === doctorId) || DATA.doctors[0];
      const activeDateBtn = $(`.date-chip[data-date="${state.selectedDate}"]`);
      const dateLabel = activeDateBtn ? activeDateBtn.dataset.full : state.selectedDate;
      const refCode = `KNT-${Math.floor(1000 + Math.random() * 9000)}`;

      const record = {
        refCode,
        name,
        phone: phone.slice(-10),
        concern,
        doctorName: doc.name,
        fee: doc.fee,
        dateLabel,
        slot: state.selectedSlot,
        note,
        createdAt: new Date().toISOString()
      };

      const updated = [record, ...loadBookings()].slice(0, 5);
      saveBookings(updated);

      const waText = encodeURIComponent(
        `Hello Kinetra (Demo), booking ref ${refCode} for ${name} — ${concern} with ${doc.name} on ${dateLabel} at ${state.selectedSlot}.`
      );

      $("#bookingFormWrap").hidden = true;
      const success = $("#bookingSuccessWrap");
      success.hidden = false;
      success.innerHTML = `
        <div class="pass-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="eyebrow eyebrow--dark">Demo Check-In Pass</span>
            <span class="urgency-pill" style="background:rgba(14,159,110,0.22); color:#6ee7b7;">Confirmed</span>
          </div>
          <div class="pass-ref">${refCode}</div>
          <div class="pass-grid">
            <div><small>Patient</small><span>${esc(name)}</span></div>
            <div><small>Specialist</small><span>${esc(doc.name)}</span></div>
            <div><small>Schedule</small><span>${esc(dateLabel)} · ${esc(state.selectedSlot)}</span></div>
            <div><small>Consult Fee</small><span>${esc(doc.fee)} (at clinic)</span></div>
          </div>
          <div style="padding-top:10px; border-top:1px solid var(--dark-line); font-size:12.5px; color:var(--dark-muted);">
            Concern: <strong style="color:#fff;">${esc(concern)}</strong>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; margin-top:16px;">
          <button type="button" class="btn btn--primary btn--block" id="copyRefBtn">Copy Booking ID (${refCode})</button>
          <a class="btn btn--ghost btn--block" target="_blank" rel="noopener noreferrer" href="https://wa.me/${DATA.clinic.whatsappDemo}?text=${waText}">Share Summary on WhatsApp (Demo)</a>
        </div>
        <p class="disclaimer-note" style="margin-top:12px;">
          Saved locally in your browser for this demo preview. No real payment or SMS was sent.
        </p>
      `;

      $("#copyRefBtn").addEventListener("click", () => copyText(refCode, `Copied ${refCode}`));
      form.reset();
      state.selectedSlot = "";
      showToast(`Demo appointment reserved · ${refCode}`);
    });
  }

  function openPassDrawer() {
    const body = $("#passDrawerBody");
    const list = loadBookings();
    if (!list.length) {
      body.innerHTML = `
        <div class="pass-empty">
          <p style="font-size:15px; color:var(--ink); font-weight:500;">No demo appointments yet</p>
          <p style="font-size:13.5px; margin-top:6px;">Book an assessment to generate your digital check-in pass stored right in this browser.</p>
          <button type="button" class="btn btn--cobalt btn--sm" id="passBookNowBtn" style="margin-top:18px;">Book First Assessment</button>
        </div>
      `;
      $("#passBookNowBtn").addEventListener("click", () => openBookingDrawer());
    } else {
      body.innerHTML =
        list
          .map(
            (b) => `
          <div class="pass-card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="eyebrow eyebrow--dark">${esc(b.concern)}</span>
              <button type="button" data-remove-ref="${esc(b.refCode)}" style="color:#fca5a5; font-family:var(--font-mono); font-size:11px;">Cancel</button>
            </div>
            <div class="pass-ref">${esc(b.refCode)}</div>
            <div class="pass-grid">
              <div><small>Patient</small><span>${esc(b.name)}</span></div>
              <div><small>Specialist</small><span>${esc(b.doctorName)}</span></div>
              <div><small>Schedule</small><span>${esc(b.dateLabel)} · ${esc(b.slot)}</span></div>
              <div><small>Fee</small><span>${esc(b.fee)}</span></div>
            </div>
          </div>`
          )
          .join("") +
        `<p class="disclaimer-note">Bookings above are stored locally in browser storage for demo purposes.</p>`;

      $$("[data-remove-ref]", body).forEach((btn) => {
        btn.addEventListener("click", () => {
          const ref = btn.dataset.removeRef;
          saveBookings(loadBookings().filter((b) => b.refCode !== ref));
          showToast(`Removed demo pass ${ref}`);
          openPassDrawer();
        });
      });
    }
    openDrawer(passDrawer);
  }

  function copyText(text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(toastMsg),
        () => showToast(toastMsg)
      );
    } else {
      showToast(toastMsg);
    }
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    populateDoctorSelect();
    initTechShowcase();
    renderPathways();
    renderDoctors();
    renderStoriesAndFaqs();
    window.KINETRA_MODULES.initPainMap((zoneLabel, docId) => {
      openBookingDrawer({ concern: `${zoneLabel} Assessment`, doctorId: docId });
    });
    window.KINETRA_MODULES.initRecoverySimulator();
    initBookingSubmit();
    initMobileMenu();
    initScrollChoreography();
    initCounters();
    initPointerPolish();
    updatePassBadge();

    $$("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingDrawer());
    });
    $$("[data-open-pass]").forEach((btn) => {
      btn.addEventListener("click", openPassDrawer);
    });
    $$("[data-close-drawer]").forEach((btn) => {
      btn.addEventListener("click", closeAllDrawers);
    });
    if (backdrop) backdrop.addEventListener("click", closeAllDrawers);

    const copyAddressBtn = $("#copyAddressBtn");
    if (copyAddressBtn) {
      copyAddressBtn.addEventListener("click", () => {
        copyText(DATA.clinic.address, "Clinic address copied");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDrawers();
        const menu = $("#mobileMenu");
        if (menu && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          document.body.classList.remove("is-locked");
        }
      }
    });
  });
})();
