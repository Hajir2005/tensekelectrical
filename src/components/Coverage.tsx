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
      <h3 className="mb-4 border-l-4 border-[#2563eb] pl-3 text-lg font-bold text-gray-900">
        {title}
      </h3>
      <ul className="space-y-2">
        {suburbs.map((suburb) => (
          <li
            key={suburb}
            className="cursor-default py-1 pl-3 text-gray-600 transition-colors hover:text-blue-600"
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
    <section id="coverage" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Our Service Areas
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Areas We Serve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Providing quality electrical service throughout Melbourne and
            surrounding suburbs.
          </p>
        </div>

        {/* Map Placeholder */}
        <div className="mx-auto mb-16 max-w-lg">
          <div className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-gray-100 px-8 py-16 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-blue-500">
              <MapIcon className="h-6 w-6" aria-hidden="true" />
              <Navigation className="h-5 w-5" aria-hidden="true" />
            </div>
            <MapPin
              className="mb-3 h-12 w-12 text-blue-600"
              aria-hidden="true"
            />
            <p className="text-lg font-semibold text-gray-800">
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
          <p className="text-gray-600">
            Don't see your area? Contact us to check if we service your
            location.
          </p>
          <a
            href="#contact"
            className="mt-2 inline-block font-semibold text-blue-600 transition-colors hover:text-blue-800"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
