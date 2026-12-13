export interface ResidencePlan {
  id: string;
  tag: string;
  name: string;
  subtitle: string;
  carpetArea: string;
  deckArea: string;
  totalArea: string;
  priceGuide: string;
  ceilingHeight: string;
  facing: string;
  highlights: string[];
  rooms: { label: string; dimensions: string }[];
  image: string;
}

export interface AmenityCategory {
  id: string;
  title: string;
  tagline: string;
  image: string;
  items: { name: string; detail: string }[];
}

export interface ConnectivityItem {
  category: 'IT & Business' | 'Transit & Highways' | 'Retail & Dining' | 'Schools & Care';
  place: string;
  time: string;
  distance: string;
}

export const HERO_STATS = [
  { value: '3 & 4 BHK', label: 'Sky & Riverfront Homes' },
  { value: '270°', label: 'Uninterrupted River Views' },
  { value: '78%', label: 'Open Landscaped Greens' },
  { value: '40+', label: 'Curated Waterfront Amenities' },
];

export const RESIDENCE_PLANS: ResidencePlan[] = [
  {
    id: '3bhk-grandeur',
    tag: 'Signature 3 BHK',
    name: 'The Atelier 3 BHK',
    subtitle: 'Corner cross-ventilated residence with cantilevered river deck',
    carpetArea: '1,340 sq.ft.',
    deckArea: '165 sq.ft.',
    totalArea: '1,505 sq.ft.',
    priceGuide: '₹1.85 Cr* Onwards',
    ceilingHeight: '10.6 ft Floor-to-Ceiling',
    facing: 'East / North-East Vastu Compliant',
    highlights: [
      'Private elevator foyer with biometric access',
      '18-ft wide living & dining opening to timber river deck',
      'Italian travertine flooring in living & master suite',
      'Walk-in wardrobe & dual-vanity master bath',
    ],
    rooms: [
      { label: 'Living & Dining Lounge', dimensions: "18'6\" × 13'0\"" },
      { label: 'Cantilevered River Deck', dimensions: "18'6\" × 8'10\"" },
      { label: 'Master River Suite', dimensions: "15'0\" × 12'6\"" },
      { label: 'Suite II (Guest)', dimensions: "13'0\" × 11'0\"" },
      { label: 'Suite III (Studio / Kids)', dimensions: "12'0\" × 10'6\"" },
      { label: 'Modular Chef Kitchen + Utility', dimensions: "12'6\" × 9'6\"" },
    ],
    image: '/images/living-riverview.webp',
  },
  {
    id: '3bhk-riverfront',
    tag: 'Riverfront 3 BHK + Study',
    name: 'The Promenade 3.5 BHK',
    subtitle: 'Expansive waterfront layout with dedicated home office & staff suite',
    carpetArea: '1,620 sq.ft.',
    deckArea: '220 sq.ft.',
    totalArea: '1,840 sq.ft.',
    priceGuide: '₹2.28 Cr* Onwards',
    ceilingHeight: '11.0 ft Floor-to-Ceiling',
    facing: 'Direct Mula Riverfront',
    highlights: [
      '270-degree panoramic glass facade overlooking the river',
      'Dedicated acoustic-insulated study / executive lounge',
      'Separate service entry & utility quarters',
      'Smart home automation for lighting, blinds & climate',
    ],
    rooms: [
      { label: 'Grand Living & Dining', dimensions: "22'0\" × 14'0\"" },
      { label: 'Wrap-Around River Deck', dimensions: "24'0\" × 9'2\"" },
      { label: 'Master Waterfront Suite', dimensions: "16'6\" × 13'0\"" },
      { label: 'Executive Study', dimensions: "10'6\" × 9'0\"" },
      { label: 'Bedroom II & III', dimensions: "13'6\" × 11'6\"" },
      { label: 'Gourmet Kitchen + Dry Balcony', dimensions: "13'6\" × 10'0\"" },
    ],
    image: '/images/hero-twilight.webp',
  },
  {
    id: '4bhk-sky-villa',
    tag: 'Limited Collection · 2 Per Floor',
    name: 'The Sovereign 4 BHK Sky Villa',
    subtitle: 'Palatial single-level residence crafted for generational luxury',
    carpetArea: '2,280 sq.ft.',
    deckArea: '340 sq.ft.',
    totalArea: '2,620 sq.ft.',
    priceGuide: '₹3.35 Cr* Onwards',
    ceilingHeight: '11.6 ft Clear Height',
    facing: 'Three-Side Open River & Sky',
    highlights: [
      'Private lift lobby opening into a formal art gallery foyer',
      '340 sq.ft. wrap-around sky deck with outdoor bar counter',
      'Two master suites with freestanding soaking tubs',
      'VRV air-conditioning & European acoustic double-glazing',
    ],
    rooms: [
      { label: 'Formal Living & Entertainment', dimensions: "26'0\" × 16'0\"" },
      { label: 'Sky Verandah Deck', dimensions: "34'0\" × 10'0\"" },
      { label: 'Primary Master Pavilion', dimensions: "18'6\" × 14'0\"" },
      { label: 'Junior Master Suite', dimensions: "15'0\" × 12'6\"" },
      { label: 'Suites III & IV', dimensions: "13'6\" × 12'0\"" },
      { label: 'Show Kitchen + Wet Kitchen', dimensions: "16'0\" × 11'0\"" },
    ],
    image: '/images/infinity-club.webp',
  },
];

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    id: 'sky-club',
    title: 'The Horizon Sky Club',
    tagline: '32nd-level rooftop sanctuary suspended above Wakad',
    image: '/images/infinity-club.webp',
    items: [
      { name: 'Temperature-Controlled Infinity Pool', detail: 'Heated lap & leisure pool overlooking the river bend' },
      { name: 'Sunken Sunset Firepit Lounge', detail: 'Private cabanas & curated evening seating' },
      { name: 'Skyline Glass Conservatory', detail: 'Private dining & celebration salon for 40 guests' },
      { name: 'Stargazing & Telescope Deck', detail: 'Acoustic-quiet rooftop observation terrace' },
    ],
  },
  {
    id: 'riverfront',
    title: 'Mula Riverfront Promenade',
    tagline: '450 meters of private landscaped waterfront',
    image: '/images/riverfront-promenade.webp',
    items: [
      { name: 'Elevated Stone Boardwalk', detail: 'Traffic-free morning jog & sunset stroll path' },
      { name: 'Zen Reflecting Water Courts', detail: 'Sculptural olive groves & meditation pavilions' },
      { name: 'Riverside Amphitheatre', detail: 'Intimate acoustic lawn for weekend recitals' },
      { name: 'Pet Park & Paw Spa', detail: 'Dedicated shaded agility lawn along the east edge' },
    ],
  },
  {
    id: 'wellness',
    title: 'The Atelier Wellness & Spa',
    tagline: 'Restorative rituals curated for mind & body',
    image: '/images/living-riverview.webp',
    items: [
      { name: 'Technogym Performance Studio', detail: 'AI-guided strength, cardio & pilates reformer zone' },
      { name: 'Hydrotherapy & Himalayan Salt Sauna', detail: 'Separate men’s & women’s thermal suites' },
      { name: 'Indoor Squash & Badminton Courts', detail: 'Pro-grade sprung maple hardwood flooring' },
      { name: 'Co-Working Glass Library', detail: 'Soundproof Zoom pods & artisanal espresso bar' },
    ],
  },
];

