export interface EcosystemPillar {
  id: 'wakad-micro' | 'pune-west' | 'krisala-legacy';
  eyebrow: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: { heading: string; body: string }[];
  corridors: string[];
}

export interface KrisalaPortfolioProject {
  name: string;
  microMarket: 'Wakad' | 'Tathawade' | 'Punawale' | 'Ravet & Kiwale' | 'Hinjewadi & Balewadi';
  configurations: string;
  status: 'Flagship Riverfront' | 'Completed / Delivered' | 'Ongoing / Active';
  highlight: string;
}

export const KRISALA_WAKAD_PORTFOLIO: KrisalaPortfolioProject[] = [
  {
    name: 'Krisala Riverside',
    microMarket: 'Wakad',
    configurations: '3 BHK, 3.5 BHK & 4 BHK Sky Villas',
    status: 'Flagship Riverfront',
    highlight: '4.5-acre Central Wakad Mula Riverfront enclave with 270° views, 40+ amenities & private lift foyers.',
  },
  {
    name: '41 Presidency Towers',
    microMarket: 'Wakad',
    configurations: 'Serviced Studio Suites & Commercial',
    status: 'Completed / Delivered',
    highlight: 'Landmark Wakad Chowk Road hybrid development catering to IT executives & rental investors.',
  },
  {
    name: '41 Commune (Wakad)',
    microMarket: 'Wakad',
    configurations: 'Furnished Smart Studios & Co-Working',
    status: 'Ongoing / Active',
    highlight: 'Turnkey smart studio apartments and commercial co-working spaces engineered for high rental yields.',
  },
  {
    name: '41 Estasha',
    microMarket: 'Wakad',
    configurations: 'Furnished Studio Residences',
    status: 'Completed / Delivered',
    highlight: 'Delivered boutique studio community in Wakad near Hinjewadi & Expressway connectivity.',
  },
  {
    name: 'Krisala 41 Luxovert',
    microMarket: 'Tathawade',
    configurations: '2, 3 & 4 BHK Luxury Residences',
    status: 'Ongoing / Active',
    highlight: 'High-rise luxury apartments along the Wakad–Tathawade growth corridor with rooftop amenities.',
  },
  {
    name: 'Krisala Aventis',
    microMarket: 'Tathawade',
    configurations: '2, 2.5 & 3.25 BHK Smart Homes',
    status: 'Ongoing / Active',
    highlight: 'Wellness-led tall towers on Aundh–Ravet BRTS Road with Aluform construction precision.',
  },
  {
    name: 'Krisala Shakai & Big Heart',
    microMarket: 'Tathawade',
    configurations: 'Japanese-Themed Studios & 2.25/3.25 BHK',
    status: 'Ongoing / Active',
    highlight: 'Themed urban residences, co-living formats, and retail on the Aundh–Ravet BRTS corridor.',
  },
  {
    name: '41 Cosmo / 41 Cosmo NXT',
    microMarket: 'Tathawade',
    configurations: '2, 2.25 & 2.75 BHK Homes',
    status: 'Completed / Delivered',
    highlight: 'Zero-wastage urban layouts minutes from Hinjewadi IT Park & Mumbai–Pune Expressway.',
  },
  {
    name: 'Krisala 41 Elite',
    microMarket: 'Tathawade',
    configurations: '2 & 3 BHK Residences',
    status: 'Completed / Delivered',
    highlight: 'Established residential community close to top Pune West hospitals & schools.',
  },
  {
    name: '41 Zillenia (Phase 1 & 2)',
    microMarket: 'Punawale',
    configurations: '2 & 3 BHK Contemporary Homes',
    status: 'Ongoing / Active',
    highlight: 'Serene Punawale residential address with quick access to Wakad & Hinjewadi.',
  },
  {
    name: '41 Estera & 41 Rizz',
    microMarket: 'Punawale',
    configurations: '2, 2.5 & 3 BHK Residences',
    status: 'Completed / Delivered',
    highlight: 'Modern residential communities in Punawale blending lifestyle amenities and highway connectivity.',
  },
  {
    name: '41 Evoke & 41 Magia',
    microMarket: 'Ravet & Kiwale',
    configurations: '1, 2 & 3 BHK Towers',
    status: 'Ongoing / Active',
    highlight: 'G+19 landmark near Mukai Chowk alongside completed Palash, Krisanta Skyline & 41 Adora.',
  },
  {
    name: 'Krisala Zoy+ & 41 Commune',
    microMarket: 'Hinjewadi & Balewadi',
    configurations: 'IT-Corridor Homes & Studios',
    status: 'Ongoing / Active',
    highlight: 'Hinjewadi Phase 1 residential & studio hubs plus 41 West World commercial spaces in West Pune.',
  },
];

