/**
 * ============================================================================
 * CÉLESTE AESTHETIC LOUNGE — SUITE & TIMELINE CONFIG
 * ============================================================================
 */
window.CELESTE_DATA = {
  metrics: [
    { value: "100%", label: "Single-Suite Private Visits" },
    { value: "MD + MDS", label: "Joint Skin & Smile Leadership" },
    { value: "4.9 ★", label: "420+ Discreet Client Reviews" },
    { value: "Zero", label: "Waiting Room Crowds" }
  ],
  doctors: [
    {
      initials: "MK",
      name: "Dr. Meera Kapoor",
      role: "Co-Founder · MD Aesthetic Dermatology",
      bio: "Focuses on non-surgical skin rejuvenation, low-energy cellular lasers, and natural facial harmony designed for high-resolution photography.",
      creds: ["MD Dermatology", "Laser Fellowship (Seoul)", "12 Yrs Practice"]
    },
    {
      initials: "KN",
      name: "Dr. Kabir Nair",
      role: "Co-Founder · MDS Cosmetic Dentistry",
      bio: "Specializes in micro-thin ceramic veneers, discreet aligner architecture, and mineral sensitivity-free smile brightening.",
      creds: ["MDS Prosthodontics", "Digital Smile Designer", "13 Yrs Practice"]
    }
  ],
  menus: {
    skin: [
      {
        id: "hydra-laser",
        tag: "Glass Skin",
        title: "Cellular Hydra-Laser",
        meta: "45 Mins · Zero Downtime",
        desc: "Gentle laser toning paired with hyaluronic peptide micro-infusion and red LED calm for camera-ready radiance.",
        steps: ["Private suite skin conductivity & hydration reading", "Gentle dual-pass laser radiance sweep", "Cryo-cooled peptide & LED calming mask"],
        idealFor: "Bridal luminosity, film/stage appearances, and dull dehydrated tone."
      },
      {
        id: "rf-sculpt",
        tag: "Sculpt & Lift",
        title: "RF Collagen Remodeling",
        meta: "50 Mins · Progressive Lift",
        desc: "Controlled thermal radiofrequency lifting to sharpen jawline contour and refresh under-eye firmness naturally.",
        steps: ["Lymphatic preparation massage", "Thermal multi-polar RF contouring pass", "Soothing botanical ceramide recovery"],
        idealFor: "Non-invasive jawline sculpting and natural collagen boosting."
      },
      {
        id: "enzyme-peel",
        tag: "Texture Reset",
        title: "Botanical Enzyme Infusion",
        meta: "35 Mins · Sensitive Safe",
        desc: "Micro-buffered exfoliation customized for reactive skin to refine pores and lift stubborn uneven tan.",
        steps: ["Barrier lipid assessment", "Precision botanical enzymatic veil", "Cold ultrasonic moisture lock"],
        idealFor: "Sensitive skin types preparing for social events."
      }
    ],
    smile: [
      {
        id: "led-bright",
        tag: "Enamel Glow",
        title: "Sensitive LED Brightening",
        meta: "45 Mins · Zero Zingers",
        desc: "Lifts deep espresso and lifestyle staining in one private sitting paired with mineral desensitizing care.",
        steps: ["Digital VITA shade audit", "Desensitizing nano-mineral prep + protective barrier", "Dual cool-LED activation cycle"],
        idealFor: "Instant 4–6 shade brightness before shoots and weddings."
      },
      {
        id: "silk-veneers",
        tag: "Micro-Artistry",
        title: "Ultra-Thin Silk Veneers",
        meta: "2 Visits · Custom Shade",
        desc: "Minimal-prep porcelain shells crafted to honor natural tooth anatomy, lip line symmetry, and gentle translucency.",
        steps: ["Digital 3D smile trial simulation", "Conservative enamel smoothing", "Master ceramist porcelain bonding"],
        idealFor: "Chipped edges, gaps, and refined natural smile architecture."
      },
      {
        id: "aligner-boutique",
        tag: "Discreet Ortho",
        title: "Private Aligner Boutique",
        meta: "6–10 Months · 3D Scanned",
        desc: "Clear removable aligners designed from optical scans with concise private-suite progress checks.",
        steps: ["15-minute putty-free 3D scan", "Custom sequential invisible trays", "Dual retainers + final polish"],
        idealFor: "Executives and brides seeking discreet tooth alignment."
      }
    ]
  },
  plans: {
    bridal: [
      ["Month 1", "Joint MD Derm + MDS Smile 3D scan, pigment calibration, and clear aligner or shade plan."],
      ["Month 2", "RF jawline toning, laser hair sessions, and mineral smile brightening trial."],
      ["Week -1", "Cellular Hydra-Laser cryo infusion + final desensitizing enamel polish for peak glow."]
    ],
    redcarpet: [
      ["Day 1", "Botanical enzyme veil + barrier lipid diagnostic scan."],
      ["Day 4", "Sensitive LED enamel brightening + RF under-eye & jawline sculpt."],
      ["Day 6", "Cellular oxygen cryo-mask for luminous, redness-free skin."]
    ],
    executive: [
      ["Quarter 1", "Full barrier & dental hygiene Airflow reset with benchmark imaging."],
      ["Quarter 2", "Cellular hydra-laser luminosity tune-up + custom Rx skincare edit."],
      ["Quarter 4", "Collagen firmness maintenance + enamel polish ahead of festive season."]
    ]
  },
  reviews: [
    {
      name: "Ananya R.",
      tag: "Bridal 90-Day Program",
      text: "Having both my dermatologist and cosmetic dentist coordinate one 90-day bridal schedule saved endless stress. No crowded waiting room—just pure calm."
    },
    {
      name: "Vikramaditya K.",
      tag: "Executive Quarterly",
      text: "Discrete parking, direct private entrance, and punctual 45-minute sessions. Both Dr. Meera and Dr. Kabir are remarkably thorough."
    },
    {
      name: "Sana M.",
      tag: "Silk Veneers + Hydra-Laser",
      text: "My smile looks completely natural—not artificially bright—and my skin stayed calm and radiant through every wedding function."
    }
  ],
  faqs: [
    {
      q: "How does your 'One Patient Per Floor' privacy protocol work?",
      a: "Appointments are staggered across dedicated private suites with discreet entry timing, ensuring you never wait in a crowded public lounge."
    },
    {
      q: "Can I book a joint consultation with both Dr. Meera and Dr. Kabir?",
      a: "Yes. Our combined Skin & Smile Aesthetic Assessment takes 45 minutes and builds one synchronized timeline around your wedding, shoot, or travel calendar."
    },
    {
      q: "Are evening and weekend private suite slots available?",
      a: "Yes. We stay open until 9:00 PM on weekdays and offer Saturday private bookings by prior reservation."
    }
  ]
};
