/* ==========================================================================
   KINETRA — ORTHOPEDIC, SPINE & SPORTS MEDICINE CLINIC
   Structured Demo Data (zero hardcoded secrets, zero backend dependency)
   ========================================================================== */

window.KINETRA_DATA = {
  clinic: {
    name: "Kinetra",
    fullName: "Kinetra Spine, Sports & Ortho Lab",
    city: "Pune",
    address: "Level 2, Atelier House, Lane 7, Koregaon Park, Pune 411001",
    phoneDisplay: "+91 20 4120 8840",
    phoneRaw: "+912041208840",
    whatsappDemo: "919800000000",
    email: "care@kinetra-demo.in",
    hours: "Mon – Sat · 8:00 AM – 8:00 PM",
    consultFee: "₹1,200",
    evalDuration: "45 min",
    mapUrl: "https://maps.google.com/?q=Koregaon+Park+Pune"
  },

  doctors: [
    {
      id: "rohan",
      name: "Dr. Rohan Deshmukh",
      shortName: "Dr. Rohan",
      role: "Lead Orthopedic & Sports Surgeon",
      credentials: "MS Ortho · Fellowship Sports Med (Zurich)",
      experience: "14 yrs",
      fee: "₹1,500",
      languages: "English · Hindi · Marathi",
      photo: "images/doctor-rohan.jpg",
      focus: ["ACL & Meniscus", "Shoulder Instability", "Joint Preservation"],
      bio: "Specializes in arthroscopic ligament repair and cartilage-preserving protocols designed to keep athletes off the operating table whenever safe."
    },
    {
      id: "meera",
      name: "Dr. Meera Nair",
      shortName: "Dr. Meera",
      role: "Director of Spine & Biomechanics",
      credentials: "MPT Musculoskeletal · Certified McKenzie (MDT)",
      experience: "11 yrs",
      fee: "₹1,200",
      languages: "English · Hindi · Malayalam",
      photo: "images/doctor-meera.jpg",
      focus: ["Lumbar Disc", "Cervical Radiculopathy", "3D Gait Rehab"],
      bio: "Leads Kinetra's biomechanical motion lab, pairing force-plate diagnostics with progressive mechanical loading for chronic back and neck pain."
    },
    {
      id: "vikram",
      name: "Dr. Vikramaditya Rao",
      shortName: "Dr. Vikram",
      role: "Regenerative & Interventional Pain Lead",
      credentials: "MD PM&R · RMSK Ultrasound Certified",
      experience: "10 yrs",
      fee: "₹1,400",
      languages: "English · Hindi · Telugu",
      photo: "images/doctor-vikram.jpg",
      focus: ["Ultrasound PRP", "Tendon Repair", "Nerve Hydrodissection"],
      bio: "Performs precision image-guided biologic injections and non-surgical pain interventions for stubborn tendonitis, osteoarthritis, and nerve entrapments."
    }
  ],

  painZones: {
    front: [
      {
        id: "neck",
        label: "Cervical Neck",
        x: 50,
        y: 19,
        urgency: "Evaluate Early",
        urgencyTone: "amber",
        summary: "Stiffness, morning locking, or tingling radiating toward the shoulder blade and fingertips.",
        conditions: ["Cervical Disc Bulge", "Postural Strain", "Facet Joint Lock"],
        pathway: "Digital postural screen → McKenzie directional loading → Deep flexor activation.",
        recovery: "3–6 weeks",
        doctorId: "meera",
        avgSessions: "6–10 sessions"
      },
      {
        id: "shoulder",
        label: "Shoulder Joint",
        x: 33.5,
        y: 25.5,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Sharp catch when lifting overhead, night-time aching while sleeping on the side, or reduced reach.",
        conditions: ["Rotator Cuff Tendinopathy", "Impingement", "Frozen Shoulder"],
        pathway: "Diagnostic ultrasound → Scapular rhythm retraining → Shockwave / PRP if chronic.",
        recovery: "4–10 weeks",
        doctorId: "rohan",
        avgSessions: "8–12 sessions"
      },
      {
        id: "elbow",
        label: "Elbow & Wrist",
        x: 24.5,
        y: 44.5,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Grip weakness, outer elbow burning during typing or racquet sports, or thumb-side wrist tenderness.",
        conditions: ["Tennis / Golfer's Elbow", "Carpal Tunnel", "De Quervain's"],
        pathway: "High-res tendon scan → Eccentric load progression → Ultrasound-guided dry needling.",
        recovery: "3–8 weeks",
        doctorId: "vikram",
        avgSessions: "5–8 sessions"
      },
      {
        id: "hip",
        label: "Hip & Groin",
        x: 41.5,
        y: 50.5,
        urgency: "Evaluate Early",
        urgencyTone: "amber",
        summary: "Deep pinching in the front groin during deep squats, climbing stairs, or rising after long sitting.",
        conditions: ["FAI Impingement", "Hip Flexor Strain", "Labral Irritation"],
        pathway: "3D hip mobility mapping → Pelvic stability work → Intra-articular relief if indicated.",
        recovery: "6–10 weeks",
        doctorId: "rohan",
        avgSessions: "8–14 sessions"
      },
      {
        id: "knee",
        label: "Knee & Patella",
        x: 42.5,
        y: 70.5,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Swelling after running, clicking behind the kneecap, or sudden instability during pivoting.",
        conditions: ["Runner's Knee", "Meniscus Tear", "ACL / MCL Sprain"],
        pathway: "Ligament stability test → Force-plate asymmetry check → Return-to-run protocol.",
        recovery: "4–12 weeks",
        doctorId: "rohan",
        avgSessions: "8–16 sessions"
      },
      {
        id: "ankle",
        label: "Ankle & Foot",
        x: 62.2,
        y: 89.2,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Heel stabbing on the first morning step, recurring sprains, or forefoot burning on long walks.",
        conditions: ["Plantar Fasciitis", "Chronic Ankle Instability", "Stress Reaction"],
        pathway: "3D gait pressure scan → Custom load offloading → Radial shockwave + balance work.",
        recovery: "3–7 weeks",
        doctorId: "meera",
        avgSessions: "6–9 sessions"
      }
    ],
    back: [
      {
        id: "upper-back",
        label: "Thoracic Spine",
        x: 50,
        y: 28,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Tight band between shoulder blades after desk hours, shallow breathing, or rib stiffness.",
        conditions: ["Thoracic Kyphosis", "Myofascial Trigger Points", "Costovertebral Joint Lock"],
        pathway: "Joint mobilization → Breath-mechanics reset → Ergonomic load programming.",
        recovery: "2–5 weeks",
        doctorId: "meera",
        avgSessions: "4–8 sessions"
      },
      {
        id: "cuff-back",
        label: "Rear Rotator Cuff",
        x: 66.5,
        y: 26,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Dull ache behind the shoulder when throwing, pulling, or reaching across the back.",
        conditions: ["Labral Fraying", "Suprascapular Irritation", "Posterior Cuff Weakness"],
        pathway: "Isometric cuff testing → Posterior capsule mobility → Biologic care if partial tear.",
        recovery: "4–9 weeks",
        doctorId: "vikram",
        avgSessions: "6–10 sessions"
      },
      {
        id: "lumbar",
        label: "Lumbar Lower Back",
        x: 50,
        y: 44.5,
        urgency: "Evaluate Early",
        urgencyTone: "amber",
        summary: "Central stiffness when bending forward, spasms after lifting, or pain sitting longer than 20 minutes.",
        conditions: ["L4–L5 / L5–S1 Disc Bulge", "Facet Arthropathy", "Mechanical Low Back Pain"],
        pathway: "Neurological screen → Robotic decompression → Core motor-control rebuild.",
        recovery: "4–10 weeks",
        doctorId: "meera",
        avgSessions: "8–12 sessions"
      },
      {
        id: "sciatic",
        label: "Glute & Sciatic",
        x: 58.5,
        y: 53.5,
        urgency: "Evaluate Early",
        urgencyTone: "amber",
        summary: "Electric pull or deep ache traveling from the buttock down the back of the thigh.",
        conditions: ["Sciatica / Radiculopathy", "SI Joint Dysfunction", "Piriformis Syndrome"],
        pathway: "Neural tension mapping → Nerve glides & directional therapy → Guided epidural if severe.",
        recovery: "4–12 weeks",
        doctorId: "vikram",
        avgSessions: "6–12 sessions"
      },
      {
        id: "hamstring",
        label: "Hamstring Complex",
        x: 38.5,
        y: 66.5,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Sharp snap during sprinting, deep sitting bone ache, or persistent tightness after leg day.",
        conditions: ["Grade I–II Strain", "Proximal Tendinopathy", "Neural Tightness"],
        pathway: "Ultrasound grading → Eccentric Nordic progression → High-speed sprint re-entry.",
        recovery: "3–8 weeks",
        doctorId: "rohan",
        avgSessions: "6–10 sessions"
      },
      {
        id: "achilles",
        label: "Calf & Achilles",
        x: 62,
        y: 84,
        urgency: "Common",
        urgencyTone: "cobalt",
        summary: "Morning tendon pinch above the heel bone that warms up during activity then aches afterward.",
        conditions: ["Mid-Portion Achilles Tendinopathy", "Soleus Strain", "Retrocalcaneal Bursitis"],
        pathway: "Tendon thickness scan → Heavy slow resistance → Focused shockwave therapy.",
        recovery: "6–12 weeks",
        doctorId: "vikram",
        avgSessions: "6–10 sessions"
      }
    ]
  },

  techChapters: [
    {
      id: "gait",
      index: "01",
      title: "3D Optical Gait Lab",
      subtitle: "Sub-millimeter biomechanics while you walk, jump, or run.",
      image: "images/tech-gait-lab.jpg",
      alt: "Dark architectural 3D gait analysis laboratory with illuminated cobalt calibration grid",
      badge: "Motion Capture · 240 fps",
      description: "Flush-mounted dual force plates and infrared cameras measure asymmetric loading at every joint before a single rehab exercise is prescribed.",
      specs: [
        { k: "Capture Rate", v: "240 frames / sec" },
        { k: "Force Accuracy", v: "±0.2 N per plate" },
        { k: "Session Time", v: "25 minutes" },
        { k: "Report Ready", v: "Same visit" }
      ],
      metricLabel: "Asymmetry Delta",
      metricValue: "1.8%"
    },
    {
      id: "prp",
      index: "02",
      title: "Ultrasound-Guided PRP",
      subtitle: "Biologic tendon and cartilage repair placed with live imaging.",
      image: "images/rehab-session.jpg",
      alt: "Sunlit private orthopedic therapy room with brushed steel equipment",
      badge: "Biologics · Image Guided",
      description: "High-frequency musculoskeletal ultrasound eliminates blind injections. Concentrated autologous platelets are delivered precisely into the micro-tear.",
      specs: [
        { k: "Guidance", v: "18 MHz Linear US" },
        { k: "Anesthesia", v: "Local numbing only" },
        { k: "Procedure Time", v: "35 minutes" },
        { k: "Downtime", v: "48 hrs light walk" }
      ],
      metricLabel: "Target Precision",
      metricValue: "0.4 mm"
    },
    {
      id: "decompression",
      index: "03",
      title: "Robotic Spine Decompression",
      subtitle: "Controlled negative pressure to relieve compressed lumbar discs.",
      image: "images/hero-clinic.jpg",
      alt: "Minimalist Zurich-style concrete and oak medical sanctuary interior",
      badge: "Spine · Non-Surgical",
      description: "Computer-modulated traction isolates the exact symptomatic disc level (L4–S1 or C5–C7), relaxing protective muscle guarding without jolts.",
      specs: [
        { k: "Force Modulation", v: "100 Hz biofeedback" },
        { k: "Target Levels", v: "Cervical & Lumbar" },
        { k: "Session Time", v: "20 minutes" },
        { k: "Anesthesia", v: "None · Pain-free" }
      ],
      metricLabel: "Load Relief",
      metricValue: "-42%"
    },
    {
      id: "shockwave",
      index: "04",
      title: "Focused Shockwave Therapy",
      subtitle: "Acoustic waves that reboot stubborn tendon healing.",
      image: "images/tech-gait-lab.jpg",
      alt: "Precision sports medicine technology room with subtle cobalt lighting",
      badge: "Acoustic · Zero Incision",
      description: "Ideal for calcific shoulder, tennis elbow, plantar fasciitis, and Achilles pain that failed months of rest or generic electrotherapy.",
      specs: [
        { k: "Pulse Depth", v: "Up to 65 mm" },
        { k: "Cadence", v: "1× weekly (3–5x)" },
        { k: "Session Time", v: "12 minutes" },
        { k: "Activity After", v: "Walk out normally" }
      ],
      metricLabel: "Tissue Bloodflow",
      metricValue: "+3.1×"
    }
  ],

  recoveryTracks: {
    lumbar: {
      label: "Lumbar Disc (L4–L5)",
      targetAngle: 90,
      startAngle: 34,
      startPain: 8,
      endPain: 1,
      totalWeeks: 8,
      jointLabel: "Hip Hinge Flexion",
      note: "Based on typical non-surgical disc bulge rehabilitation milestones.",
      phases: [
        { maxWeek: 2, name: "Phase 01 · Acute Calm", desc: "Decompression, nerve-root unloading & pain-centralizing extensions." },
        { maxWeek: 4, name: "Phase 02 · Guided Mobility", desc: "Restoring safe seated posture, hip dissociation & gentle walking volume." },
        { maxWeek: 6, name: "Phase 03 · Core Endurance", desc: "Anti-rotation bracing, dead-bug progressions & light floor lifting." },
        { maxWeek: 8, name: "Phase 04 · Full Load Return", desc: "Symmetrical hinge strength, travel readiness & flare-up self-plan." }
      ]
    },
    knee: {
      label: "ACL / Runner's Knee",
      targetAngle: 138,
      startAngle: 64,
      startPain: 7,
      endPain: 1,
      totalWeeks: 8,
      jointLabel: "Active Knee Flexion",
      note: "Representative milestone curve for conservative meniscus/patellofemoral rehab.",
      phases: [
        { maxWeek: 2, name: "Phase 01 · Swelling Control", desc: "Quiet joint effusion, quad activation & pain-free heel slides." },
        { maxWeek: 4, name: "Phase 02 · Bilateral Strength", desc: "Closed-chain squats, step-downs & hip abductor synchronization." },
        { maxWeek: 6, name: "Phase 03 · Single-Leg Power", desc: "Split-squat loading, controlled deceleration & force-plate symmetry check." },
        { maxWeek: 8, name: "Phase 04 · Return to Run", desc: "Hop-test clearance, cadence tuning & progressive mileage ladder." }
      ]
    },
    shoulder: {
      label: "Frozen Shoulder / Cuff",
      targetAngle: 168,
      startAngle: 78,
      startPain: 8,
      endPain: 2,
      totalWeeks: 8,
      jointLabel: "Overhead Elevation",
      note: "Typical non-operative range restoration track for adhesive capsulitis & cuff strain.",
      phases: [
        { maxWeek: 2, name: "Phase 01 · Sleep Relief", desc: "Pain-modulated mobility, night positioning & gentle scapular setting." },
        { maxWeek: 4, name: "Phase 02 · Capsular Glide", desc: "Assisted overhead elevation & pain-free external rotation gains." },
        { maxWeek: 6, name: "Phase 03 · Cuff Reload", desc: "Progressive band work, serratus drive & overhead reach endurance." },
        { maxWeek: 8, name: "Phase 04 · Overhead Ready", desc: "Weighted pressing control, luggage lifts & full athletic clearance." }
      ]
    }
  },

  pathways: [
    {
      id: "sports",
      tag: "Athletic Care",
      title: "Sports Injury & ACL",
      summary: "Rapid diagnosis, MRI coordination, and criteria-based return-to-sport testing.",
      fee: "From ₹1,500",
      duration: "45 min consult",
      sessions: "8–16 rehab visits",
      includes: [
        "Lachman, pivot-shift & meniscus clinical screen",
        "Dual force-plate hop asymmetry testing",
        "Coach-ready phased return-to-field plan",
        "Surgical vs non-surgical second-opinion report"
      ],
      doctorId: "rohan"
    },
    {
      id: "spine",
      tag: "Back & Neck",
      title: "Spine & Disc Care",
      summary: "Conservative decompression and directional therapy before considering surgery.",
      fee: "From ₹1,200",
      duration: "45 min consult",
      sessions: "6–12 rehab visits",
      includes: [
        "Full neurological reflex & dermatome exam",
        "McKenzie directional preference testing",
        "Robotic cervical or lumbar decompression plan",
        "Desk ergonomics & sleep posture blueprint"
      ],
      doctorId: "meera"
    },
    {
      id: "regenerative",
      tag: "Biologics",
      title: "Joint Preservation & PRP",
      summary: "Image-guided orthobiologics for early arthritis, rotator cuff tears & tendon pain.",
      fee: "From ₹1,400",
      duration: "35 min consult",
      sessions: "1–3 targeted procedures",
      includes: [
        "High-frequency diagnostic ultrasound scan",
        "Autologous PRP / viscosupplementation protocol",
        "Live needle-tracking confirmation imagery",
        "Post-injection tendon loading calendar"
      ],
      doctorId: "vikram"
    },
    {
      id: "postop",
      tag: "Surgical Support",
      title: "Post-Op Rehabilitation",
      summary: "Structured recovery after knee replacement, ACL reconstruction, or rotator cuff repair.",
      fee: "From ₹1,200",
      duration: "40 min intake",
      sessions: "12–24 guided visits",
      includes: [
        "Direct coordination with your operating surgeon",
        "Scar mobility, swelling & ROM tracking",
        "Milestone-unlocked gym re-integration",
        "Digital home exercise clips updated weekly"
      ],
      doctorId: "meera"
    },
    {
      id: "running",
      tag: "Biomechanics",
      title: "Running Gait & Foot Lab",
      summary: "Video cadence analysis and custom load management for 5K to marathon runners.",
      fee: "From ₹2,400",
      duration: "60 min lab",
      sessions: "1 lab + 2 follow-ups",
      includes: [
        "240 fps treadmill sagittal & rear-view capture",
        "Ground contact time & stride symmetry report",
        "Shoe drop & insole recommendation (brand-neutral)",
        "Injury-proofing strength micro-routine"
      ],
      doctorId: "meera"
    },
    {
      id: "ergo",
      tag: "Preventive",
      title: "Posture & Executive Reset",
      summary: "Built for founders, engineers, and desk professionals dealing with chronic tension.",
      fee: "From ₹1,200",
      duration: "40 min consult",
      sessions: "4–6 focused visits",
      includes: [
        "Full-spine digital plumb-line assessment",
        "Cervical & thoracic manual release",
        "7-minute daily desk mobility routine",
        "Chair, monitor & standing-desk calibration"
      ],
      doctorId: "vikram"
    }
  ],

  stories: [
    {
      id: "s1",
      quote: "Two hospitals told me surgery was the only fix for my L4–L5 bulge. Six weeks of decompression and directional loading later, I drove from Pune to Goa pain-free.",
      name: "Siddharth K.",
      meta: "Product Architect · 39",
      condition: "Lumbar Disc Bulge",
      outcome: "Pain-free in 6 wks"
    },
    {
      id: "s2",
      quote: "The 3D gait lab spotted a 14% left-calf deficit nobody had noticed in two years of recurring knee pain. Ran my sub-1:50 half marathon four months later.",
      name: "Anjali M.",
      meta: "Distance Runner · 31",
      condition: "Patellofemoral Pain",
      outcome: "Back running in 5 wks"
    },
    {
      id: "s3",
      quote: "No rushed five-minute consult. Dr. Rohan actually showed me my shoulder ultrasound frame by frame, explained what didn't need surgery, and mapped every week.",
      name: "Raghav P.",
      meta: "Tennis Player · 44",
      condition: "Rotator Cuff Tear",
      outcome: "Full serve in 9 wks"
    }
  ],

  faqs: [
    {
      q: "Do I need an MRI or X-ray before booking my first visit?",
      a: "No. Most mechanical spine, knee, and shoulder problems can be accurately evaluated during your 45-minute physical and biomechanical exam. If imaging is genuinely needed, we arrange same-day digital X-ray or diagnostic ultrasound on-site."
    },
    {
      q: "Will you push surgery on the first consultation?",
      a: "No. Kinetra follows a strict non-surgical-first standard. Over 90% of disc bulges, tendon tears, and early joint pains respond to targeted loading, decompression, or ultrasound-guided biologics before surgery is even discussed."
    },
    {
      q: "How long is each appointment and what does it cost?",
      a: "Initial comprehensive assessments last 45 minutes and range from ₹1,200 to ₹1,500 depending on the specialist. You leave with a written diagnosis summary, timeline estimate, and clear cost breakdown before starting any plan."
    },
    {
      q: "Is cashless insurance or reimbursement billing supported?",
      a: "Day-care orthopedic procedures, surgical second opinions, and eligible post-operative rehabilitation plans are supported with itemized documentation for major Indian TPAs and insurers. Outpatient consult invoices are GST/insurance-ready."
    },
    {
      q: "Can I reschedule or cancel my appointment online?",
      a: "Yes. Open your digital pass via 'My Pass' in the top bar anytime to view your booking code or release your slot. In this interactive demo, bookings are saved locally in your browser."
    }
  ],

  timeSlots: {
    morning: [
      { time: "08:30 AM", available: true },
      { time: "09:30 AM", available: false },
      { time: "10:15 AM", available: true },
      { time: "11:00 AM", available: true },
      { time: "11:45 AM", available: false }
    ],
    evening: [
      { time: "04:00 PM", available: true },
      { time: "04:45 PM", available: true },
      { time: "05:30 PM", available: false },
      { time: "06:15 PM", available: true },
      { time: "07:00 PM", available: true }
    ]
  },

  insurers: [
    "Star Health",
    "HDFC ERGO",
    "ICICI Lombard",
    "Niva Bupa",
    "Care Health",
    "Tata AIG"
  ]
};
