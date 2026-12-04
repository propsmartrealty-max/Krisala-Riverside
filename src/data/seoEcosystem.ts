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
];
