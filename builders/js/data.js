/**
 * ============================================================================
 * AAROHAN URBAN SPACES — CLIENT HANDOFF DATA CONFIGURATION
 * ============================================================================
 * Swap brand metadata, phone/WhatsApp links, RERA numbers, and project data
 * right here to customize this site for any real estate developer or builder.
 */

window.BUILDER_DATA = {
  brand: {
    name: "AAROHAN",
    subName: "URBAN SPACES",
    established: "1998",
    tagline: "Crafting Skyline Legacies",
    phoneDisplay: "+91 22 4890 7200",
    phoneHref: "tel:+912248907200",
    whatsappNumber: "919820048900",
    email: "concierge@aarohanurban.com",
    address: "Level 14, Aarohan House, Pokhran Road No. 2, Thane West 400610, Maharashtra",
    reraNote: "All residential and commercial offerings are duly registered under MahaRERA. Project specifications, area schedules, and layouts shown are indicative architectural representations.",
    copyrightYear: "2026"
  },

  metrics: [
    { value: "28+", label: "Years of Structural Legacy" },
    { value: "5.4M", label: "Sq. Ft. Crafted & Delivered" },
    { value: "3,850+", label: "Families Housed On Schedule" },
    { value: "19", label: "Societies Redeveloped" }
  ],

  projects: [
    {
      id: "aarohan-crest",
      name: "Aarohan Crest",
      subtitle: "Sky-Garden Residences",
      category: "ongoing",
      categoryLabel: "Ongoing",
      typology: "Ultra-Luxury Residential",
      location: "Pokhran Road 2, Thane West",
      configurations: "3 & 4 BHK Sky Villas",
      carpetArea: "1,420 – 2,680 Sq. Ft.",
      floors: "42 Storeys · 2 Residences / Floor",
      possession: "Dec 2027",
      priceFrom: "₹ 3.45 Cr*",
      basePriceCr: 3.45,
      baseSqft: 1420,
      reraId: "P51700054821",
      heroImage: "images/project-crest.jpg",
      gallery: {
        exterior: "images/project-crest.jpg",
        interior: "images/about-interior.jpg",
        club: "images/club-rooftop.jpg"
      },
      quote: "Living above the canopy, wrapped in travertine and horizon light.",
      description: "Conceived as a stepped vertical garden rising above Yeoor Hills, Aarohan Crest pairs sweeping 270-degree wrap-around decks with private elevator foyers, acoustic double-glazed facades, and zero shared walls between suites.",
      amenities: [
        "Cantilevered 40th-Floor Sky Pool",
        "Private Elevator Lobby per Residence",
        "Honed Travertine Clubhouse & Spa",
        "Acoustic Low-E Double Glazing",
        "3-Level EV-Ready Automated Podium",
        "Biophilic Podium Sculpture Park"
      ],
      connectivity: [
        { place: "Eastern Express Highway", time: "4 Mins" },
        { place: "Upcoming Cadbury Metro Station", time: "5 Mins" },
        { place: "Viviana Mall & Jupiter Hospital", time: "6 Mins" },
        { place: "Hiranandani Business District", time: "10 Mins" },
        { place: "BKC via Eastern Freeway Link", time: "38 Mins" }
      ],
      floorSpecs: [
        { label: "3 BHK Residence", area: "1,420 Sq. Ft. RERA Carpet", deck: "210 Sq. Ft. Sky Deck" },
        { label: "4 BHK Corner Suite", area: "1,980 Sq. Ft. RERA Carpet", deck: "340 Sq. Ft. Wrap Deck" },
        { label: "5 BHK Sky Duplex", area: "2,680 Sq. Ft. RERA Carpet", deck: "Private Plunge Terrace" }
      ]
    },
    {
      id: "aarohan-vasundhara",
      name: "Aarohan Vasundhara",
      subtitle: "Terracotta Courtyard Living",
      category: "redevelopment",
      categoryLabel: "Redevelopment",
      typology: "Society Redevelopment",
      location: "Tagore Nagar, Vikhroli East",
      configurations: "2 & 3 BHK Boutique Homes",
      carpetArea: "780 – 1,190 Sq. Ft.",
      floors: "26 Storeys · Arched Podium",
      possession: "Mar 2027",
      priceFrom: "₹ 1.92 Cr*",
      basePriceCr: 1.92,
      baseSqft: 780,
      reraId: "P51800051290",
      heroImage: "images/project-vasundhara.jpg",
      gallery: {
        exterior: "images/project-vasundhara.jpg",
        interior: "images/redevelopment-arch.jpg",
        club: "images/about-interior.jpg"
      },
      quote: "Honoring three generations of neighborhood bonds with enduring stone architecture.",
      description: "A benchmark housing society transformation uniting 112 legacy member families and new urban homeowners around a double-height travertine colonnade, tranquil reflecting water courts, and sunlit cross-ventilated layouts.",
      amenities: [
        "Double-Height Colonnade Arrival",
        "Reflecting Lotus & Palm Water Court",
        "Senior Citizen Pavilion & Reflexology Walk",
        "Rooftop Yoga & Stargazing Pergola",
        "Rainwater Harvesting & Solar Microgrid",
        "Co-Working Library Lounge"
      ],
      connectivity: [
        { place: "JVLR & Eastern Express Junction", time: "3 Mins" },
        { place: "Vikhroli Railway & Metro Hub", time: "4 Mins" },
        { place: "Godrej Memorial & IT Parks", time: "7 Mins" },
        { place: "Powai Lake Promenade", time: "12 Mins" },
        { place: "Chhatrapati Shivaji Maharaj Intl Airport", time: "22 Mins" }
      ],
      floorSpecs: [
        { label: "2 BHK Classic", area: "780 Sq. Ft. RERA Carpet", deck: "Sunlit Juliet Balcony" },
        { label: "2 BHK Courtyard", area: "865 Sq. Ft. RERA Carpet", deck: "95 Sq. Ft. Sit-Out" },
        { label: "3 BHK Corner", area: "1,190 Sq. Ft. RERA Carpet", deck: "160 Sq. Ft. Twin Deck" }
      ]
    },
    {
      id: "solaris-atelier",
      name: "Solaris Atelier",
      subtitle: "Grade-A Executive Studios",
      category: "commercial",
      categoryLabel: "Commercial",
      typology: "Commercial Flagship",
      location: "Wagle Estate, Thane",
      configurations: "Boutique Offices & Retail",
      carpetArea: "950 – 8,400 Sq. Ft.",
      floors: "22 Storeys · Triple Atrium",
      possession: "Ready OC",
      priceFrom: "₹ 2.15 Cr*",
      basePriceCr: 2.15,
      baseSqft: 950,
      reraId: "P51700049312",
      heroImage: "images/project-solaris.jpg",
      gallery: {
        exterior: "images/project-solaris.jpg",
        interior: "images/club-rooftop.jpg",
        club: "images/about-interior.jpg"
      },
      quote: "Fluted sandstone precision engineered for studios, headquarters, and flagship showrooms.",
      description: "IGBC Platinum-pre-certified commercial architecture designed with column-free floor plates, passive bronze sun-shading louvers, high-speed destination-controlled elevators, and an executive terrace lounge.",
      amenities: [
        "14-Ft Floor-to-Floor Column-Free Plates",
        "Executive Rooftop Boardroom & Terrace",
        "High-Speed Destination Dispatch Elevators",
        "220+ Automated Mechanical Valet Bays",
        "100% DG Backed Fiber Redundancy",
        "Double-Height Concierge Atrium"
      ],
      connectivity: [
        { place: "Teen Hath Naka Flyover", time: "4 Mins" },
        { place: "Mulund Check Naka", time: "5 Mins" },
        { place: "Thane Station Multimodal Hub", time: "9 Mins" },
        { place: "Ghatkopar Metro Interchange", time: "20 Mins" }
      ],
      floorSpecs: [
        { label: "Boutique Studio Suite", area: "950 Sq. Ft. Usable Carpet", deck: "2 Executive Cabins" },
        { label: "Half Floor Plate", area: "4,200 Sq. Ft. Usable Carpet", deck: "16-Seat Boardroom Ready" },
        { label: "Full Sovereign Plate", area: "8,400 Sq. Ft. Usable Carpet", deck: "Private Reception Foyer" }
      ]
    },
    {
      id: "aranya-bridge",
      name: "Aranya Skybridge",
      subtitle: "Twin-Tower Sanctuary",
      category: "ready",
      categoryLabel: "Ready to Move",
      typology: "Completed Landmark",
      location: "Kolshet Creekfront, Thane",
      configurations: "2, 3 & 4 BHK Homes",
      carpetArea: "910 – 1,850 Sq. Ft.",
      floors: "34 Storeys · Skybridge Garden",
      possession: "OC Received",
      priceFrom: "₹ 1.78 Cr*",
      basePriceCr: 1.78,
      baseSqft: 910,
      reraId: "P51700038105",
      heroImage: "images/project-aranya.jpg",
      gallery: {
        exterior: "images/project-aranya.jpg",
        interior: "images/club-rooftop.jpg",
        club: "images/about-interior.jpg"
      },
      quote: "Two limestone towers joined in mid-air by half an acre of suspended woodland.",
      description: "Delivered three months ahead of RERA schedule with 280 happy families in residence. Connected at level 22 by an iconic landscaped botanical skybridge framing uninterrupted Ulhas Creek sunrises.",
      amenities: [
        "Level-22 Botanical Skybridge Walk",
        "25m Temperature-Controlled Lap Pool",
        "Indoor Squash & Badminton Arena",
        "Timber Acoustic Amphitheatre",
        "Zero Vehicular Ground Podium",
        "24x7 Concierge & Parcel Lockers"
      ],
      connectivity: [
        { place: "Ghodbunder Expressway", time: "3 Mins" },
        { place: "Kolshet Creek Promenade", time: "2 Mins" },
        { place: "R-Mall & Schools Cluster", time: "5 Mins" },
        { place: "Thane Coastal Road Entry", time: "6 Mins" }
      ],
      floorSpecs: [
        { label: "2 BHK Creek View", area: "910 Sq. Ft. RERA Carpet", deck: "Timber Louver Deck" },
        { label: "3 BHK Dual-Aspect", area: "1,310 Sq. Ft. RERA Carpet", deck: "180 Sq. Ft. Sky Balcony" },
        { label: "4 BHK Signature", area: "1,850 Sq. Ft. RERA Carpet", deck: "Panoramic Corner Veranda" }
      ]
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Architectural Design",
      short: "Site context, daylight physics & spatial proportion",
      quote: "Every line begins with wind paths, morning sun angles, and human stillness.",
      description: "Before a single foundation pile is driven, our in-house atelier conducts micro-climate solar studies, cross-ventilation simulations, and Vastu-harmonized spatial grids so every apartment feels noticeably calmer, brighter, and wider than its square footage.",
      specs: ["Passive Solar Orientation", "Zero Dead-Corridor Plans", "Vastu-Aligned Thresholds", "270° Corner Fenestration"]
    },
    {
      num: "02",
      title: "Structural R&D",
      short: "M60 seismic concrete, acoustic glazing & green materials",
      quote: "Quiet interiors and century-grade structural integrity built from the molecule up.",
      description: "Our material engineering lab validates high-grade M60 post-tensioned slabs, double-glazed low-emissivity acoustic facades that reduce urban decibels by 38 dB, and low-VOC mineral plasters engineered for coastal monsoon endurance.",
      specs: ["M60 Seismic Concrete", "38 dB Acoustic Glazing", "Aluminum Formwork Precision", "IGBC Gold Material Spec"]
    },
    {
      num: "03",
      title: "Precision Build & Handover",
      short: "140-point quality audit & scheduled key delivery",
      quote: "Trust isn't claimed in brochures—it is measured on possession day.",
      description: "Each milestone is tracked through digital twin inspections and independent third-party structural audits. Over 28 years, Aarohan has maintained a spotless Occupation Certificate record with zero abandoned or delayed redevelopment commitments.",
      specs: ["140-Point Pre-OC Snag Audit", "Live Member Progress Portal", "CRISIL Audited Timelines", "10-Year Structural Care"]
    }
  ],

  redevelopmentPhases: [
    {
      num: "PHASE 01",
      title: "Feasibility & Transparent Charter",
      desc: "Detailed plot potential analysis, DCPR 2034 FSI optimization, and an open legal corpus charter reviewed with society managing committees."
    },
    {
      num: "PHASE 02",
      title: "Bank Guarantee & Transit Care",
      desc: "100% upfront bank guarantees, timely rent & brokerage allowances, and dedicated senior-citizen relocation concierge throughout construction."
    },
    {
      num: "PHASE 03",
      title: "RERA Registration & Live Audits",
      desc: "Quarterly site walkthroughs for society members, material lab certifications, and full escrow transparency under MahaRERA."
    },
    {
      num: "PHASE 04",
      title: "Ahead-of-Schedule Keys & Corpus",
      desc: "Upgraded modern residences with expanded carpet areas, elevated podium lifestyle amenities, and hassle-free society handover."
    }
  ],

  awards: [
    {
      year: "2025",
      title: "CRISIL 7-Star Developer Rating",
      body: "Recognized for financial transparency, debt-free land reserves, and 100% timely OC delivery across Thane & Central Suburbs.",
      org: "CRISIL REAL ESTATE RATING"
    },
    {
      year: "2024",
      title: "Iconic Redevelopment Excellence",
      body: "Awarded for transforming legacy cooperative housing societies into biophilic high-rise landmarks without single litigation.",
      org: "CREDAI MCHI AWARDS"
    },
    {
      year: "2023",
      title: "IGBC Platinum Sustainable Design",
      body: "Honored for passive thermal architecture, 100% greywater recycling, and rooftop solar integration across flagship projects.",
      org: "INDIAN GREEN BUILDING COUNCIL"
    }
  ],

  reviews: [
    {
      author: "Dr. Arvind & Meera Deshmukh",
      project: "Homeowners · Aranya Skybridge (Delivered Ahead of Schedule)",
      quote: "When our old society went into redevelopment, trust was our biggest worry. Aarohan honored every rent cheque on the 1st of the month and handed over keys 11 weeks before the RERA deadline. The stone finish and sound insulation feel extraordinary."
    },
    {
      author: "Rohan Kulkarni",
      project: "Principal Architect · Solaris Atelier Buyer",
      quote: "Having audited commercial sites across Mumbai, seeing 14-foot column-free slabs and true honed sandstone ribs in a local developer's execution genuinely impressed me. Zero compromises on MEP or facade detailing."
    },
    {
      author: "Siddharth & Kavita Parekh",
      project: "Sky Villa Owners · Aarohan Crest",
      quote: "No pushy sales scripts—just transparent carpet area sheets, clear RERA documentation, and site engineers who walked us through mock-up waterproofing tests before booking."
    }
  ],

  journal: [
    {
      id: "redevelopment-checklist",
      tag: "Society Guide · 5 Min Read",
      title: "The 2026 Society Redevelopment Audit: 7 Clauses Every Managing Committee Must Verify",
      excerpt: "How cooperative housing societies in Thane and Mumbai can benchmark bank guarantees, hardship corpus, and DCPR 2034 extra carpet allocations before signing a DA.",
      image: "images/redevelopment-arch.jpg",
      body: "Cooperative housing society redevelopment succeeds or stalls on financial backing and engineering discipline long before excavation begins. Before shortlisting a developer, managing committees should audit three non-negotiable pillars: unencumbered net worth backed by completed Occupation Certificates (not merely launched brochures), an irrevocable bank guarantee covering at least 20% of construction cost, and a realistic construction timeline aligned with Mivan/aluminum formwork cycles. At Aarohan Urban Spaces, every tender includes open escrow ledgers and quarterly member inspections."
    },
    {
      id: "travertine-acoustic-living",
      tag: "Architecture & Materiality · 4 Min Read",
      title: "Why Honed Travertine & Low-E Acoustic Glass Outlast Painted Towers by Decades",
      excerpt: "Understanding lifecycle facade engineering in coastal monsoons—and how passive shading trims residential cooling loads by 28%.",
      image: "images/about-interior.jpg",
      body: "Standard high-rise plaster facades require costly exterior repainting every 4–5 monsoons, escalating society maintenance bills. By replacing exposed exterior paint with fluted mineral concrete, ventilated natural travertine stone cladding, and brushed anodized bronze louvers, buildings age with patina rather than peeling. Paired with double-glazed Low-E glass units, ambient traffic noise drops up to 38 decibels while indoor summer heat gain shrinks significantly."
    },
    {
      id: "biophilic-skybridges",
      tag: "Urban Design · 6 Min Read",
      title: "Designing Vertical Sanctuaries: Replacing Cramped Podiums with Elevated Sky-Gardens",
      excerpt: "How multi-level landscaped terraces foster neighborly community life 200 feet above dense city corridors.",
      image: "images/club-rooftop.jpg",
      body: "Urban density doesn't have to mean concrete isolation. When ground footprints tighten in prime corridors like Pokhran Road or Vikhroli, lifting community life onto shaded level-20 skybridges and stepped biophilic terraces restores natural breezes, native flora, and safe pedestrian gathering zones for children and seniors alike."
    }
  ],

  faqs: [
    {
      q: "How does Aarohan Urban Spaces ensure zero delays on possession timelines?",
      a: "We maintain conservative debt-to-equity ratios, self-fund early excavation and plinth stages before launching inventory, and build exclusively with precision aluminum formwork coupled with digital milestone scheduling—allowing us to hold a 100% on-time Occupation Certificate record over 28 years."
    },
    {
      q: "What makes your cooperative society redevelopment charter transparent?",
      a: "Every society redevelopment agreement is backed by verifiable bank guarantees, automated monthly transit rent transfers, dedicated relocation support for elderly members, and quarterly open-book construction walkthroughs for the managing committee."
    },
    {
      q: "Are all carpet areas, decks, and specs verified under MahaRERA?",
      a: "Yes. Every project displays its active MahaRERA registration number openly, and all unit sheets quote exact RERA carpet area separately from exclusive balcony/deck areas—with zero hidden loading surprises."
    },
    {
      q: "Can prospective buyers inspect structural materials or a mock-up apartment?",
      a: "Absolutely. Both Aarohan Crest and Aarohan Vasundhara feature full-scale Experience Galleries where buyers can test acoustic glazing decibel reduction, inspect stone/fixture specifications, and review structural lab certifications."
    },
    {
      q: "Do you offer tailored payment plans or home loan tie-ups?",
      a: "All active projects are pre-approved by SBI, HDFC, ICICI, and Axis Bank for streamlined sanctioning, alongside milestone-linked construction payment schedules."
    }
  ]
};