export interface KeywordClusterGroup {
  category: string;
  headline: string;
  terms: string[];
}

export const WEST_PUNE_3_4_BHK_MATRIX: KeywordClusterGroup[] = [
  {
    category: '3 BHK Luxury · West Pune',
    headline: '3 BHK Luxury Flats in Pune & West Pune Corridors',
    terms: [
      '3 BHK Luxury Flats in Wakad',
      '3 BHK Riverfront Apartments Pune',
      '3 BHK Luxury Homes West Pune',
      '3 BHK Flats Near Hinjewadi IT Park',
      '3 BHK + Study Residences Wakad',
      '3 BHK Luxury Apartments Baner–Wakad Belt',
      '3 BHK Vastu Compliant Flats Pune West',
      '3 BHK Corner Luxury Homes Tathawade–Wakad',
      'RERA Approved 3 BHK Wakad & PCMC',
      'New Launch 3 BHK Wakad Pune',
    ],
  },
  {
    category: '4 BHK Luxury · Sky Villas',
    headline: '4 BHK Sky Villas & Ultra-Luxury Homes in Pune',
    terms: [
      '4 BHK Sky Villas in Wakad, Pune',
      '4 BHK Luxury Flats in West Pune',
      '4 BHK Riverfront Residences Pune',
      '4 BHK Ultra-Luxury Apartments Pune West',
      '4 BHK Penthouse-Style Homes Wakad',
      '4 BHK Luxury Homes Near Balewadi High Street',
      '4 BHK Private-Foyer Residences Pune',
      '4 BHK NRI Investment Homes Pune West',
      'RERA Approved 4 BHK Tathawade & Wakad',
      'High-End 4 BHK Flats in Wakad & Pune West',
    ],
  },
  {
    category: 'Pune Real Estate · Micro-Markets',
    headline: 'Prime West Pune & PCMC Luxury Residential Hubs',
    terms: [
      'Wakad Luxury Real Estate',
      'West Pune New Launch 3 & 4 BHK',
      'Mula Riverfront Luxury Homes Pune',
      'Hinjewadi Phase 1 Luxury Residences',
      'Baner–Balewadi–Wakad Luxury Corridor',
      'Pimple Nilakh & Pimple Saudagar Luxury Upgrade',
      'Aundh–Wakad Large 3 & 4 BHK Apartments',
      'Pune Metro Line 3 Luxury Apartments',
    ],
  },
  {
    category: 'Wakad Luxury Homes · Landmarks',
    headline: 'Central Wakad, Bhujbal Chowk & Micro-Landmark Homes',
    terms: [
      'Luxury Homes in Central Wakad',
      'Ultra-Luxury Flats Near Bhujbal Chowk Wakad',
      'Flats Near Phoenix Mall of the Millennium',
      'Luxury Apartments Near Wakad Chowk Metro',
      'Homes Near Datta Mandir Road & Kaspate Wasti',
      'Wakad–Hinjewadi Bridge Luxury Residences',
      'Low-Density Luxury Projects in Wakad',
      'Best 3 & 4 BHK Project in Wakad Pune',
    ],
  },
  {
    category: 'Krisala Brand · Intent Matrix',
    headline: 'Krisala Riverside & Krisala Developers Search Guide',
    terms: [
      'Krisala Riverside Wakad Price & Cost Sheet',
      'Krisala Riverside Floor Plan & Carpet Area',
      'Krisala Riverside Brochure & Sample Flat',
      'Krisala Riverside Central Wakad RERA',
      'Krisala 3 & 4 BHK Luxury Flats in Wakad',
      'Krisala Developers New Launch Wakad Pune',
      'Krisala Wakad, Tathawade & Punawale Projects',
      'Krisala Riverside Reviews & Possession',
      'Krisala Wakad Riverside Pimpri-Chinchwad',
      'Krisala Central Wakad New Launch Project',
    ],
  },
  {
    category: 'Krisala Developers · Pune Portfolio',
    headline: 'Krisala 41 Series Across West Pune & PCMC',
    terms: [
      'Krisala 41 Luxovert & Aventis Tathawade',
      'Krisala 41 Commune Wakad & Hinjewadi',
      'Krisala 41 Zillenia & 41 Estera Punawale',
      'Krisala 41 Evoke & 41 Magia Ravet',
      'Krisala Zoy+ Hinjewadi & 41 West World',
      'Krisala Shakai & Big Heart Tathawade',
      'Krisala 41 Presidency Towers & Estasha Wakad',
      'Krisala Developers Pune Completed & Ongoing',
    ],
  },
  {
    category: 'High-End Luxury · Entire Pune',
    headline: 'Ultra-Luxury Real Estate & Bespoke Sky Villas in Pune',
    terms: [
      'Ultra-Luxury Real Estate in Pune',
      'Luxury Homes ₹2 Cr to ₹4 Cr in Pune',
      'Private Elevator Foyer Apartments Pune',
      'Italian Travertine Luxury Residences Pune',
      'Riverfront Sky Villas & Penthouses Pune',
      'Wakad New Launch Ultra-Luxury Towers',
      'NRI Luxury Real Estate Investment Pune',
      'Low-Density Boutique Luxury Homes Pune',
    ],
  },
];

