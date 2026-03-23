import { MapPin } from "lucide-react";
import { useState } from "react";

interface SuburbInfo {
  name: string;
  lat: number;
  lng: number;
}

const suburbGroups = [
  {
    title: "Western Suburbs",
    suburbs: [
      { name: "Werribee South", lat: -37.9265, lng: 144.6941 },
      { name: "Altona Meadows", lat: -37.8833, lng: 144.7833 },
      { name: "Point Cook", lat: -37.9042, lng: 144.7472 },
      { name: "Tarneit", lat: -37.8292, lng: 144.6536 },
      { name: "Hoppers Crossing", lat: -37.8826, lng: 144.7003 },
    ] satisfies SuburbInfo[],
  },
  {
    title: "Inner Suburbs",
    suburbs: [
      { name: "Melbourne CBD", lat: -37.8136, lng: 144.9631 },
      { name: "Docklands", lat: -37.8153, lng: 144.9464 },
      { name: "South Yarra", lat: -37.8388, lng: 144.9914 },
      { name: "Richmond", lat: -37.8183, lng: 145.0 },
      { name: "St Kilda", lat: -37.8676, lng: 144.9809 },
    ] satisfies SuburbInfo[],
  },
  {
    title: "Northern Suburbs",
    suburbs: [
      { name: "Brunswick", lat: -37.7666, lng: 144.9601 },
      { name: "Essendon", lat: -37.7509, lng: 144.9167 },
      { name: "Footscray", lat: -37.7997, lng: 144.8994 },
      { name: "Yarraville", lat: -37.8167, lng: 144.8833 },
      { name: "Sunshine", lat: -37.7878, lng: 144.8325 },
    ] satisfies SuburbInfo[],
  },
] as const;

// Point Cook
const defaultSuburb: SuburbInfo = {
  name: "Point Cook",
  lat: -37.9042,
  lng: 144.7472,
};

function buildMapUrl(suburb: SuburbInfo): string {
  const q = encodeURIComponent(`${suburb.name}, VIC, Australia`);
  return `https://maps.google.com/maps?q=${q}&z=14&output=embed`;
}

function SuburbColumn({
  title,
  suburbs,
  selected,
  onSelect,
}: {
  title: string;
  suburbs: readonly SuburbInfo[];
  selected: string;
  onSelect: (suburb: SuburbInfo) => void;
}) {
  return (
    <div>
      <h3 className="mb-4 border-l-2 border-gold pl-4 font-heading text-lg font-bold text-charcoal">
        {title}
      </h3>
      <ul className="space-y-1">
        {suburbs.map((suburb) => {
          const isActive = suburb.name === selected;
          return (
            <li key={suburb.name}>
              <button
                type="button"
                onClick={() => onSelect(suburb)}
                className={`flex w-full items-center gap-2 rounded-sm px-4 py-2 text-left text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-gold/10 font-semibold text-gold"
                    : "text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal"
                }`}
              >
                {isActive ? (
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                ) : null}
                {suburb.name}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Coverage() {
  const [selected, setSelected] = useState<SuburbInfo>(defaultSuburb);

  return (
    <section
      id="coverage"
      className="bg-surface px-4 py-20 sm:px-6 lg:px-8 pattern-dots"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold tracking-widest text-gold uppercase">
            Our Service Areas
          </span>
          <h2 className="mt-4 font-heading text-4xl font-extrabold text-charcoal sm:text-5xl gold-underline-center">
            Areas We Serve
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-charcoal/50">
            Providing quality electrical service throughout Melbourne and
            surrounding suburbs.
          </p>
        </div>

        {/* Interactive Map */}
        <div className="mx-auto mb-12 max-w-4xl">
          <div className="overflow-hidden rounded-sm border border-warm-border bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full">
              <iframe
                title={`Map showing ${selected.name}`}
                src={buildMapUrl(selected)}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex items-center gap-2 border-t border-warm-border bg-charcoal/[0.02] px-4 py-2.5">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className="text-sm font-medium text-charcoal">
                {selected.name}
              </span>
              <span className="text-sm text-charcoal/40">
                — Click a suburb below to view on map
              </span>
            </div>
          </div>
        </div>

        {/* Suburbs Grid */}
        <div className="mb-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {suburbGroups.map((group) => (
            <SuburbColumn
              key={group.title}
              title={group.title}
              suburbs={group.suburbs}
              selected={selected.name}
              onSelect={setSelected}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-charcoal/50">
            Don't see your area? Contact us to check if we service your
            location.
          </p>
          <a
            href="#contact"
            className="mt-3 inline-block font-semibold text-gold transition-colors hover:text-gold-dark text-sm"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
