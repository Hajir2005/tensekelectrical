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
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              About Our Company
            </span>

            <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl gold-underline">
              Melbourne's Premier Electrical Service
            </h2>

            <p className="mt-10 text-lg leading-relaxed text-charcoal/60">
              With over 10 years of experience, Tensek Electrical has been
              providing top-quality electrical services to residential and
              commercial clients throughout Melbourne.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
              Our team of licensed professionals is committed to excellence,
              safety, and customer satisfaction on every project we undertake.
            </p>

            {/* Feature badges */}
            <div className="mt-8 flex flex-wrap gap-4">
              {featureBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/20 bg-gold/5 px-5 py-3 text-sm font-medium text-charcoal"
                >
                  <badge.icon
                    className="h-5 w-5 text-gold"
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
              className="absolute top-0 right-0 h-64 w-4/5 rounded-sm object-cover shadow-2xl shadow-black/10 sm:h-72"
            />

            {/* Foreground image - electrical panel */}
            <img
              src="/images/about-switchboard.webp"
              alt="Professional electrical panel installation"
              className="absolute bottom-0 left-0 h-64 w-4/5 rounded-sm object-cover shadow-2xl shadow-black/10 sm:h-72 ring-4 ring-white"
            />

            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 h-32 w-32 border border-gold/15 rounded-sm"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
