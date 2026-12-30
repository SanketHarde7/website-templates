/**
 * ============================================================================
 * AURA DENTAL & SMILE ARCHITECTURE — CLINIC DATA CONFIG
 * ============================================================================
 */
window.DENTAL_DATA = {
  metrics: [
    { value: "16+ Yrs", label: "Specialist MDS Clinical Legacy" },
    { value: "22,000+", label: "Smiles Designed & Restored" },
    { value: "4.9 ★", label: "780+ Verified Patient Reviews" },
    { value: "7-Step", label: "Class-B Vacuum Sterilization" }
  ],
  doctors: [
    {
      initials: "RK",
      name: "Dr. Rohan Kulkarni",
      role: "Co-Founder · Implantologist & Prosthodontist",
      bio: "Specializes in computer-guided keyhole implants, full-mouth rehabilitation, and hand-layered porcelain aesthetics with painless computerized anesthesia.",
      creds: ["MDS Prosthodontics", "ITI Implant Fellow", "16 Yrs Experience"]
    },
    {
      initials: "RM",
      name: "Dr. Rhea Menon",
      role: "Co-Founder · Orthodontist & Aligner Director",
      bio: "Designs 3D digital aligner tooth movements and airway-conscious bite harmony for teens and working adults without metal brackets.",
      creds: ["MDS Orthodontics", "Diamond Aligner Provider", "3D Scan Specialist"]
    }
  ],
  treatments: [
    {
      id: "aligners",
      category: "ortho",
      categoryLabel: "Orthodontics",
      title: "3D Clear Aligner Therapy",
      duration: "6–12 Months",
      comfort: "Bracket-Free",
      summary: "Custom removable trays planned via 3D intraoral scanning to align crowding, gaps, and deep bites discreetly.",
      steps: [
        "15-minute putty-free 3D optical scan & Day-1 smile simulation",
        "Precision laser-trimmed trays worn 20–22 hrs daily",
        "Progress tracking every 6 weeks + dual final retainers"
      ],
      idealFor: "Working professionals, brides/grooms, and teens seeking invisible alignment."
    },
    {
      id: "veneers",
      category: "cosmetic",
      categoryLabel: "Cosmetic Smile",
      title: "Ultra-Thin Porcelain Veneers",
      duration: "2–3 Visits",
      comfort: "Minimal Prep",
      summary: "0.3mm hand-layered E-max ceramic shells that transform chipped, stained, or uneven edges while preserving natural enamel.",
      steps: [
        "Facial-proportion smile design & temporary trial smile test",
        "Conservative enamel polishing under microscope magnification",
        "Custom shade bonding by master ceramist"
      ],
      idealFor: "Worn edges, midline gaps, intrinsic discoloration, and smile symmetry."
    },
    {
      id: "implants",
      category: "implants",
      categoryLabel: "Implants",
      title: "Guided Keyhole Implants",
      duration: "Single Sitting",
      comfort: "Computer Guided",
      summary: "CBCT-mapped Swiss & German titanium implants placed through keyhole guides for rapid healing and lifelike zirconia crowns.",
      steps: [
        "3D CBCT bone density & nerve safety scan",
        "Surgical stent placement under buffered painless local anesthesia",
        "Custom screw-retained zirconia tooth restoration"
      ],
      idealFor: "Single missing teeth, multi-tooth bridges, and fixed implant dentures."
    },
    {
      id: "whitening",
      category: "cosmetic",
      categoryLabel: "Cosmetic Smile",
      title: "Desensitizing LED Whitening",
      duration: "45 Mins",
      comfort: "Zero Sensitivity",
      summary: "Chairside enamel brightening up to 4–6 shades combined with nano-hydroxyapatite mineral soothing.",
      steps: [
        "Shade audit and protective liquid gum barrier",
        "Dual-cycle pH-balanced whitening gel + cool LED light",
        "Post-care mineral serum to lock brightness comfortably"
      ],
      idealFor: "Coffee/tea staining and instant pre-event smile brightening."
    },
    {
      id: "micro-endo",
      category: "implants",
      categoryLabel: "Restorative",
      title: "Single-Sitting Microscopic RCT",
      duration: "50 Mins",
      comfort: "Painless Protocol",
      summary: "Apex-locator & 20x dental microscope endodontics that saves deep-decayed teeth calmly in a single visit.",
      steps: [
        "Topical numbing gel followed by micro-gauge painless numbing",
        "Rotary ultrasonic disinfection under rubber-dam isolation",
        "3D bioceramic seal + digital crown scan"
      ],
      idealFor: "Deep toothache relief, cracked fillings, and retreatment cases."
    },
    {
      id: "airflow-hygiene",
      category: "preventive",
      categoryLabel: "Preventive",
      title: "Swiss Airflow Guided Hygiene",
      duration: "35 Mins",
      comfort: "Warm Water Spa",
      summary: "Replaces harsh metal scraping with warm erythritol mist to lift biofilm, tartar, and stains gently around gums and implants.",
      steps: [
        "Biofilm disclosing dye & gum pocket health charting",
        "Warm water Airflow mist + gentle Piezon ultrasonic finish",
        "Fluoride-free remineralization polish"
      ],
      idealFor: "Sensitive gums, braces/aligners wearers, and 6-monthly preventive care."
    }
  ],
  planner: {
    aligners: { name: "Clear Aligners", base: 68000, full: 115000, visits: "Every 6 Weeks", duration: "6–10 Months" },
    veneers: { name: "Porcelain Veneers", base: 48000, full: 132000, visits: "3 Visits", duration: "10 Days" },
    implants: { name: "Guided Implant + Crown", base: 38000, full: 108000, visits: "2–3 Visits", duration: "Keyhole Placement" },
    rct: { name: "Microscope RCT + Zirconia", base: 14500, full: 28000, visits: "2 Visits", duration: "50-Min Root Care" }
  },
  tech: [
    {
      code: "STEP 01",
      title: "Putty-Free 3D Optical Scanning",
      summary: "Captures 6,000 frames/second to build a micron-accurate digital twin of your teeth and gums—eliminating gag-inducing putty molds forever.",
      bullets: ["Instant simulation preview before starting treatment", "Tracks tooth wear & gum recession over annual visits"]
    },
    {
      code: "STEP 02",
      title: "7-Step Class-B Vacuum Sterilization",
      summary: "Every diagnostic mirror, bur, and handpiece passes ultrasonic enzyme bathing, sealed pouching, and triple-vacuum steam autoclaving.",
      bullets: ["Individual sterile pouches opened chairside in front of you", "Hospital-grade surface disinfection & HEPA air filtration"]
    },
    {
      code: "STEP 03",
      title: "Painless Micro-Anesthesia & Sedation",
      summary: "Anxious patients receive surface topical numbing gel first, followed by pressure-controlled micro-dosing—no sharp sting.",
      bullets: ["Noise-canceling audio & ceiling screens in every suite", "Conscious sedation available for long surgical visits"]
    },
    {
      code: "STEP 04",
      title: "Low-Dose CBCT & Guided Precision",
      summary: "3D cone-beam imaging maps exact bone thickness and sinus anatomy before implants or wisdom tooth surgery.",
      bullets: ["90% lower radiation than medical hospital CT scans", "Sub-millimeter 3D surgical guides for faster recovery"]
    }
  ],
  reviews: [
    {
      name: "Siddharth V.",
      tx: "Clear Aligners",
      text: "Seeing my simulated smile on Day 1 convinced me immediately. No putty molds, very minimal soreness, and Dr. Rhea finished my case in 7 months."
    },
    {
      name: "Meenakshi Iyer",
      tx: "Guided Dental Implant",
      text: "I dreaded getting an implant for 3 years. Dr. Rohan's keyhole procedure took 35 minutes and I didn't even need strong painkillers the next day."
    },
    {
      name: "Tanvi K.",
      tx: "Airflow & Whitening",
      text: "The clinic is spotless—sealed autoclave pouches opened right in front of me, warm water cleaning, and zero tooth zingers after whitening."
    }
  ],
  faqs: [
    {
      q: "Do you handle same-day dental emergencies like sudden toothaches or chipped teeth?",
      a: "Yes. We reserve daily afternoon and evening urgency windows across our Powai and Thane clinics for acute pain, lost crowns, or trauma."
    },
    {
      q: "Is 0% interest EMI available on aligners, veneers, and implants?",
      a: "Yes. We offer 6, 12, and 18-month zero-cost installment plans with instant digital approval at the clinic desk."
    },
    {
      q: "How do you prevent sensitivity during teeth whitening or scaling?",
      a: "We use warm-water Swiss Airflow mist instead of cold scraping, and pair chairside whitening with potassium-nitrate & nano-hydroxyapatite mineral care."
    }
  ]
};