export interface WestPune14MarketRow {
  location: string;
  kw3Bhk: string;
  kw4Bhk: string;
}

export const WEST_PUNE_14_LOCATIONS: WestPune14MarketRow[] = [
  { location: 'Wakad (Central)', kw3Bhk: '3 BHK luxury Wakad', kw4Bhk: '4 BHK luxury Wakad' },
  { location: 'Baner', kw3Bhk: 'Luxury 3 BHK flats Baner', kw4Bhk: 'Luxury 4 BHK flats Baner' },
  { location: 'Balewadi', kw3Bhk: 'Premium 3 BHK Balewadi', kw4Bhk: 'Premium 4 BHK Balewadi' },
  { location: 'Hinjewadi', kw3Bhk: 'Luxury 3 BHK Hinjewadi', kw4Bhk: 'Luxury 4 BHK Hinjewadi' },
  { location: 'Mahalunge', kw3Bhk: '3 BHK flats Mahalunge', kw4Bhk: '4 BHK flats Mahalunge' },
  { location: 'Tathawade', kw3Bhk: 'Premium 3 BHK Tathawade', kw4Bhk: 'Premium 4 BHK Tathawade' },
  { location: 'Punawale', kw3Bhk: '3 BHK flats Punawale', kw4Bhk: '4 BHK flats Punawale' },
  { location: 'Pimple Nilakh', kw3Bhk: 'Luxury 3 BHK Pimple Nilakh', kw4Bhk: 'Luxury 4 BHK Pimple Nilakh' },
  { location: 'Pimple Saudagar', kw3Bhk: 'Premium 3 BHK Pimple Saudagar', kw4Bhk: 'Premium 4 BHK Pimple Saudagar' },
  { location: 'Aundh', kw3Bhk: 'Luxury 3 BHK Aundh', kw4Bhk: 'Luxury 4 BHK Aundh' },
  { location: 'Bavdhan', kw3Bhk: 'Premium 3 BHK Bavdhan', kw4Bhk: 'Premium 4 BHK Bavdhan' },
  { location: 'Kothrud', kw3Bhk: 'Luxury 3 BHK Kothrud', kw4Bhk: 'Luxury 4 BHK Kothrud' },
  { location: 'Sus', kw3Bhk: '3 BHK flats Sus Pune', kw4Bhk: '4 BHK flats Sus Pune' },
  { location: 'Ravet', kw3Bhk: 'Premium 3 BHK Ravet', kw4Bhk: 'Premium 4 BHK Ravet' },
];

