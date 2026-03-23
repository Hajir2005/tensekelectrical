import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Camera,
  LayoutGrid,
  Lightbulb,
  Plug,
  Shield,
  Sun,
  ToggleLeft,
  Zap,
} from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: "Safety Inspections",
    description:
      "Comprehensive electrical safety inspections and testing to ensure your property meets all safety standards.",
    icon: Shield,
  },
  {
    title: "Lighting Installation",
    description:
      "Professional installation of all types of lighting systems for homes and businesses.",
    icon: Lightbulb,
  },
  {
    title: "Downlights",
    description:
      "Modern LED downlight installations for clean, efficient lighting throughout your property.",
    icon: Sun,
  },
  {
    title: "Switchboard Upgrades",
    description:
      "Modern switchboard installations and upgrades to improve safety and electrical capacity.",
    icon: LayoutGrid,
  },
  {
    title: "Switches",
    description:
      "Installation and replacement of light switches, dimmers, and smart control systems.",
    icon: ToggleLeft,
  },
  {
    title: "Powerpoints (GPO)",
    description:
      "Installation of new powerpoints and general power outlets for convenient electrical access.",
    icon: Plug,
  },
  {
    title: "CCTV Systems",
    description:
      "Professional CCTV camera installation for security and peace of mind.",
    icon: Camera,
  },
  {
    title: "Alarm Systems",
    description:
      "Installation and maintenance of alarm systems to protect your property.",
    icon: Bell,
  },
  {
    title: "Emergency Repairs",
    description: "24/7 emergency electrical repair services for urgent issues.",
    icon: Zap,
  },
];

function ServiceCard({ title, description, icon: Icon }: Service) {
  return (
    <article className="group relative bg-white border border-warm-border rounded-sm p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/8 hover:border-gold/30 overflow-hidden">
      {/* Gold top accent on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div
        role="img"
        className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-gold/15"
        aria-label={`${title} icon`}
      >
        <Icon className="w-7 h-7 text-gold" aria-hidden="true" />
      </div>
      <h3 className="font-heading text-xl font-bold text-charcoal mb-3">
        {title}
      </h3>
      <p className="text-charcoal/50 leading-relaxed">{description}</p>
    </article>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="bg-surface py-20 px-4 sm:px-6 lg:px-8 pattern-dots"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm tracking-widest text-gold font-semibold uppercase">
            What We Offer
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-charcoal gold-underline-center">
            Our Professional Services
          </h2>
          <p className="mt-8 text-lg text-charcoal/50 max-w-2xl mx-auto">
            Comprehensive electrical solutions for your home and business
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-charcoal/50 text-lg mb-6">
            Need a service not listed? Contact us for a custom solution.
          </p>
          <a
            href="#contact"
            className="inline-block bg-gold text-white font-semibold px-8 py-3.5 rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
