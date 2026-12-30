/**
 * ============================================================================
 * LUMIÈRE DERMATOLOGY & SKIN AESTHETICS — CLINIC DATA CONFIG
 * ============================================================================
 */
window.CLINIC_DATA = {
  brand: {
    name: "Lumière Skin",
    sub: "Dermatology & Aesthetics",
    city: "Bandra West & Kemps Corner, Mumbai",
    phone: "+91 22 4901 8200",
    email: "care@lumiereskin.in",
    whatsappNumber: "",
    hours: "Mon – Sat · 10:00 AM – 8:00 PM"
  },
  metrics: [
    { value: "14+ Yrs", count: 14, suffix: "+ Yrs", label: "Board-Certified Dermatology" },
    { value: "18,400+", count: 18400, suffix: "+", label: "Clinical Skin Consultations" },
    { value: "4.9 ★", count: 4.9, decimals: 1, suffix: " ★", label: "640+ Verified Google Reviews" },
    { value: "US-FDA", label: "Cleared Energy & Laser Suite" }
  ],
  marqueeItems: [
    "US-FDA Cleared Picosecond",
    "VISIA 3D Skin Mapping",
    "MD Dermatologist Consults",
    "Fitzpatrick III–V Calibrated",
    "Gold-Tip Insulated MNRF",
    "Sapphire -4°C Contact Cooling",
    "Barrier-First Prescriptions",
    "MMC Registered Practice"
  ],
  spotlight: [
    {
      badge: "MELASMA & PIGMENTATION",
      title: "Luminance Picosecond Toning",
      meta: "40 Mins · Zero Redness · Indian Skin Safe",
      detail: "Breaks down dermal melanin clusters without heat damage to surrounding tissue.",
      image: "images/hero-clinic.jpg",
      alt: "Lumière Dermatology sunlit reception lounge crafted in travertine and sage",
      pos: "50% 45%",
      txTitle: "Luminance Picosecond Laser"
    },
    {
      badge: "ACNE & SCAR REPAIR",
      title: "Gold-Tip MNRF Remodeling",
      meta: "55 Mins · Topical Numbing · 3–5 Sessions",
      detail: "Micro-insulated radiofrequency rebuilds smooth collagen beneath rolling & boxcar scars.",
      image: "images/treatment-laser.jpg",
      alt: "Lumière private laser treatment room equipped with calibrated medical console",
      pos: "58% 50%",
      txTitle: "Precision MNRF Scar Repair"
    },
    {
      badge: "GLASS SKIN & HYDRATION",
      title: "Medical Barrier Hydra-Infusion",
      meta: "45 Mins · Immediate Event Radiance",
      detail: "Ultrasonic exfoliation paired with ceramide & peptide serum infusion.",
      image: "images/hero-clinic.jpg",
      alt: "Calm daylight consultation sanctuary at Lumière Dermatology",
      pos: "78% 55%",
      txTitle: "Lumière Barrier Medi-Facial"
    }
  ],
  treatments: [
    {
      id: "picosecond-toning",
      category: "pigmentation",
      categoryLabel: "Pigmentation & Glow",
      title: "Luminance Picosecond Laser",
      duration: "40 Mins",
      downtime: "Zero Downtime",
      downtimeTone: "none",
      summary: "Targets sun spots, melasma, and uneven post-acne pigmentation safely across Fitzpatrick III–V tones.",
      steps: [
        "VISIA 3D melanin depth mapping prior to energy calibration",
        "Gentle picosecond photo-acoustic pulses (no thermal burn)",
        "Barrier-calming niacinamide + SPF recovery mask"
      ],
      idealFor: "Melasma, stubborn tan, uneven tone, and post-inflammatory dark marks."
    },
    {
      id: "mnrf-scars",
      category: "acne",
      categoryLabel: "Acne & Scars",
      title: "Precision MNRF Scar Repair",
      duration: "55 Mins",
      downtime: "24h Mild Pink",
      downtimeTone: "mild",
      summary: "Dual-depth gold microneedling radiofrequency that remodels depressed acne scars and refines enlarged pores.",
      steps: [
        "45-minute prescription topical numbing cream for high comfort",
        "Custom needle depth pass tailored to scar morphology",
        "Growth-factor peptide serum & red LED soothing finish"
      ],
      idealFor: "Rolling scars, boxcar scars, open pores, and early skin laxity."
    },
    {
      id: "medical-peels",
      category: "acne",
      categoryLabel: "Acne & Scars",
      title: "Targeted Botanical & Acid Peels",
      duration: "30 Mins",
      downtime: "Minimal Flaking",
      downtimeTone: "mild",
      summary: "Doctor-calibrated salicylic, mandelic, and azelaic solutions that calm active congestion and brighten marks.",
      steps: [
        "Degreasing prep and sensitive-zone barrier protection",
        "Controlled single or layered medical exfoliation",
        "Neutralization + soothing ceramide barrier seal"
      ],
      idealFor: "Active comedonal acne, back acne, dull texture, and early pigmentation."
    },
    {
      id: "hifu-lift",
      category: "aging",
      categoryLabel: "Collagen & Lift",
      title: "SMAS Ultrasound Contour Lift",
      duration: "60 Mins",
      downtime: "None",
      downtimeTone: "none",
      summary: "Non-surgical focused ultrasound that tightens jawline definition and brow support from deep structural layers.",
      steps: [
        "Anatomical ultrasound depth mapping along jawline & cheek",
        "Multi-depth thermal coagulation points (1.5mm – 4.5mm)",
        "Progressive natural collagen lift over 8–12 weeks"
      ],
      idealFor: "Early jawline softening, double chin tightening, and needle-free lifting."
    },
    {
      id: "diode-laser",
      category: "laser",
      categoryLabel: "Laser Hair Reduction",
      title: "Triple-Wave Ice Laser Hair",
      duration: "30–60 Mins",
      downtime: "None",
      downtimeTone: "none",
      summary: "Sapphire-cooled diode technology calibrated specifically for coarse or fine Indian hair without skin irritation.",
      steps: [
        "Shave prep + follicle density energy calibration",
        "-4°C ice-contact gliding sweep for comfortable sessions",
        "Aloe & panthenol calming lotion application"
      ],
      idealFor: "Full face, underarms, arms, legs, and ingrown hair prevention."
    },
    {
      id: "medi-facial",
      category: "pigmentation",
      categoryLabel: "Pigmentation & Glow",
      title: "Lumière Barrier Medi-Facial",
      duration: "45 Mins",
      downtime: "None",
      downtimeTone: "none",
      summary: "Clinical hydro-dermabrasion paired with antioxidant infusion and cryo-lymphatic drainage for instant radiance.",
      steps: [
        "Gentle vacuum vortex extraction without manual pinching",
        "Vitamin C, tranexamic acid & hyaluronic infusion",
        "Cold cryo-wand finish for event-ready radiance"
      ],
      idealFor: "Pre-wedding radiance, dehydrated skin, and monthly barrier upkeep."
    }
  ],
  concerns: {
    glow: {
      title: "Pigmentation & Melasma Protocol",
      desc: "Combines picosecond photo-acoustic laser toning with prescription barrier brightening to clear uneven pigment without rebound darkening.",
      time: "40 Mins",
      downtime: "Zero Redness",
      plan: "4–6 Sessions",
      txTitle: "Luminance Picosecond Laser",
      beforeTag: "Baseline Scan",
      beforeTitle: "Uneven Melanin",
      beforeNote: "Sun spots, uneven cheek pigment & dull barrier",
      afterTag: "Week 8 Target",
      afterTitle: "Balanced Clarity",
      afterNote: "Refined melanin tone & calm translucent barrier",
      focusMetric: "Melanin Depth & Tone Balance"
    },
    acne: {
      title: "Active Acne & Scar Remodeling",
      desc: "Calms sebaceous inflammation first, then rebuilds smooth dermal collagen underneath rolling and boxcar acne scars.",
      time: "55 Mins",
      downtime: "24h Mild Pink",
      plan: "3–5 Sessions",
      txTitle: "Precision MNRF Scar Repair",
      beforeTag: "Baseline Scan",
      beforeTitle: "Textural Scarring",
      beforeNote: "Active congestion & shallow rolling scars",
      afterTag: "Week 12 Target",
      afterTitle: "Smoother Matrix",
      afterNote: "Even cheek surface & visibly refined pore rims",
      focusMetric: "Dermal Collagen & Pore Refinement"
    },
    aging: {
      title: "Collagen Firmness & Jawline Lift",
      desc: "Stimulates deep SMAS collagen bands and elastin fibers for subtle, natural lifting without artificial over-filling.",
      time: "60 Mins",
      downtime: "None",
      plan: "1–2 Annual",
      txTitle: "SMAS Ultrasound Contour Lift",
      beforeTag: "Baseline Map",
      beforeTitle: "Early Laxity",
      beforeNote: "Mild lower-face softening & surface dehydration",
      afterTag: "Week 10 Target",
      afterTitle: "Lifted Contour",
      afterNote: "Defined jawline line & supported cheek volume",
      focusMetric: "SMAS Elasticity & Contour Support"
    },
    laser: {
      title: "Ice-Cooled Permanent Hair Reduction",
      desc: "Triple-wavelength pulse profiles target follicles safely across sensitive areas with sapphire contact cooling.",
      time: "30–60 Mins",
      downtime: "None",
      plan: "6 Sessions",
      txTitle: "Triple-Wave Ice Laser Hair",
      beforeTag: "Session 1",
      beforeTitle: "Active Follicles",
      beforeNote: "Coarse regrowth & post-waxing razor bumps",
      afterTag: "Session 6 Target",
      afterTitle: "Smooth Calm Skin",
      afterNote: "Significantly finer regrowth & fewer ingrowns",
      focusMetric: "Follicle Density & Skin Comfort"
    }
  },
  reviews: [
    {
      name: "Ritika M.",
      treatment: "Picosecond Melasma Plan",
      initials: "RM",
      text: "Dr. Ananya spent 25 minutes explaining my VISIA scan before suggesting a single laser. Zero pushy sales, and my cheek pigmentation faded evenly over 5 visits."
    },
    {
      name: "Kabir S.",
      treatment: "MNRF Acne Scars",
      initials: "KS",
      text: "Topical numbing made the scar session super manageable. The clinic feels calm like a boutique studio rather than a crowded hospital waiting room."
    },
    {
      name: "Neha & Aarav P.",
      treatment: "Bridal Medi-Facial + Laser",
      initials: "NP",
      text: "Booked a 90-day pre-wedding calendar for both of us. Clear written pricing upfront and reminders on WhatsApp before every visit."
    }
  ],
  faqs: [
    {
      q: "Will my first consultation be directly with an MD Dermatologist?",
      a: "Yes. Every new patient assessment—including your 3D VISIA skin scan and home-care prescription—is conducted personally by Dr. Ananya Deshmukh (MD Dermatology) or an associate dermatologist."
    },
    {
      q: "Are your lasers safe for Indian (Fitzpatrick III–V) skin tones?",
      a: "Yes. We exclusively use US-FDA cleared picosecond and triple-wavelength platforms with contact sapphire cooling and conservative fluence parameters suited for melanin-rich skin."
    },
    {
      q: "Do I receive a clear cost breakdown before any procedure?",
      a: "Always. After diagnosis, we share a written session roadmap showing per-visit vs package pricing, expected downtime, and realistic results before you decide."
    },
    {
      q: "Can I pause or reschedule appointments if I am traveling?",
      a: "Yes. Package sessions stay valid for 12 months and can be rescheduled easily via our WhatsApp clinic desk with 24 hours notice."
    }
  ]
};
