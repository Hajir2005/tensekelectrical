import { Award, Building2, Clock, Mail, Phone, Users } from "lucide-react";

const infoCards = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Need immediate assistance? Call us today!",
    detail: "0473 019 818",
  },
  {
    icon: Clock,
    title: "24/7 Service",
    description: "Emergency callouts for prompt service. Always Available",
    detail: null,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Solve any issue you have? reach out to our email",
    detail: "info@tensekelectrical.com.au",
  },
] as const;

const trustBadges = [
  { icon: Building2, label: "Commercial & Industrial" },
  { icon: Award, label: "Safety Day Records" },
  { icon: Users, label: "Refer a friend & receive $50 off" },
] as const;

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-charcoal">
      {/* Background hero image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-electrician.webp"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/90 via-charcoal/80 to-charcoal/90" />
      </div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 pattern-lines" aria-hidden="true" />

      {/* Hero content */}
      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-32 sm:px-6 sm:pt-32 sm:pb-40 lg:px-8 lg:pt-40 lg:pb-48">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-3">
            <span className="inline-block text-gold font-semibold text-sm tracking-widest mb-4 uppercase">
              Fully Licensed & Certified Electricians
            </span>

            <h1 className="font-heading text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1]">
              Your Trusted <span className="text-gold">Electrical Experts</span>{" "}
              in Melbourne
            </h1>

            <p className="mt-6 max-w-xl text-lg text-white/60 leading-relaxed">
              Professional, reliable electrical services for residential and
              commercial properties. Available 24/7 for emergency callouts.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center bg-gold px-8 py-4 text-base font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/25 focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal focus:outline-none"
              >
                Request a Quote
              </a>
              <a
                href="tel:0473019818"
                className="inline-flex items-center border-2 border-white/30 px-8 py-4 text-base font-semibold text-white rounded-sm transition-all duration-300 hover:border-white/60 hover:bg-white/5 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-charcoal focus:outline-none"
              >
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center gap-6 sm:gap-8">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 text-sm text-white/40"
                >
                  <badge.icon
                    className="h-5 w-5 text-gold/60"
                    aria-hidden="true"
                  />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Quote box */}
          <div className="lg:col-span-2 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-8 rounded-sm">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white">
                  Book in for a Quote!
                </h2>
                <p className="mt-2 text-gold text-sm font-semibold tracking-wide">
                  Ask about our free electrical inspections
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center bg-gold px-8 py-3.5 text-sm font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/25"
                >
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Info cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:mt-20 sm:grid-cols-3 lg:translate-y-12">
          {infoCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-sm p-6 text-center shadow-lg shadow-black/8 transition-all duration-300 hover:shadow-xl hover:shadow-black/12 hover:-translate-y-1 sm:p-8"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
                <card.icon className="h-7 w-7 text-gold" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-bold text-charcoal">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-charcoal/50">
                {card.description}
              </p>
              {card.detail && (
                <p className="mt-3 font-semibold text-gold">{card.detail}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
