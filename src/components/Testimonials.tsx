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
      className="flex gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }, (_, idx) => (
        <Star
          key={`star-${idx.toString()}`}
          className="h-5 w-5 fill-amber-400 text-amber-400"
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
    <div className="rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
      <Quote className="mb-4 h-8 w-8 text-electric-blue" aria-hidden="true" />
      <StarRating rating={rating} />
      <p className="mt-4 italic text-gray-600">"{quote}"</p>
      <hr className="my-4 border-gray-200" />
      <p className="font-bold text-gray-900">{name}</p>
      <p className="text-sm text-gray-500">{location}</p>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface-alt py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-electric-blue">
            What Our Clients Say
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Customer Testimonials
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Don't just take our word for it. Here's what our satisfied customers
            have to say about our services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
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
              className={`h-3 w-3 rounded-full transition-colors ${
                index === 0
                  ? "bg-electric-blue"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
