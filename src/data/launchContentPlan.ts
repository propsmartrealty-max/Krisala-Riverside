export interface LaunchGuideArticle {
  slug: string;
  intentTag: string;
  headline: string;
  summary: string;
  keyPoints: string[];
}

export interface LaunchMilestone {
  phase: string;
  window: string;
  title: string;
  detail: string;
}

export const LAUNCH_MILESTONES: LaunchMilestone[] = [
  {
    phase: 'Phase 01',
    window: 'Priority Launch Window',
    title: 'Expression of Interest & River-Facing Unit Selection',
    detail:
      'Priority access to corner 3 BHK, 3.5 BHK + Study, and 4 BHK Sky Villas with first-choice floor rise and direct Mula River views.',
  },
  {
    phase: 'Phase 02',
    window: 'Private Preview',
    title: 'Show Residence Walkthrough & Floor Plan Briefing',
    detail:
      'Guided tour of full-scale sample layouts, Italian travertine material palette, and 11-ft floor-to-ceiling glazing specs.',
  },
  {
    phase: 'Phase 03',
    window: 'RERA & Allotment',
    title: 'Transparent Cost Sheet & Milestone-Linked Schedule',
    detail:
      'Clear carpet-to-deck breakdown, zero hidden loading, and construction-linked payment schedule backed by Aluform engineering.',
  },
  {
    phase: 'Phase 04',
    window: 'Delivery & Handover',
    title: '40+ Amenities & Riverfront Promenade Handover',
    detail:
      'Completion of twin 32-storey towers, 32nd-level Horizon Sky Club infinity pool, and 450m landscaped Mula Riverfront boardwalk.',
  },
];

export const LAUNCH_CONTENT_ARTICLES: LaunchGuideArticle[] = [
  {
    slug: '3-bhk-new-launch-wakad',
    intentTag: 'New Launch · 3 BHK Wakad',
    headline: 'Why Krisala Riverside Leads 3 BHK New Launches in Wakad, Pune',
    summary:
      'Most new residential launches in Wakad pack 6 to 8 apartments per floor in high-density clusters. Krisala Riverside breaks the mold with only 2 to 4 corner-ventilated residences per floor, private biometric lift foyers, and a 165–220 sq.ft. cantilevered river deck.',
    keyPoints: [
      '1,340 sq.ft. (3 BHK) & 1,620 sq.ft. (3.5 BHK + Study) RERA carpet options',
      '7 minutes to Hinjewadi IT Park Phase 1 & 4 minutes to Wakad Chowk Metro',
      '100% subterranean EV-ready parking keeping the 4.5-acre podium vehicle-free',
    ],
  },
  {
    slug: '4-bhk-sky-villa-pune-west',
    intentTag: 'Ultra-Luxury · 4 BHK Sky Villa',
    headline: 'The Sovereign 4 BHK Sky Villa: Redefining Waterfront Living in Pune West',
    summary:
      'Designed for multi-generational families and CXO buyers relocating from Baner, Aundh, and Mumbai, the 4 BHK Sky Villa offers 2,620 sq.ft. of total usable space with three-side open river & sky views and a 34-ft wrap-around verandah deck.',
    keyPoints: [
      'Strictly 2 Sky Villas per floor with private gallery foyer',
      '11.6 ft clear ceiling height with European acoustic double-glazing',
      'Dual master suites, show kitchen + wet kitchen, and staff quarters',
    ],
  },
  {
    slug: 'wakad-new-launch-roi-vs-baner',
    intentTag: 'Investment & ROI Guide',
    headline: 'New Launch Capital Appreciation: Wakad Riverfront vs. Baner & Balewadi',
    summary:
      'Entering at the launch phase of a rare riverfront parcel in Wakad captures early-stage price appreciation while benefiting from Pune West’s strongest rental catchment—Hinjewadi IT Park, Balewadi Business Corridor, and Phoenix Mall of the Millennium.',
    keyPoints: [
      'Lower entry PSF compared to saturated Baner–Balewadi luxury pockets',
      '54% 5-year prime Wakad price appreciation with 4.2%–4.8% executive rental yields',
      'Backed by Krisala Developers’ Wakad–Tathawade–Punawale delivery track record',
    ],
  },
  {
    slug: 'nri-homebuyer-checklist-pune',
    intentTag: 'NRI & Outstation Buyers',
    headline: 'NRI & Corporate Buyer Playbook for New Launches in Wakad',
    summary:
      'From virtual 3D walkthroughs and NRE/NRO payment compliance to MahaRERA escrow protection and bank pre-approvals, Krisala Riverside’s Private Client desk streamlines end-to-end acquisition for global Indian buyers.',
    keyPoints: [
      'FEMA-compliant NRE/NRO booking & milestone-linked disbursement',
      'Dedicated relationship manager for POA, registration & interior handover',
      'High corporate leasing demand from global IT & automotive GCCs in Pune West',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    config: 'The Atelier 3 BHK',
    carpet: '1,340 sq.ft.',
    deck: '165 sq.ft.',
    total: '1,505 sq.ft.',
    ceiling: '10.6 ft',
    density: '4 Units / Floor',
    price: '₹1.85 Cr* Onwards',
  },
  {
    config: 'The Promenade 3.5 BHK + Study',
    carpet: '1,620 sq.ft.',
    deck: '220 sq.ft.',
    total: '1,840 sq.ft.',
    ceiling: '11.0 ft',
    density: '3 Units / Floor',
    price: '₹2.28 Cr* Onwards',
  },
  {
    config: 'The Sovereign 4 BHK Sky Villa',
    carpet: '2,280 sq.ft.',
    deck: '340 sq.ft.',
    total: '2,620 sq.ft.',
    ceiling: '11.6 ft',
    density: '2 Units / Floor',
    price: '₹3.35 Cr* Onwards',
  },
];

export const PUNE_CORRIDOR_COMPARISON = [
  {
    dimension: 'Primary Location',
    krisala: 'Central Wakad (Mula Riverfront, Pune West)',
    baner: 'Baner–Balewadi High Street Belt (Pune West)',
    eastTownship: 'Charholi / Pune East (e.g. Pride World City)',
  },
  {
    dimension: 'IT & Business Access',
    krisala: '7 mins to Hinjewadi IT Park · 9 mins to Baner',
    baner: '12–18 mins to Hinjewadi · 5 mins to Balewadi',
    eastTownship: '20–30 mins to Kharadi / Viman Nagar / Airport',
  },
  {
    dimension: 'Project Format & Density',
    krisala: '4.5-Acre Boutique Riverfront (2–4 Homes / Floor)',
    baner: 'High-Density Urban Plots (4–6 Homes / Floor)',
    eastTownship: 'Large Multi-Phase Integrated Township',
  },
  {
    dimension: 'Transit & Expressway',
    krisala: '4 mins to Wakad Metro · 5 mins to Mumbai–Pune Expy',
    baner: '8–12 mins to Metro Line 3 · Arterial Baner Rd',
    eastTownship: 'Ring Road & Lohegaon Airport Corridor',
  },
  {
    dimension: 'Ideal Buyer Profile',
    krisala: 'West Pune CXOs, Hinjewadi Leaders & Riverfront Seekers',
    baner: 'Urban Lifestyle Buyers & Fine-Dining Enthusiasts',
    eastTownship: 'East Pune Township Families & Airport Commuters',
  },
];
