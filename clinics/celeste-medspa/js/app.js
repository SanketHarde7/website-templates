(function () {
  "use strict";
  const D = window.CELESTE_DATA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  let activeDisc = "skin";
  let selectedSlot = "06:30 PM";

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
            <div class="doc-monogram" aria-hidden="true">${esc(d.initials)}</div>
            <div>
              <h3 style="font-family:var(--serif);font-size:1.55rem;font-weight:500;line-height:1.1">${esc(d.name)}</h3>
              <span style="font-size:0.82rem;color:var(--bronze)">${esc(d.role)}</span>
            </div>
          </div>
          <p style="font-size:0.9rem;color:var(--muted)">${esc(d.bio)}</p>
          <div class="cred-row">${d.creds.map((c) => `<span class="cred-pill">${esc(c)}</span>`).join("")}</div>
        </article>
      `)
      .join("");
  }

  function renderMenu(disc) {
    activeDisc = disc;
    const grid = $("#menuGrid");
    const items = D.menus[disc] || [];
    grid.style.opacity = "0.32";
    setTimeout(() => {
      grid.innerHTML = items
        .map((m) => `
          <article class="menu-card">
            <div>
              <span class="label">${esc(m.tag)}</span>
              <h3>${esc(m.title)}</h3>
              <p>${esc(m.desc)}</p>
            </div>
            <div class="menu-foot">
              <span>${esc(m.meta)}</span>
              <button type="button" class="btn btn-line btn-sm" data-open-ritual="${esc(m.id)}">Suite Details →</button>
            </div>
          </article>
        `)
        .join("");
      grid.style.opacity = "1";
    }, 140);
  }

  function openRitualDrawer(id) {
    const all = [...D.menus.skin, ...D.menus.smile];
    const item = all.find((x) => x.id === id);
    if (!item) return;
    $("#drawerCat").textContent = item.tag;
    $("#drawerTitle").textContent = item.title;
    $("#drawerMeta").textContent = item.meta;
    $("#drawerSummary").textContent = item.desc;
    $("#drawerIdeal").textContent = item.idealFor;
    $("#drawerSteps").innerHTML = item.steps.map((s, i) => `<li><strong style="color:var(--bronze)">Phase 0${i + 1}:</strong> ${esc(s)}</li>`).join("");
    $("#drawerBookBtn").dataset.prefillRitual = item.title;
    $("#txDrawerBackdrop").classList.add("open");
    $("#txDrawerBackdrop").setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
  }

  function closeRitualDrawer() {
    $("#txDrawerBackdrop").classList.remove("open");
    $("#txDrawerBackdrop").setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
  }

  function renderPlan(key) {
    const rows = D.plans[key] || [];
    $$(".plan-pill").forEach((b) => b.classList.toggle("active", b.dataset.plan === key));
    $("#planSteps").innerHTML = rows
      .map((r) => `<div class="step-row"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`)
      .join("");
  }

  function renderReviews() {
    $("#reviewsGrid").innerHTML = D.reviews
      .map((r) => `
        <article class="review-card">
          <div>
            <div style="color:var(--bronze);letter-spacing:2px;font-size:0.9rem">★★★★★</div>
            <p style="font-size:0.92rem;color:var(--ivory);margin-top:10px">"${esc(r.text)}"</p>
          </div>
          <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--line);font-size:0.82rem">
            <strong>${esc(r.name)}</strong>
            <span style="color:var(--bronze)">${esc(r.tag)}</span>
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
    renderMenu("skin");
    renderPlan("bridal");
    renderReviews();
    renderFaqs();

    const dateInput = $("#apptDate");
    if (dateInput) dateInput.value = new Date(Date.now() + 86400000).toISOString().split("T")[0];

    document.addEventListener("click", (e) => {
      const sw = e.target.closest(".sw-btn");
      if (sw) {
        $$(".sw-btn").forEach((b) => b.classList.toggle("active", b === sw));
        renderMenu(sw.dataset.disc);
        return;
      }

      const jump = e.target.closest("[data-jump-disc]");
      if (jump) {
        const d = jump.dataset.jumpDisc;
        $$(".sw-btn").forEach((b) => b.classList.toggle("active", b.dataset.disc === d));
        renderMenu(d);
        return;
      }

      const openRitual = e.target.closest("[data-open-ritual]");
      if (openRitual) { openRitualDrawer(openRitual.dataset.openRitual); return; }

      const plan = e.target.closest(".plan-pill");
      if (plan) { renderPlan(plan.dataset.plan); return; }

      const faqQ = e.target.closest(".faq-q");
      if (faqQ) { faqQ.closest(".faq-item").classList.toggle("open"); return; }

      const slotBtn = e.target.closest(".slot-btn");
      if (slotBtn) {
        selectedSlot = slotBtn.dataset.slot;
        $$(".slot-btn").forEach((b) => b.classList.toggle("active", b === slotBtn));
      }
    });

    $("#drawerCloseBtn").addEventListener("click", closeRitualDrawer);
    $("#txDrawerBackdrop").addEventListener("click", (e) => { if (e.target === $("#txDrawerBackdrop")) closeRitualDrawer(); });
    $("#drawerBookBtn").addEventListener("click", () => {
      const ritual = $("#drawerBookBtn").dataset.prefillRitual;
      if (ritual && $("#apptRitual")) $("#apptRitual").value = ritual;
      closeRitualDrawer();
      $("#book").scrollIntoView({ behavior: "smooth" });
    });

    $("#mobMenuBtn").addEventListener("click", () => setMobDrawer(true));
    $("#mobCloseBtn").addEventListener("click", () => setMobDrawer(false));
    $$("[data-mob-link]").forEach((a) => a.addEventListener("click", () => setMobDrawer(false)));

    $("#apptForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#apptName").value.trim();
      const phone = $("#apptPhone").value.trim();
      const suite = $("#apptBranch").value;
      const ritual = $("#apptRitual").value;
      const date = $("#apptDate").value;
      const status = $("#apptStatus");
      if (name.length < 2 || phone.replace(/\D/g, "").length < 8) {
        status.style.color = "#E98A7A";
        status.textContent = "Please share your name and a valid mobile number.";
        return;
      }
      status.style.color = "var(--bronze)";
      status.textContent = `Private suite request prepared for ${date} (${selectedSlot}). Launching WhatsApp…`;
      const msg = `Hi Céleste Aesthetic Lounge! I'd like to reserve a private suite consultation.\nName: ${name}\nPhone: ${phone}\nSanctuary: ${suite}\nInterest: ${ritual}\nPreferred Date: ${date} at ${selectedSlot}`;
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
      if (e.key === "Escape") { closeRitualDrawer(); setMobDrawer(false); }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
