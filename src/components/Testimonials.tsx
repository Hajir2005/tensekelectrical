import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "Mentone East",
    rating: 5,
    quote:
      "Tensek Electrical provided exceptional service when we needed urgent repairs. They arrived promptly and fixed the issue efficiently. The team was professional, courteous, and explained everything clearly. Highly recommend!",
  },
  {
    name: "Michael Chen",
    location: "Melbourne CBD",
    rating: 5,
    quote:
      "We've been using Tensek for all our commercial electrical needs. Their attention to detail and commitment to safety is outstanding. Always on time and within budget.",
  },
  {
    name: "Emma Williams",
    location: "Point Cook",
    rating: 5,
    quote:
      "Had an emergency late at night and Tensek was there within the hour. Fixed our switchboard issue quickly and professionally. Great communication throughout the process.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      className="flex gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }, (_, idx) => (
        <Star
          key={`star-${idx.toString()}`}
          className="h-5 w-5 fill-gold text-gold"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  name,
  location,
  rating,
  quote,
}: {
  name: string;
  location: string;
  rating: number;
  quote: string;
}) {
  return (
    <div className="bg-white border border-warm-border rounded-sm p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/8 hover:-translate-y-1">
      <Quote className="mb-4 h-8 w-8 text-gold/30" aria-hidden="true" />
      <StarRating rating={rating} />
      <p className="mt-4 text-charcoal/60 leading-relaxed">"{quote}"</p>
      <div className="mt-6 pt-4 border-t border-warm-border">
        <p className="font-heading font-bold text-charcoal">{name}</p>
        <p className="text-sm text-charcoal/40">{location}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with rating summary */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <span className="text-sm font-semibold tracking-widest text-gold uppercase">
              What Our Clients Say
            </span>
            <h2 className="mt-4 font-heading text-4xl font-extrabold text-charcoal md:text-5xl gold-underline">
              Customer Testimonials
            </h2>
            <p className="mt-8 max-w-xl text-charcoal/50">
              Don't just take our word for it. Here's what our satisfied
              customers have to say about our services.
            </p>
          </div>

          {/* Rating summary */}
          <div className="flex flex-col items-center bg-surface border border-warm-border rounded-sm px-8 py-6">
            <span className="font-heading text-lg font-bold text-charcoal">
              Excellent
            </span>
            <div className="flex gap-0.5 mt-2">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={`summary-star-${i.toString()}`}
                  className="h-6 w-6 fill-gold text-gold"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="mt-2 text-sm text-charcoal/40">
              Based on customer reviews
            </span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>

        <div
          className="mt-8 flex justify-center gap-2"
          role="tablist"
          aria-label="Testimonial indicators"
        >
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              role="tab"
              aria-selected={index === 0}
              aria-label={`Testimonial ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === 0
                  ? "w-8 bg-gold"
                  : "w-2 bg-charcoal/10 hover:bg-charcoal/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