export interface FaqItem {
  question: string;
  answer: string;
  topic: 'Krisala Riverside' | 'Wakad Market' | 'Krisala Developers' | 'Pune Real Estate';
}

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: 'wakad-micro',
    eyebrow: 'Wakad Riverfront Micro-Market',
    title: '3 & 4 BHK Luxury Flats in Wakad, Pune',
    seoTitle: 'Krisala Riverside, Wakad | 3 & 4 BHK Luxury Riverfront Flats in Wakad, Pune',
    seoDescription:
      'Explore 3 BHK and 4 BHK luxury riverfront homes at Krisala Riverside, Wakad. Direct Mula River views, private elevator foyers, and 7 mins from Hinjewadi IT Park.',
    summary:
      'Wakad has evolved from a high-growth IT suburb into Pune West’s premier luxury residential address. Anchored by Phoenix Mall of the Millennium, Bhujbal Chowk, and the Mula Riverfront, Krisala Riverside delivers rare low-density waterfront living with immediate access to Pune’s top employment and lifestyle hubs.',
    metrics: [
      { label: 'Wakad Prime Appreciation (5-Yr)', value: '+54%' },
      { label: 'Rental Yield (3 & 4 BHK)', value: '4.2%–4.8%' },
      { label: 'Hinjewadi Phase 1 Commute', value: '7 Mins' },
    ],
    highlights: [
      {
        heading: 'Rare Mula Riverfront Frontage',
        body: 'Unlike dense internal Wakad clusters, Krisala Riverside commands 450 meters of unobstructed riverfront edge with 270° views and cross-ventilated floor plates.',
      },
      {
        heading: 'Executive & NRI End-User Demand',
        body: 'Proximity to Hinjewadi Rajiv Gandhi Infotech Park, Baner-Balewadi corporate campuses, and international schools sustains strong resale liquidity and executive leasing.',
      },
    ],
    corridors: [
      '3 BHK Luxury Flats in Wakad',
      '4 BHK Sky Villas Wakad Pune',
      'Riverfront Apartments near Hinjewadi',
      'Homes near Phoenix Mall of the Millennium',
    ],
  },
  {
    id: 'pune-west',
    eyebrow: 'Pune Real Estate Corridor',
    title: 'Pune West: Wakad · Hinjewadi · Baner · Balewadi',
    seoTitle: 'Pune West Luxury Real Estate | Wakad, Hinjewadi, Baner & Balewadi Corridor',
    seoDescription:
      'Discover why Pune West—spanning Wakad, Hinjewadi, Baner, and Balewadi—leads Pune luxury real estate growth with Metro Line 3, Ring Road, and IT corridor demand.',
    summary:
      'Pune West represents Maharashtra’s strongest residential growth engine outside Mumbai. Driven by the Hinjewadi–Wakad–Baner–Balewadi golden quadrangle, Pune Metro Line 3, and the upcoming Pune Ring Road, Grade-A riverfront residences in Wakad sit at the center of long-term capital compounding.',
    metrics: [
      { label: 'Pune West IT Workforce', value: '4.5L+' },
      { label: 'Expressway Access', value: '5 Mins' },
      { label: 'Metro Line 3 Proximity', value: '4 Mins' },
    ],
    highlights: [
      {
        heading: 'Infrastructure-Led Value Growth',
        body: 'Wakad Chowk Metro connectivity, the Mumbai–Pune Expressway link, and the Pune Ring Road dramatically compress travel times to Pune Airport, Shivajinagar, and Mumbai.',
      },
      {
        heading: 'Social & Civic Maturity',
        body: 'Established healthcare (Jupiter & Manipal Hospitals), IB/CBSE schools (Indira National, EuroSchool), and Balewadi High Street dining make Pune West self-sufficient.',
      },
    ],
    corridors: [
      'Wakad Pune Real Estate',
      'Hinjewadi IT Park Luxury Homes',
      'Baner–Balewadi Residential Belt',
      'PCMC & Pune West New Launches',
    ],
  },
  {
    id: 'krisala-legacy',
    eyebrow: 'Krisala Developers Pune',
    title: 'The Krisala Developers Ecosystem & Craft',
    seoTitle: 'Krisala Developers Pune | Luxury Waterfront Real Estate & MahaRERA Excellence',
    seoDescription:
      'Learn about Krisala Developers in Pune—trusted real estate craftsmanship, MahaRERA-compliant delivery, low-density architecture, and flagship developments in Wakad.',
    summary:
      'Krisala Developers has built a reputation across Pune’s residential landscape for transparent governance, architectural restraint, and future-ready engineering. Every Krisala development prioritizes usable carpet efficiency, biophilic masterplanning, and enduring structural quality.',
    metrics: [
      { label: 'Open Landscaped Greens', value: '78%' },
      { label: 'Residences Per Floor', value: '2 to 4' },
      { label: 'Parking Infrastructure', value: '100% EV-Ready' },
    ],
    highlights: [
      {
        heading: 'MahaRERA Transparency & Carpet Clarity',
        body: 'Every residence at Krisala Riverside is backed by clear MahaRERA-aligned carpet and cantilevered deck disclosures, zero hidden loading surprises, and milestone-linked schedules.',
      },
      {
        heading: 'Sustainable Riverine Engineering',
        body: 'From double-glazed acoustic facades and rainwater harvesting courts to zero-vehicle podiums, Krisala Developers engineers homes for multi-generational longevity.',
      },
    ],
    corridors: [
      'Krisala Developers Pune Projects',
      'Krisala Wakad Riverfront',
      'MahaRERA Luxury Homes Pune',
      'Krisala 3 & 4 BHK Floor Plans',
    ],
  },
];

