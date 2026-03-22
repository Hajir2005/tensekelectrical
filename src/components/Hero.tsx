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
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-slate-900"
    >
      {/* Background hero image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-electrician.webp"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/80 via-blue-950/70 to-slate-900/80" />
      </div>

      {/* Hero content */}
      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-32 sm:px-6 sm:pt-32 sm:pb-40 lg:px-8 lg:pt-40 lg:pb-48">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Trusted{" "}
            <span className="text-blue-400">Electrical Experts</span> in
            Melbourne
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100/80 sm:text-xl">
            Professional, reliable electrical services for residential and
            commercial properties. Available 24/7 for emergency callouts.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none"
            >
              Request a Quote
            </a>
            <a
              href="tel:0473019818"
              className="inline-flex items-center rounded-lg border-2 border-white/80 px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none"
            >
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              Call Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm text-blue-200/70"
              >
                <badge.icon
                  className="h-5 w-5 text-blue-400"
                  aria-hidden="true"
                />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Info cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:mt-20 sm:grid-cols-3 lg:translate-y-12">
          {infoCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 text-center shadow-lg transition-shadow duration-200 hover:shadow-xl sm:p-8"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                <card.icon
                  className="h-7 w-7 text-blue-600"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{card.description}</p>
              {card.detail && (
                <p className="mt-3 font-semibold text-blue-600">
                  {card.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
