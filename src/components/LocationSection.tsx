import { useState } from 'react';
import { MapPin, Clock, Navigation, ExternalLink } from 'lucide-react';
import { CONNECTIVITY_ITEMS, type ConnectivityItem } from '../data/projectData';

const CATEGORIES: Array<'All' | ConnectivityItem['category']> = [
  'All',
  'IT & Business',
  'Transit & Highways',
  'Retail & Dining',
  'Schools & Care',
];

export function LocationSection() {
  const [filter, setFilter] = useState<'All' | ConnectivityItem['category']>('All');

  const filtered =
    filter === 'All'
      ? CONNECTIVITY_ITEMS
      : CONNECTIVITY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="location" className="py-24 lg:py-32 bg-[#F7F5F0] text-[#0E1619]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#5D6B68] font-semibold">
                Wakad · Pune West
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1]">
              Connected to Everything. Removed from the Noise.
            </h2>

            <p className="text-base text-[#3D494C] font-light leading-relaxed">
              Positioned along the tranquil Mula River bend in Wakad, Krisala Riverside places
              you 7 minutes from Hinjewadi IT Park and 5 minutes from the Mumbai–Pune Expressway
              while insulating your home in riverside calm.
            </p>

            {/* Riverfront Address Card */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2DDD3] space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C5A059] font-semibold">
                <Navigation className="w-4 h-4" />
                Experience Center Address
              </div>
              <p className="text-sm text-[#0E1619] font-medium leading-relaxed">
                Krisala Riverside, Survey No. 114, Mula Riverfront Road, Near Bhujbal Chowk,
                Wakad, Pune — 411057
              </p>
              <p className="text-xs text-[#5D6B68]">
                Private valet parking &amp; chauffeur-driven site tour available daily (10 AM – 7 PM).
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=18.5987,73.7688"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E1619] text-white text-xs font-medium hover:bg-[#152125] transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 text-[#DEC185]" />
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Hinjewadi+Phase+1+Pune&destination=18.5987,73.7688"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7F5F0] border border-[#E2DDD3] text-[#0E1619] text-xs font-medium hover:border-[#C5A059] transition-colors"
                >
                  Route from Hinjewadi
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Filterable Connectivity Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    filter === cat
                      ? 'bg-[#0E1619] text-white border-[#0E1619]'
                      : 'bg-white text-[#5D6B68] border-[#E2DDD3] hover:border-[#C5A059]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((item) => (
                <div
                  key={item.place}
                  className="p-5 rounded-2xl bg-white border border-[#E2DDD3] hover:border-[#C5A059] transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#855F18] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl text-[#0E1619] mt-1 leading-snug">
                      {item.place}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#E2DDD3]/70 text-xs text-[#5D6B68]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E1619]">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      {item.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#5D6B68]" />
                      {item.distance}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
