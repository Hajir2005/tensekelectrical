import { ShieldCheck, Star } from "lucide-react";

const featureBadges = [
  { icon: ShieldCheck, label: "Licensed Experts" },
  { icon: Star, label: "Quality Materials" },
] as const;

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column - text content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Melbourne's Premier Electrical Service
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              With over 10 years of experience, Tensek Electrical has been
              providing top-quality electrical services to residential and
              commercial clients throughout Melbourne.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Our team of licensed professionals is committed to excellence,
              safety, and customer satisfaction on every project we undertake.
            </p>

            {/* Feature badges */}
            <div className="mt-8 flex flex-wrap gap-4">
              {featureBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700"
                >
                  <badge.icon
                    className="h-5 w-5 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - images */}
          <div className="relative mx-auto h-80 w-full max-w-lg sm:h-96 lg:h-[28rem]">
            {/* Background image - modern kitchen */}
            <img
              src="/images/about-kitchen.webp"
              alt="Modern kitchen interior with professional electrical installations"
              className="absolute top-0 right-0 h-64 w-4/5 rounded-2xl object-cover shadow-lg sm:h-72"
            />

            {/* Foreground image - electrical panel */}
            <img
              src="/images/about-switchboard.webp"
              alt="Professional electrical panel installation"
              className="absolute bottom-0 left-0 h-64 w-4/5 rounded-2xl object-cover shadow-xl sm:h-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
