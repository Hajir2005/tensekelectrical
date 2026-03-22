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
    <section id="contact" className="bg-electric-blue py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Left column */}
          <div className="text-white">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-blue-100">
              Contact us today for a free quote on your electrical project. Our
              team is ready to provide the expert service you deserve.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-white" aria-hidden="true" />
                <span>0473 019 818</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-white" aria-hidden="true" />
                <span>info@tensekelectrical.com.au</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-white" aria-hidden="true" />
                <span>Available 24/7 for emergencies</span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="tel:0473019818"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-electric-blue transition-colors hover:bg-blue-50"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href="mailto:info@tensekelectrical.com.au"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>

          {/* Right column - Form */}
          <div className="rounded-xl bg-white p-6 shadow-lg md:p-8">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">
              Request a Free Quote
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-shadow focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-shadow focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-shadow focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Service Needed
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-shadow focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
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
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 transition-shadow focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-electric-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-electric-blue-light"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Get Your Free Quote
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-gray-500">
              By submitting this form, you agree to our privacy policy and terms
              of service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