export const CONNECTIVITY_ITEMS: ConnectivityItem[] = [
  { category: 'IT & Business', place: 'Hinjewadi Rajiv Gandhi Infotech Park (Phase 1)', time: '7 mins', distance: '3.2 km' },
  { category: 'IT & Business', place: 'Baner–Balewadi Business Corridor', time: '9 mins', distance: '4.5 km' },
  { category: 'Transit & Highways', place: 'Mumbai–Pune Expressway (Wakad Entry)', time: '5 mins', distance: '2.1 km' },
  { category: 'Transit & Highways', place: 'Upcoming Wakad Chowk Metro Station', time: '4 mins', distance: '1.6 km' },
  { category: 'Retail & Dining', place: 'Phoenix Mall of the Millennium', time: '6 mins', distance: '2.4 km' },
  { category: 'Retail & Dining', place: 'Balewadi High Street Fine Dining', time: '8 mins', distance: '3.8 km' },
  { category: 'Schools & Care', place: 'Indira National School & EuroSchool Wakad', time: '5 mins', distance: '2.0 km' },
  { category: 'Schools & Care', place: 'Jupiter Hospital & Manipal Hospital Baner', time: '9 mins', distance: '4.6 km' },
];

export const ARCHITECTURAL_PILLARS = [
  {
    code: '01',
    title: 'Low-Density Verticality',
    desc: 'Only 2 to 4 residences per floor across twin sculpted towers, ensuring absolute privacy and zero shared walls.',
  },
  {
    code: '02',
    title: 'Biophilic Riverfront Edge',
    desc: '78% of the 4.5-acre estate is dedicated to native riverine flora, rainwater courts, and shaded pedestrian walkways.',
  },
  {
    code: '03',
    title: 'Acoustic & Thermal Craft',
    desc: 'Double-glazed low-E floor-to-ceiling glass, travertine stone lobbies, and concealed VRV climate engineering.',
  },
  {
    code: '04',
    title: 'Zero-Vehicle Podium',
    desc: '100% subterranean multi-level EV-ready parking keeps the entire ground plane serene, safe, and walkable.',
  },
];
