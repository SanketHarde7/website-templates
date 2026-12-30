(function () {
  "use strict";
  const D = window.DENTAL_DATA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  let activeFilter = "all";
  let pTx = "aligners";
  let pScope = "base";
  let pMonths = 12;
  let selectedSlot = "11:00 AM";

  function esc(v) {
    return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderMetrics() {
    $("#metricsGrid").innerHTML = D.metrics
      .map((m) => `<div class="metric-item"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`)
      .join("");
  }

  function renderDoctors() {
    $("#doctorsGrid").innerHTML = D.doctors
      .map((d) => `
        <article class="doc-card reveal">
          <div class="doc-head">
            <div class="doc-avatar" aria-hidden="true">${esc(d.initials)}</div>
            <div>
              <h3 style="font-family:var(--serif);font-size:1.55rem;font-weight:400;line-height:1.1">${esc(d.name)}</h3>
              <span style="font-size:0.82rem;font-weight:600;color:var(--teal)">${esc(d.role)}</span>
            </div>
          </div>
          <p style="font-size:0.9rem;color:var(--ink-soft)">${esc(d.bio)}</p>
          <div class="doc-creds">${d.creds.map((c) => `<span class="cred-tag">${esc(c)}</span>`).join("")}</div>
        </article>
      `)
      .join("");
  }

  function renderTreatments() {
    const grid = $("#txGrid");
    const list = activeFilter === "all" ? D.treatments : D.treatments.filter((t) => t.category === activeFilter);
    grid.style.opacity = "0.35";
    setTimeout(() => {
      grid.innerHTML = list
        .map((t) => `
          <article class="tx-card">
            <div>
              <span class="pill-eyebrow">${esc(t.categoryLabel)}</span>
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.summary)}</p>
            </div>
            <div class="tx-foot">
              <span>${esc(t.duration)} · ${esc(t.comfort)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-open-tx="${esc(t.id)}">Details →</button>
            </div>
          </article>
        `)
        .join("");
      grid.style.opacity = "1";
    }, 120);
  }

  function openTxDrawer(id) {
    const t = D.treatments.find((x) => x.id === id);
    if (!t) return;
    $("#drawerCat").textContent = t.categoryLabel;
    $("#drawerTitle").textContent = t.title;
    $("#drawerMeta").textContent = `${t.duration} · ${t.comfort}`;
    $("#drawerSummary").textContent = t.summary;
    $("#drawerIdeal").textContent = t.idealFor;
    $("#drawerSteps").innerHTML = t.steps.map((s, i) => `<li><strong>Step 0${i + 1}:</strong> ${esc(s)}</li>`).join("");
    $("#drawerBookBtn").dataset.prefillTx = t.title;
    $("#txDrawerBackdrop").classList.add("open");
    $("#txDrawerBackdrop").setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
  }

  function closeTxDrawer() {
    $("#txDrawerBackdrop").classList.remove("open");
    $("#txDrawerBackdrop").setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
  }

  function updatePlanner() {
    const item = D.planner[pTx];
    if (!item) return;
    const total = pScope === "base" ? item.base : item.full;
    const emi = Math.round(total / pMonths);
    $("#estTotal").textContent = `₹${total.toLocaleString("en-IN")}`;
    $("#estEmi").textContent = `₹${emi.toLocaleString("en-IN")} / mo`;
    $("#estVisits").textContent = item.visits;
    $("#estDuration").textContent = item.duration;
    $("#estTxName").textContent = `${item.name} (${pScope === "base" ? "Focused Scope" : "Comprehensive Smile"})`;
  }

  function renderTechTabs(activeIdx = 0) {
    $("#techTabs").innerHTML = D.tech
      .map((t, i) => `
        <button type="button" class="tech-tab${i === activeIdx ? " active" : ""}" data-tech="${i}">
          <small>${esc(t.code)}</small>
          <strong>${esc(t.title)}</strong>
        </button>
      `)
      .join("");
    const current = D.tech[activeIdx];
    $("#techDetail").innerHTML = `
      <span class="pill-eyebrow">${esc(current.code)}</span>
      <h3 style="font-family:var(--serif);font-size:1.9rem;font-weight:400;margin:10px 0 8px">${esc(current.title)}</h3>
      <p style="font-size:0.94rem;color:var(--ink-soft);margin-bottom:16px">${esc(current.summary)}</p>
      <ul class="drawer-list">${current.bullets.map((b) => `<li>✓ ${esc(b)}</li>`).join("")}</ul>
    `;
  }

  function renderReviews() {
    $("#reviewsGrid").innerHTML = D.reviews
      .map((r) => `
        <article class="review-card">
          <div>
            <div style="color:#E09F3E;letter-spacing:2px;font-size:0.9rem">★★★★★</div>
            <p style="font-size:0.92rem;color:var(--ink-soft);margin-top:10px">"${esc(r.text)}"</p>
          </div>
          <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--line);font-size:0.82rem">
            <strong>${esc(r.name)}</strong>
            <span style="color:var(--teal);font-weight:600">${esc(r.tx)}</span>
          </div>
        </article>
      `)
      .join("");
  }

  function renderFaqs() {
    $("#faqList").innerHTML = D.faqs
      .map((f, i) => `
        <div class="faq-item${i === 0 ? " open" : ""}">
          <button type="button" class="faq-q"><span>${esc(f.q)}</span><span class="faq-ico">+</span></button>
          <div class="faq-a">${esc(f.a)}</div>
        </div>
      `)
      .join("");
  }

  function setMobDrawer(open) {
    $("#mobDrawer").classList.toggle("open", open);
    $("#mobDrawer").setAttribute("aria-hidden", String(!open));
    $("#mobMenuBtn").setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("lock", open);
  }

  function init() {
    renderMetrics();
    renderDoctors();
    renderTreatments();
    updatePlanner();
    renderTechTabs(0);
    renderReviews();
    renderFaqs();

    const dateInput = $("#apptDate");
    if (dateInput) {
      dateInput.value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    }

    document.addEventListener("click", (e) => {
      const ftab = e.target.closest(".f-tab");
      if (ftab) {
        activeFilter = ftab.dataset.filter;
        $$(".f-tab").forEach((b) => b.classList.toggle("active", b === ftab));
        renderTreatments();
        return;
      }

      const jump = e.target.closest("[data-jump-filter]");
      if (jump) {
        activeFilter = jump.dataset.jumpFilter;
        $$(".f-tab").forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter));
        renderTreatments();
        return;
      }

      const openTx = e.target.closest("[data-open-tx]");
      if (openTx) { openTxDrawer(openTx.dataset.openTx); return; }

      const pTxBtn = e.target.closest("[data-ptx]");
      if (pTxBtn) {
        pTx = pTxBtn.dataset.ptx;
        $$("[data-ptx]").forEach((b) => b.classList.toggle("active", b === pTxBtn));
        updatePlanner();
        return;
      }

      const pScopeBtn = e.target.closest("[data-pscope]");
      if (pScopeBtn) {
        pScope = pScopeBtn.dataset.pscope;
        $$("[data-pscope]").forEach((b) => b.classList.toggle("active", b === pScopeBtn));
        updatePlanner();
        return;
      }

      const pMonthBtn = e.target.closest("[data-pmonths]");
      if (pMonthBtn) {
        pMonths = Number(pMonthBtn.dataset.pmonths);
        $$("[data-pmonths]").forEach((b) => b.classList.toggle("active", b === pMonthBtn));
        updatePlanner();
        return;
      }

      const techBtn = e.target.closest("[data-tech]");
      if (techBtn) { renderTechTabs(Number(techBtn.dataset.tech)); return; }

      const faqQ = e.target.closest(".faq-q");
      if (faqQ) { faqQ.closest(".faq-item").classList.toggle("open"); return; }

      const slotBtn = e.target.closest(".slot-btn");
      if (slotBtn) {
        selectedSlot = slotBtn.dataset.slot;
        $$(".slot-btn").forEach((b) => b.classList.toggle("active", b === slotBtn));
      }
    });

    $("#drawerCloseBtn").addEventListener("click", closeTxDrawer);
    $("#txDrawerBackdrop").addEventListener("click", (e) => { if (e.target === $("#txDrawerBackdrop")) closeTxDrawer(); });
    $("#drawerBookBtn").addEventListener("click", () => {
      const tx = $("#drawerBookBtn").dataset.prefillTx;
      if (tx && $("#apptTx")) $("#apptTx").value = tx;
      closeTxDrawer();
      $("#book").scrollIntoView({ behavior: "smooth" });
    });

    $("#mobMenuBtn").addEventListener("click", () => setMobDrawer(true));
    $("#mobCloseBtn").addEventListener("click", () => setMobDrawer(false));
    $$("[data-mob-link]").forEach((a) => a.addEventListener("click", () => setMobDrawer(false)));

    $("#apptForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#apptName").value.trim();
      const phone = $("#apptPhone").value.trim();
      const branch = $("#apptBranch").value;
      const urgency = $("#apptUrgency").value;
      const tx = $("#apptTx").value;
      const date = $("#apptDate").value;
      const status = $("#apptStatus");
      if (name.length < 2 || phone.replace(/\D/g, "").length < 8) {
        status.style.color = "#B03025";
        status.textContent = "Please enter your full name and a valid mobile number.";
        return;
      }
      status.style.color = "var(--teal)";
      status.textContent = `Appointment prepared for ${date} (${selectedSlot}). Opening WhatsApp…`;
      const msg = `Hi Aura Dental Studio! I would like to book an appointment.\nName: ${name}\nPhone: ${phone}\nUrgency: ${urgency}\nBranch: ${branch}\nTreatment: ${tx}\nPreferred Date: ${date} at ${selectedSlot}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });

    const header = $("#siteHeader");
    const line = $("#scrollLine");
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      header.classList.toggle("scrolled", y > 16);
      line.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }, { passive: true });

    const io = new IntersectionObserver((es) => {
      es.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    $$(".reveal").forEach((el) => io.observe(el));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeTxDrawer(); setMobDrawer(false); }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
