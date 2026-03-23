import { CheckCircle, ClipboardList, Zap } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Get a Quick Quote",
    description:
      "Give us a call or fill out our quote form and we'll get back to you ASAP!",
    detail: "Call — 0473 019 818",
    icon: ClipboardList,
  },
  {
    number: "2",
    title: "Get Scheduled",
    description:
      "We make scheduling easy. You'll be able to pick a time that works for you. Your time is valuable — we get it!",
    detail: null,
    icon: Zap,
  },
  {
    number: "3",
    title: "Job All Done",
    description:
      "Sit back and relax! The job is expertly done and left neat and tidy. We'll get your feedback to ensure you're happy!",
    detail: null,
    icon: CheckCircle,
  },
] as const;

export function Process() {
  return (
    <section className="bg-surface py-16 md:py-24 pattern-dots">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest text-gold uppercase">
            How It Works
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-charcoal gold-underline-center">
            Booking is as Easy as 1-2-3
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-white border border-warm-border rounded-sm p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-black/8 hover:-translate-y-1"
            >
              {/* Number badge */}
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold">
                <span className="font-heading text-2xl font-bold text-white">
                  {step.number}
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-charcoal">
                {step.title}
              </h3>
              <p className="mt-3 text-charcoal/50 leading-relaxed">
                {step.description}
              </p>
              {step.detail ? (
                <p className="mt-3 font-semibold text-gold text-sm">
                  {step.detail}
                </p>
              ) : null}
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-16 bg-charcoal rounded-sm p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Zap className="h-10 w-10 text-gold shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Get a Fast Call Back
              </h3>
              <p className="text-gold text-sm font-semibold mt-1">
                Get an Electrician Today
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-gold px-8 py-3.5 font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/25"
            >
              Contact Us
            </a>
            <a
              href="tel:0473019818"
              className="inline-flex items-center justify-center border-2 border-white/30 px-8 py-3.5 font-semibold text-white rounded-sm transition-all duration-300 hover:border-white/60 hover:bg-white/5"
            >
              0473 019 818
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
