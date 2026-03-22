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
    <article className="group bg-white border border-gray-200 rounded-xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-electric-blue">
      <div
        role="img"
        className="w-14 h-14 rounded-lg bg-electric-blue flex items-center justify-center mb-5"
        aria-label={`${title} icon`}
      >
        <Icon className="w-7 h-7 text-white" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-surface py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-wide text-electric-blue font-semibold">
            What We Offer
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Our Professional Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive electrical solutions for your home and business
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg mb-6">
            Need a service not listed? Contact us for a custom solution.
          </p>
          <a
            href="#contact"
            className="inline-block bg-electric-blue text-white font-semibold px-8 py-3 rounded-lg hover:bg-electric-blue-light transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
