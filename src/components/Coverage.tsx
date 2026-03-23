import { Map as MapIcon, MapPin, Navigation } from "lucide-react";

const westernSuburbs = [
  "Mentone South",
  "Altona Meadows",
  "Point Cook",
  "Tarneit",
  "Hoppers Crossing",
];

const innerSuburbs = [
  "Melbourne CBD",
  "Docklands",
  "South Yarra",
  "Richmond",
  "St Kilda",
];

const northernSuburbs = [
  "Brunswick",
  "Essendon",
  "Footscray",
  "Yarraville",
  "Sunshine",
];

function SuburbColumn({
  title,
  suburbs,
}: {
  title: string;
  suburbs: string[];
}) {
  return (
    <div>
      <h3 className="mb-4 border-l-2 border-gold pl-4 font-heading text-lg font-bold text-charcoal">
        {title}
      </h3>
      <ul className="space-y-2">
        {suburbs.map((suburb) => (
          <li
            key={suburb}
            className="cursor-default py-1.5 pl-4 text-charcoal/50 transition-colors hover:text-gold"
          >
            {suburb}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Coverage() {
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

        {/* Map Placeholder */}
        <div className="mx-auto mb-16 max-w-lg">
          <div className="flex flex-col items-center justify-center bg-white border border-warm-border rounded-sm px-8 py-16 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-gold/40">
              <MapIcon className="h-6 w-6" aria-hidden="true" />
              <Navigation className="h-5 w-5" aria-hidden="true" />
            </div>
            <MapPin className="mb-3 h-12 w-12 text-gold" aria-hidden="true" />
            <p className="font-heading text-lg font-bold text-charcoal">
              Melbourne Service Area
            </p>
          </div>
        </div>

        {/* Suburbs Grid */}
        <div className="mb-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <SuburbColumn title="Western Suburbs" suburbs={westernSuburbs} />
          <SuburbColumn title="Inner Suburbs" suburbs={innerSuburbs} />
          <SuburbColumn title="Northern Suburbs" suburbs={northernSuburbs} />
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
