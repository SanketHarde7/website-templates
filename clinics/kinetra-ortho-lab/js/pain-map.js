/* ==========================================================================
   KINETRA — INTERACTIVE ANATOMICAL PAIN MAP & RECOVERY ARC ENGINE
   Pure DOM/SVG rendering with keyboard accessibility & smooth state changes
   ========================================================================== */

(function () {
  "use strict";

  const SILHOUETTES = {
    front: `
      <svg class="body-svg" viewBox="0 0 360 500" role="img" aria-label="Anterior human anatomy silhouette for selecting pain area">
        <line class="body-axis" x1="180" y1="24" x2="180" y2="482" />
        <ellipse class="body-silhouette" cx="180" cy="56" rx="26" ry="33" />
        <path class="body-silhouette" d="M167 86 L193 86 L196 106 L164 106 Z" />
        <path class="body-silhouette" d="
          M164 104
          C142 106 116 114 104 128
          C94 140 89 166 84 196
          L72 246
          C68 260 66 274 68 282
          C71 290 79 292 84 282
          L94 252
          L109 200
          C114 182 117 166 121 160
          L127 212
          C129 226 127 242 123 260
          L116 296
          C112 318 113 348 117 378
          L124 446
          C126 462 120 472 115 478
          C113 482 119 488 131 486
          C145 484 154 476 154 462
          L155 390
          L162 320
          C166 294 173 276 180 276
          C187 276 194 294 198 320
          L205 390
          L206 462
          C206 476 215 484 229 486
          C241 488 247 482 245 478
          C240 472 234 462 236 446
          L243 378
          C247 348 248 318 244 296
          L237 260
          C233 242 231 226 233 212
          L239 160
          C243 166 246 182 251 200
          L266 252
          L276 282
          C281 292 289 290 292 282
          C294 274 292 260 288 246
          L276 196
          C271 166 266 140 256 128
          C244 114 218 106 196 104 Z" />
        <g fill="none" stroke="rgba(27,75,255,0.22)" stroke-width="1.2">
          <path d="M138 142 Q180 156 222 142" />
          <path d="M134 226 Q180 242 226 226" />
          <circle cx="152" cy="352" r="13" stroke-dasharray="3 3" />
          <circle cx="208" cy="352" r="13" stroke-dasharray="3 3" />
        </g>
      </svg>
    `,
    back: `
      <svg class="body-svg" viewBox="0 0 360 500" role="img" aria-label="Posterior human anatomy silhouette for selecting pain area">
        <line class="body-axis" x1="180" y1="24" x2="180" y2="482" />
        <ellipse class="body-silhouette" cx="180" cy="56" rx="26" ry="33" />
        <path class="body-silhouette" d="M167 86 L193 86 L196 106 L164 106 Z" />
        <path class="body-silhouette" d="
          M164 104
          C140 107 115 114 103 128
          C93 140 88 166 83 196
          L71 246
          C67 260 66 274 68 282
          C71 290 79 292 84 282
          L94 252
          L109 200
          C114 182 117 166 121 160
          L126 212
          C128 228 125 244 121 262
          L115 296
          C111 320 113 350 118 378
          L125 446
          C127 462 121 472 116 478
          C114 482 120 488 132 486
          C145 484 154 476 154 462
          L155 390
          L162 320
          C166 296 173 278 180 278
          C187 278 194 296 198 320
          L205 390
          L206 462
          C206 476 215 484 228 486
          C240 488 246 482 244 478
          C239 472 233 462 235 446
          L242 378
          C247 350 249 320 245 296
          L239 262
          C235 244 232 228 234 212
          L239 160
          C243 166 246 182 251 200
          L266 252
          L276 282
          C281 292 289 290 292 282
          C294 274 293 260 289 246
          L277 196
          C272 166 267 140 257 128
          C245 114 220 107 196 104 Z" />
        <g fill="none" stroke="rgba(27,75,255,0.28)" stroke-width="1.3">
          <path d="M180 108 L180 248" stroke-width="2" />
          <circle cx="180" cy="134" r="2.2" fill="rgba(27,75,255,0.45)" />
          <circle cx="180" cy="162" r="2.2" fill="rgba(27,75,255,0.45)" />
          <circle cx="180" cy="190" r="2.2" fill="rgba(27,75,255,0.45)" />
          <circle cx="180" cy="218" r="2.2" fill="rgba(27,75,255,0.45)" />
          <path d="M135 138 Q158 172 140 198" />
          <path d="M225 138 Q202 172 220 198" />
          <path d="M126 258 Q180 280 234 258" stroke-dasharray="3 3" />
        </g>
      </svg>
    `
  };

  function getDoctorById(id) {
    return window.KINETRA_DATA.doctors.find((d) => d.id === id) || window.KINETRA_DATA.doctors[0];
  }

  function initPainMap(onBookZone) {
    const toggle = document.getElementById("viewToggle");
    const svgSlot = document.getElementById("anatomySvgSlot");
    const hotspotLayer = document.getElementById("hotspotLayer");
    const quickChips = document.getElementById("zoneQuickChips");
    const triageCard = document.getElementById("triageCard");
    const viewLabel = document.getElementById("anatomyViewLabel");

    if (!toggle || !svgSlot || !hotspotLayer || !triageCard) return;

    let currentView = "front";
    let activeZoneId = "knee";

    function renderView() {
      const zones = window.KINETRA_DATA.painZones[currentView];
      if (!zones.some((z) => z.id === activeZoneId)) {
        activeZoneId = currentView === "front" ? "knee" : "lumbar";
      }

      toggle.setAttribute("data-active", currentView);
      toggle.querySelectorAll(".seg-btn").forEach((btn) => {
        const isOn = btn.dataset.view === currentView;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-pressed", String(isOn));
      });

      viewLabel.textContent = currentView === "front" ? "ANTERIOR · FRONT" : "POSTERIOR · BACK";
      svgSlot.innerHTML = SILHOUETTES[currentView];

      hotspotLayer.innerHTML = zones
        .map(
          (z) => `
          <button
            type="button"
            class="hotspot ${z.id === activeZoneId ? "is-active" : ""}"
            style="--x:${z.x}%; --y:${z.y}%;"
            data-zone="${z.id}"
            aria-label="Inspect ${z.label}"
            aria-pressed="${z.id === activeZoneId}"
          >
            <span class="hotspot-tag">${z.label}</span>
          </button>`
        )
        .join("");

      quickChips.innerHTML = zones
        .map(
          (z) => `
          <button
            type="button"
            class="zone-chip ${z.id === activeZoneId ? "is-active" : ""}"
            data-zone="${z.id}"
          >${z.label}</button>`
        )
        .join("");

      bindZoneClicks();
      renderTriageCard(zones.find((z) => z.id === activeZoneId));
    }

    function bindZoneClicks() {
      const select = (id) => {
        if (id === activeZoneId) return;
        activeZoneId = id;
        const zones = window.KINETRA_DATA.painZones[currentView];
        const zone = zones.find((z) => z.id === id);
        hotspotLayer.querySelectorAll(".hotspot").forEach((h) => {
          const on = h.dataset.zone === id;
          h.classList.toggle("is-active", on);
          h.setAttribute("aria-pressed", String(on));
        });
        quickChips.querySelectorAll(".zone-chip").forEach((c) => {
          c.classList.toggle("is-active", c.dataset.zone === id);
        });
        triageCard.classList.add("is-switching");
        window.setTimeout(() => {
          renderTriageCard(zone);
          triageCard.classList.remove("is-switching");
        }, 160);
      };

      hotspotLayer.querySelectorAll(".hotspot").forEach((btn) => {
        btn.addEventListener("click", () => select(btn.dataset.zone));
      });
      quickChips.querySelectorAll(".zone-chip").forEach((btn) => {
        btn.addEventListener("click", () => select(btn.dataset.zone));
      });
    }

    function renderTriageCard(zone) {
      if (!zone) return;
      const doc = getDoctorById(zone.doctorId);
      const pillClass = zone.urgencyTone === "amber" ? "urgency-pill--amber" : "urgency-pill--cobalt";

      triageCard.innerHTML = `
        <div class="triage-head">
          <div>
            <span class="eyebrow"><span class="eyebrow-bar"></span>${currentView === "front" ? "Anterior" : "Posterior"} Region</span>
            <h3 class="triage-title">${zone.label}</h3>
          </div>
          <span class="urgency-pill ${pillClass}">${zone.urgency}</span>
        </div>

        <p class="triage-summary">${zone.summary}</p>

        <div>
          <div class="triage-group-label">Frequently Evaluated Conditions</div>
          <div class="condition-pills">
            ${zone.conditions.map((c) => `<span class="condition-pill">${c}</span>`).join("")}
          </div>
        </div>

        <div class="pathway-box">
          <div class="triage-group-label" style="color: var(--cobalt-deep); margin-bottom: 6px;">Non-Surgical-First Clinical Pathway</div>
          ${zone.pathway}
        </div>

        <div class="triage-metrics">
          <div class="t-metric">
            <small>Typical Recovery</small>
            <strong>${zone.recovery}</strong>
          </div>
          <div class="t-metric">
            <small>Structured Plan</small>
            <strong>${zone.avgSessions}</strong>
          </div>
        </div>

        <div class="triage-doctor">
          <div class="t-doc-info">
            <img class="t-doc-avatar" src="${doc.photo}" alt="${doc.name}">
            <div>
              <div class="t-doc-name">${doc.name}</div>
              <div class="t-doc-role">${doc.role}</div>
            </div>
          </div>
          <button type="button" class="btn btn--cobalt btn--sm" id="triageBookBtn">
            <span>Book ${zone.label} Exam</span>
            <svg class="arrow-move" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </div>
      `;

      const bookBtn = document.getElementById("triageBookBtn");
      if (bookBtn && typeof onBookZone === "function") {
        bookBtn.addEventListener("click", () => onBookZone(zone.label, doc.id));
      }
    }

    toggle.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.view === currentView) return;
        currentView = btn.dataset.view;
        renderView();
      });
    });

    renderView();
  }

  function initRecoverySimulator() {
    const trackWrap = document.getElementById("trackPills");
    const slider = document.getElementById("recoverySlider");
    const arcFill = document.getElementById("arcFill");
    const arcAngle = document.getElementById("arcAngle");
    const arcLabel = document.getElementById("arcLabel");
    const painScoreText = document.getElementById("painScoreText");
    const painBarFill = document.getElementById("painBarFill");
    const weekBadge = document.getElementById("weekBadge");
    const phaseHeading = document.getElementById("phaseHeading");
    const phaseDesc = document.getElementById("phaseDesc");
    const phaseSteps = document.getElementById("phaseSteps");
    const recoveryNote = document.getElementById("recoveryNote");

    if (!trackWrap || !slider || !arcFill) return;

    const ARC_LENGTH = 283; // Half-circle length for r=90
    arcFill.style.strokeDasharray = String(ARC_LENGTH);

    let activeTrackKey = "lumbar";

    function renderTrackPills() {
      trackWrap.innerHTML = Object.entries(window.KINETRA_DATA.recoveryTracks)
        .map(
          ([key, t]) => `
          <button type="button" class="track-pill ${key === activeTrackKey ? "is-active" : ""}" data-track="${key}">
            ${t.label}
          </button>`
        )
        .join("");

      trackWrap.querySelectorAll(".track-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTrackKey = btn.dataset.track;
          renderTrackPills();
          updateReadout();
        });
      });
    }

    function updateReadout() {
      const track = window.KINETRA_DATA.recoveryTracks[activeTrackKey];
      const week = Number(slider.value);
      const progress = week / track.totalWeeks;
      // Smooth ease-out curve matching real clinical gains
      const eased = 1 - Math.pow(1 - progress, 1.6);

      const angle = Math.round(track.startAngle + (track.targetAngle - track.startAngle) * eased);
      const angleRatio = Math.min(1, angle / 180);
      arcFill.style.strokeDashoffset = String(ARC_LENGTH * (1 - angleRatio));
      arcFill.style.stroke = progress >= 0.72 ? "var(--emerald)" : "var(--cobalt)";
      arcAngle.textContent = `${angle}°`;
      arcLabel.textContent = `${track.jointLabel}`;

      const pain = Math.max(track.endPain, Math.round(track.startPain - (track.startPain - track.endPain) * eased));
      painScoreText.textContent = `${pain} / 10`;
      painBarFill.style.width = `${(pain / 10) * 100}%`;

      weekBadge.textContent = week === 0 ? "Baseline · Week 0" : `Milestone · Week ${week} of ${track.totalWeeks}`;

      const currentIdx = track.phases.findIndex((p) => week <= p.maxWeek);
      const safeIdx = currentIdx === -1 ? track.phases.length - 1 : currentIdx;
      const activePhase = track.phases[safeIdx];

      phaseHeading.textContent = activePhase.name;
      phaseDesc.textContent = activePhase.desc;
      recoveryNote.textContent = track.note;

      phaseSteps.innerHTML = track.phases
        .map((p, idx) => {
          const cls = idx < safeIdx ? "is-done" : idx === safeIdx ? "is-current" : "";
          const shortTitle = p.name.split("·")[1]?.trim() || p.name;
          return `
            <button type="button" class="p-step ${cls}" data-week="${p.maxWeek}">
              <strong>WK ${p.maxWeek}</strong>
              <span>${shortTitle}</span>
            </button>`;
        })
        .join("");

      phaseSteps.querySelectorAll(".p-step").forEach((btn) => {
        btn.addEventListener("click", () => {
          slider.value = btn.dataset.week;
          updateReadout();
        });
      });
    }

    slider.addEventListener("input", updateReadout);
    renderTrackPills();
    updateReadout();
  }

  window.KINETRA_MODULES = {
    initPainMap,
    initRecoverySimulator
  };
})();
