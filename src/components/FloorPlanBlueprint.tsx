import type { ResidencePlan } from '../data/projectData';

interface FloorPlanBlueprintProps {
  plan: ResidencePlan;
}

export function FloorPlanBlueprint({ plan }: FloorPlanBlueprintProps) {
  const is4Bhk = plan.id === '4bhk-sky-villa';
  const is35Bhk = plan.id === '3bhk-riverfront';

  return (
    <div className="relative w-full h-full bg-[#0E1619] text-white p-5 sm:p-7 flex flex-col justify-between select-none">
      {/* Top Blueprint Header */}
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#DEC185] font-mono">
            ARCHITECTURAL SCHEMATIC · NOT TO SCALE
          </span>
          <div className="font-serif text-lg sm:text-xl text-white mt-0.5">{plan.name}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.18em] text-white/55">North / River</div>
          <div className="text-xs font-mono text-[#DEC185]">↑ MULA RIVERFRONT</div>
        </div>
      </div>

      {/* SVG Architectural Floor Plan */}
      <svg
        viewBox="0 0 640 360"
        className="w-full h-auto my-3"
        role="img"
        aria-label={`2D architectural floor plan schematic for ${plan.name}`}
      >
        {/* Subtle Architectural Grid */}
        <defs>
          <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#bpGrid)" />

        {/* Outer Cantilevered River Deck */}
        <rect
          x="30"
          y="24"
          width="580"
          height="54"
          fill="rgba(197, 160, 89, 0.10)"
          stroke="#C5A059"
          strokeWidth="1.5"
          strokeDasharray="6 3"
        />
        <text x="320" y="55" textAnchor="middle" fill="#DEC185" fontSize="11" fontFamily="monospace" letterSpacing="2">
          {is4Bhk
            ? "WRAP-AROUND SKY VERANDAH DECK (34'0\" × 10'0\")"
            : is35Bhk
              ? "WRAP-AROUND RIVER DECK (24'0\" × 9'2\")"
              : "CANTILEVERED RIVER DECK (18'6\" × 8'10\")"}
        </text>

        {/* Main Floor Plate */}
        <rect x="30" y="78" width="580" height="248" fill="rgba(21, 33, 37, 0.85)" stroke="#FFFFFF" strokeWidth="2" />

        {/* Living & Dining Lounge */}
        <rect x="195" y="78" width="250" height="145" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="320" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
          LIVING &amp; DINING
        </text>
        <text x="320" y="160" textAnchor="middle" fill="#DEC185" fontSize="10" fontFamily="monospace">
          {plan.rooms[0]?.dimensions}
        </text>

        {/* Master Suite (Left Top) */}
        <rect x="30" y="78" width="165" height="145" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="112" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          MASTER SUITE
        </text>
        <text x="112" y="160" textAnchor="middle" fill="#DEC185" fontSize="10" fontFamily="monospace">
          {plan.rooms[2]?.dimensions}
        </text>

        {/* Suite II / Junior Master (Right Top) */}
        <rect x="445" y="78" width="165" height="145" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="527" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          {is4Bhk ? 'JUNIOR MASTER' : 'SUITE II'}
        </text>
        <text x="527" y="160" textAnchor="middle" fill="#DEC185" fontSize="10" fontFamily="monospace">
          {plan.rooms[3]?.dimensions}
        </text>

        {/* Bottom Left: Suite III / Study */}
        <rect x="30" y="223" width="165" height="103" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="112" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          {is4Bhk ? 'SUITE III & IV' : is35Bhk ? 'STUDY + SUITE III' : 'SUITE III'}
        </text>
        <text x="112" y="287" textAnchor="middle" fill="#DEC185" fontSize="10" fontFamily="monospace">
          {plan.rooms[4]?.dimensions}
        </text>

        {/* Bottom Center: Private Lift Foyer */}
        <rect x="195" y="223" width="250" height="103" fill="rgba(197,160,89,0.06)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="320" y="268" textAnchor="middle" fill="#DEC185" fontSize="11" fontWeight="600">
          PRIVATE ELEVATOR FOYER
        </text>
        <text x="320" y="285" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5" fontFamily="monospace">
          BIOMETRIC ACCESS · VASTU ENTRY
        </text>

        {/* Bottom Right: Gourmet Kitchen & Utility */}
        <rect x="445" y="223" width="165" height="103" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <text x="527" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          {is4Bhk ? 'SHOW + WET KITCHEN' : 'CHEF KITCHEN'}
        </text>
        <text x="527" y="287" textAnchor="middle" fill="#DEC185" fontSize="10" fontFamily="monospace">
          {plan.rooms[5]?.dimensions}
        </text>
      </svg>

      {/* Bottom Blueprint Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-white/70 font-mono">
        <span>CARPET: {plan.carpetArea}</span>
        <span>DECK: {plan.deckArea}</span>
        <span className="text-[#DEC185]">TOTAL: {plan.totalArea}</span>
      </div>
    </div>
  );
}