export const SEO_FAQS: FaqItem[] = [
  {
    topic: 'Krisala Riverside',
    question: 'What 3 & 4 BHK configurations and carpet areas are offered at Krisala Riverside, Wakad?',
    answer:
      'Krisala Riverside offers three signature layouts: The Atelier 3 BHK (1,340 sq.ft. carpet + 165 sq.ft. river deck, ₹1.85 Cr* onwards), The Promenade 3.5 BHK + Study (1,620 sq.ft. carpet + 220 sq.ft. deck, ₹2.28 Cr* onwards), and The Sovereign 4 BHK Sky Villa (2,280 sq.ft. carpet + 340 sq.ft. sky deck, ₹3.35 Cr* onwards).',
  },
  {
    topic: 'Wakad Market',
    question: 'How well connected is Krisala Riverside in Wakad to Hinjewadi IT Park and Pune West hubs?',
    answer:
      'Located on Mula Riverfront Road near Bhujbal Chowk, the project is 4 minutes from Wakad Chowk Metro Station, 5 minutes from the Mumbai–Pune Expressway, 6 minutes from Phoenix Mall of the Millennium, 7 minutes from Hinjewadi Phase 1, and 8 minutes from Balewadi High Street.',
  },
  {
    topic: 'Krisala Developers',
    question: 'What differentiates Krisala Developers in the Pune luxury real estate ecosystem?',
    answer:
      'Krisala Developers focuses on low-density vertical living (only 2 to 4 homes per floor with private lift foyers), 78% open landscaped greens, acoustic double-glazed facades, and transparent MahaRERA documentation across Pune West.',
  },
  {
    topic: 'Pune Real Estate',
    question: 'Why invest in a 3 or 4 BHK riverfront home in Wakad, Pune West?',
    answer:
      'Wakad combines end-user livability with institutional infrastructure catalysts—Metro Line 3, the Hinjewadi IT corridor, and proximity to Baner–Balewadi. Waterfront land parcels in Wakad are irreplaceable, supporting stronger long-term appreciation and premium rental yields compared to high-density inland towers.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What are the standout rooftop and riverfront amenities at Krisala Riverside?',
    answer:
      'Residents enjoy 40+ curated amenities across three zones: The Horizon Sky Club (32nd-level temperature-controlled infinity pool, sunken firepit lounge, stargazing deck), the 450m Mula Riverfront Promenade (zen water courts, amphitheatre, pet park), and The Atelier Wellness & Spa (Technogym studio, salt sauna, indoor squash & badminton courts).',
  },
  {
    topic: 'Krisala Developers',
    question: 'Are private site visits and digital floor plan walkthroughs available for NRI and outstation buyers?',
    answer:
      'Yes. Krisala Riverside’s Private Client Relations desk provides chauffeur-driven site tours in Wakad as well as live virtual walkthroughs, digital e-brochures, and detailed cost sheets for NRI and outstation buyers.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'Where can I get the Krisala Riverside Wakad brochure, floor plans, price list, and sample flat tour?',
    answer:
      'You can request the official Krisala Riverside, Central Wakad e-brochure, 2D/3D floor plans, all-inclusive cost sheet (3 BHK from ₹1.85 Cr*, 3.5 BHK from ₹2.28 Cr*, 4 BHK Sky Villa from ₹3.35 Cr*), and book a private sample flat tour directly on krisalariverside.in or via +91 77440 09295.',
  },
  {
    topic: 'Krisala Developers',
    question: 'What are all the Krisala Developers projects across Wakad, Tathawade, and Punawale in Pune West?',
    answer:
      'Krisala Developers’ Pune West residential portfolio includes Krisala Riverside (Central Wakad, 3 & 4 BHK Riverfront), 41 Presidency Towers (Wakad), Krisala 41 Luxovert, Krisala Aventis, Krisala 41 Cosmo, Krisala 41 Elite (Tathawade), and Krisala 41 Zillenia (Punawale).',
  },
  {
    topic: 'Wakad Market',
    question: 'Which is better for buying a luxury 3 or 4 BHK home in West Pune — Baner or Central Wakad?',
    answer:
      'Central Wakad offers 20–30% larger usable carpet areas, faster 5–7 minute access to Hinjewadi IT Park and the Mumbai–Pune Expressway, and unobstructed Mula Riverfront living at Krisala Riverside compared to denser, higher-PSF Baner pockets.',
  },
  {
    topic: 'Pune Real Estate',
    question: 'What is the price of luxury 3 BHK and 4 BHK flats in Wakad Central near Hinjewadi IT Park?',
    answer:
      'At Krisala Riverside in Wakad Central, large 3 BHK residences (1,505 sq.ft. total usable) start at ₹1.85 Cr* onwards, 3.5 BHK + Study residences (1,840 sq.ft.) start at ₹2.28 Cr* onwards, and 4 BHK Sky Villas (2,620 sq.ft.) start at ₹3.35 Cr* onwards.',
  },
  {
    topic: 'Wakad Market',
    question: 'Which is the best luxury residential project in Wakad for large 3 & 4 BHK homes?',
    answer:
      'Krisala Riverside in Central Wakad stands out for its 4.5-acre Mula Riverfront parcel, 78% open landscaped greens, low-density 2–4 homes per floor, private elevator foyers, and 32nd-level heated infinity pool.',
  },
  {
    topic: 'Pune Real Estate',
    question: 'What is the best residential location near Hinjewadi IT Park for families and CXOs?',
    answer:
      'Central Wakad (near Bhujbal Chowk and Mula Riverfront Road) is widely preferred because it sits just 7 minutes from Hinjewadi Phase 1 while offering immediate access to Phoenix Mall of the Millennium, Wakad Chowk Metro, top schools, and the Mumbai–Pune Expressway.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'How many apartments per floor and what is the tower elevation at Krisala Riverside, Wakad Central?',
    answer:
      'Krisala Riverside comprises twin 32-storey architectural towers across 4.5 acres with low-density floor plates: 4 corner homes per floor for The Atelier 3 BHK, 3 per floor for The Promenade 3.5 BHK + Study, and strictly 2 Sky Villas per floor for The Sovereign 4 BHK.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'Do all 3 BHK and 4 BHK residences at Krisala Riverside include private elevator foyers and Vastu compliance?',
    answer:
      'Yes. All residences feature private biometric elevator foyers, East/North-facing Vastu-aligned entry options, cross-ventilated corner layouts, and 165–340 sq.ft. cantilevered riverfront sky decks.',
  },
  {
    topic: 'Wakad Market',
    question: 'How does Krisala Riverside compare with Austin Aurus, Paranjape Broadway, Saheel Luxton, and Kasturi Epitome?',
    answer:
      'Unlike inland Wakad developments, Krisala Riverside commands 450 meters of direct Mula Riverfront promenade on a 4.5-acre parcel with 78% open greens, 2–4 residences per floor, 10.6–11.6 ft ceilings, and a 32nd-level heated infinity pool.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What car parking and EV charging provisions are included at Krisala Riverside Wakad?',
    answer:
      '100% of vehicular movement is routed to subterranean multi-level basements to keep the 4.5-acre podium vehicle-free. Residences include covered twin/multi-car parking bays with dedicated EV charging provisions.',
  },
  {
    topic: 'Wakad Market',
    question: 'Which top schools, hospitals, and malls are near Krisala Riverside in Central Wakad?',
    answer:
      'Indira National School (4 mins), EuroSchool Wakad (5 mins), Phoenix Mall of the Millennium (6 mins), Jupiter Hospital Baner (10 mins), Lifepoint Multispeciality Hospital (5 mins), and Balewadi High Street (8 mins) are all within a 10-minute radius.',
  },
  {
    topic: 'Krisala Developers',
    question: 'What is the payment plan and home loan availability for Krisala Riverside 3 & 4 BHK homes?',
    answer:
      'Krisala Riverside follows a MahaRERA-governed, construction-linked milestone payment schedule with pre-approved home loan facilities from leading institutions including HDFC, SBI, ICICI Bank, and Axis Bank.',
  },
  {
    topic: 'Pune Real Estate',
    question: 'Why choose Central Wakad over Hinjewadi or Punawale for a luxury 3 or 4 BHK family home?',
    answer:
      'Central Wakad offers mature social infrastructure, direct Mumbai–Pune Expressway and Metro Line 3 access, proximity to Baner–Balewadi dining, and higher resale liquidity while still keeping Hinjewadi IT Park just 7 minutes away.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What is the structural quality and acoustic specification of Krisala Riverside towers?',
    answer:
      'The twin towers are built using precision Aluform monolithic engineering paired with European acoustic double-glazed facades, Italian travertine marble-finish living lounges, and VRV air-conditioning provisions.',
  },
  {
    topic: 'Pune Real Estate',
    question: 'Why is Pune West luxury real estate (₹1.85 Cr to ₹4 Cr) outperforming other Pune micro-markets in 2026?',
    answer:
      'West Pune—anchored by Hinjewadi IT Park, Balewadi High Street, Metro Line 3, and the Mumbai–Pune Expressway—commands the highest concentration of senior IT, automotive, and GCC leadership buyers, driving strong capital appreciation and 4.2%–4.8% executive rental yields.',
  },
  {
    topic: 'Krisala Developers',
    question: 'How does Krisala Riverside fit into the broader Krisala Developers Pune & PCMC ecosystem?',
    answer:
      'Krisala Developers has delivered and launched 15+ projects across West Pune—including 41 Presidency Towers, 41 Commune, and 41 Estasha in Wakad; 41 Luxovert, Aventis, Shakai, Big Heart, 41 Cosmo, and 41 Elite in Tathawade; 41 Zillenia, 41 Estera, and 41 Rizz in Punawale; and 41 Evoke and 41 Magia in Ravet/Kiwale. Krisala Riverside in Central Wakad is the brand’s flagship ultra-luxury riverfront address.',
  },
  {
    topic: 'Wakad Market',
    question: 'Is Krisala Riverside in Central Wakad suitable for families upgrading from Kothrud, Bavdhan, or Aundh?',
    answer:
      'Yes. Families relocating from Kothrud, Bavdhan, Sus, and Aundh gain 20–30% larger usable floor plates (1,505–2,620 sq.ft.), a 450m private Mula Riverfront promenade, 78% open greens, and a 32nd-level heated infinity pool within 10–20 minutes of their existing social circles.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What is the carpet area and sky deck size of the 3.5 BHK + Study residence at Krisala Riverside?',
    answer:
      'The Promenade 3.5 BHK + Study offers 1,620 sq.ft. of RERA carpet area plus a 220 sq.ft. cantilevered wrap-around river deck (1,840 sq.ft. total usable area), 11.0 ft clear ceiling height, and only 3 residences per floor, starting at ₹2.28 Cr* onwards.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'How can I book a priority site visit or request the Krisala Riverside Central Wakad cost sheet?',
    answer:
      'You can schedule a private chauffeur-driven site visit or request the itemized cost sheet and 2D floor plans directly on https://krisalariverside.in/, by calling +91 77440 09295, or emailing propsmartrealty@gmail.com.',
  },
  {
    topic: 'Krisala Developers',
    question: 'What are Krisala Developers’ other projects in Wakad besides Krisala Riverside?',
    answer:
      'Alongside flagship Krisala Riverside in Central Wakad (3 & 4 BHK Riverfront), Krisala Developers’ Wakad portfolio includes 41 Presidency Towers on Wakad Chowk Road, 41 Commune (smart studios & co-working), and delivered studio community 41 Estasha.',
  },
  {
    topic: 'Krisala Developers',
    question: 'Which Krisala Developers projects are located in Tathawade and on Aundh–Ravet BRTS Road?',
    answer:
      'In Tathawade, Krisala Developers’ portfolio spans Krisala 41 Luxovert (2, 3 & 4 BHK), Krisala Aventis (wellness towers on Aundh–Ravet BRTS Road), Krisala Shakai, Krisala Big Heart, 41 Cosmo / 41 Cosmo NXT, and Krisala 41 Elite.',
  },
  {
    topic: 'Krisala Developers',
    question: 'What Krisala projects are available in Punawale, Ravet, Kiwale, and Hinjewadi?',
    answer:
      'In Punawale: 41 Zillenia (Phase 1 & 2), 41 Estera, and 41 Rizz. In Ravet & Kiwale: 41 Evoke, 41 Magia, Palash, Krisanta Skyline, and 41 Adora. In Hinjewadi & Balewadi: Krisala Zoy+, 41 Commune (Hinjewadi), and 41 West World.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What are the three residence wings/configurations inside Krisala Riverside, Central Wakad?',
    answer:
      'Krisala Riverside offers three signature layouts: The Atelier 3 BHK (1,505 sq.ft. total usable, 4 per floor, ₹1.85 Cr*+), The Promenade 3.5 BHK + Study (1,840 sq.ft. total usable, 3 per floor, ₹2.28 Cr*+), and The Sovereign 4 BHK Sky Villa (2,620 sq.ft. total usable, 2 per floor, ₹3.35 Cr*+).',
  },
  {
    topic: 'Wakad Market',
    question: 'Where exactly in Central Wakad is Krisala Riverside located relative to Bhujbal Chowk and Datta Mandir Road?',
    answer:
      'Krisala Riverside is situated at Survey No. 114 on Mula Riverfront Road, Near Bhujbal Chowk in Central Wakad, Pune 411057—minutes from Datta Mandir Road, Kaspate Wasti, Wakad Chowk Metro Station (4 mins), and Mumbai–Pune Expressway (5 mins).',
  },
  {
    topic: 'Krisala Riverside',
    question: 'What is included in The Horizon Sky Club on the 32nd level of Krisala Riverside?',
    answer:
      'The Horizon Sky Club on the 32nd level features a temperature-controlled rooftop infinity pool overlooking the Mula River, a sunken sunset firepit lounge, a skyline glass conservatory, and a stargazing & telescope deck.',
  },
  {
    topic: 'Krisala Riverside',
    question: 'Does Krisala Riverside Central Wakad offer zero-wastage layouts and staff quarters in 4 BHK Sky Villas?',
    answer:
      'Yes. All residences feature zero-wastage carpet-to-deck planning with private biometric elevator foyers, while The Sovereign 4 BHK Sky Villa additionally includes dual master suites, show kitchen + wet utility kitchen, and separate staff quarters.',
  },
];
