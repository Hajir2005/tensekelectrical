import { Clock, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";

const serviceOptions = [
  "Electrical Repairs",
  "Safety Inspection",
  "Lighting Installation",
  "Switchboard Upgrade",
  "CCTV Installation",
  "Emergency Service",
  "Other",
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Thank you! We'll be in touch soon.");
  }

  return (
    <section id="contact" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Left column */}
          <div>
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Get In Touch
            </span>
            <h2 className="mt-4 font-heading text-4xl font-extrabold text-charcoal md:text-5xl gold-underline">
              Ready to Get Started?
            </h2>
            <p className="mt-8 text-charcoal/50 leading-relaxed">
              Contact us today for a free quote on your electrical project. Our
              team is ready to provide the expert service you deserve.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
                  <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <span className="text-charcoal/70">0473 019 818</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
                  <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <span className="text-charcoal/70">
                  info@tensekelectrical.com.au
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
                  <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <span className="text-charcoal/70">
                  Available 24/7 for emergencies
                </span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="tel:0473019818"
                className="inline-flex items-center gap-2 bg-gold px-6 py-3 font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href="mailto:info@tensekelectrical.com.au"
                className="inline-flex items-center gap-2 border-2 border-charcoal/15 px-6 py-3 font-semibold text-charcoal rounded-sm transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>

          {/* Right column - Form */}
          <div className="bg-surface border border-warm-border rounded-sm p-6 md:p-8">
            <h3 className="mb-6 font-heading text-2xl font-bold text-charcoal">
              Request a Free Quote
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block text-sm font-medium text-charcoal/60"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white border border-warm-border rounded-sm px-4 py-3 text-charcoal placeholder-charcoal/30 transition-all focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1 block text-sm font-medium text-charcoal/60"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white border border-warm-border rounded-sm px-4 py-3 text-charcoal placeholder-charcoal/30 transition-all focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block text-sm font-medium text-charcoal/60"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white border border-warm-border rounded-sm px-4 py-3 text-charcoal placeholder-charcoal/30 transition-all focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-1 block text-sm font-medium text-charcoal/60"
                >
                  Service Needed
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-white border border-warm-border rounded-sm px-4 py-3 text-charcoal transition-all focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none"
                  required
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-sm font-medium text-charcoal/60"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white border border-warm-border rounded-sm px-4 py-3 text-charcoal placeholder-charcoal/30 transition-all focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Get Your Free Quote
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-charcoal/30">
              By submitting this form, you agree to our privacy policy and terms
              of service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
