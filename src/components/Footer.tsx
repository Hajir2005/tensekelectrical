import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Zap,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "Our Coverage", href: "#coverage" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact Us", href: "#contact" },
] as const;

const serviceLinks = [
  { name: "Electrical Repairs", href: "#services" },
  { name: "Installations", href: "#services" },
  { name: "Safety Inspections", href: "#services" },
  { name: "Emergency Services", href: "#services" },
  { name: "Commercial Services", href: "#services" },
  { name: "Residential Services", href: "#services" },
] as const;

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#0f1f33] text-white">
      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Logo + description + social */}
          <div>
            <a href="#home" className="inline-flex items-center gap-1 mb-4">
              <Zap className="h-7 w-7 text-[#2563eb]" />
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-[#2563eb] tracking-wide">
                  TENSEK
                </span>
                <span className="text-[0.5rem] font-semibold tracking-[0.25em] text-gray-400">
                  ELECTRICAL
                </span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Professional electrical services for residential and commercial
              properties across Melbourne.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-400 transition-colors hover:bg-[#f59e0b] hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-[#f59e0b]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Our Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-[#f59e0b]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0473019818"
                  className="flex items-center gap-2.5 text-sm text-gray-400 transition-colors hover:text-[#f59e0b]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#2563eb]" />
                  <span>0473 019 818</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@tensekelectrical.com.au"
                  className="flex items-center gap-2.5 text-sm text-gray-400 transition-colors hover:text-[#f59e0b]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#2563eb]" />
                  <span>info@tensekelectrical.com.au</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <MapPin className="h-4 w-4 shrink-0 text-[#2563eb]" />
                <span>Melbourne, VIC, Australia</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Clock className="h-4 w-4 shrink-0 text-[#2563eb]" />
                <span>Mon-Fri | 7am-6pm</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Clock className="h-4 w-4 shrink-0 text-[#f59e0b]" />
                <span>Emergency 24/7</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-[#0a1628]">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            &copy; 2025 Tensek Electrical. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a
              href="#privacy"
              className="text-gray-400 transition-colors hover:text-[#f59e0b]"
            >
              Privacy Policy
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="#terms"
              className="text-gray-400 transition-colors hover:text-[#f59e0b]"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
