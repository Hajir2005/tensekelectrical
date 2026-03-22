import { Clock, Mail, Menu, Phone, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Our Coverage", href: "#coverage" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function onHashChange() {
      setMobileMenuOpen(false);
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [mobileMenuOpen]);

  return (
    <header>
      {/* Top bar */}
      <div className="bg-[#1e3a5f] text-white text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
          <a
            href="tel:0473019818"
            className="flex items-center gap-1.5 transition-colors hover:text-[#f59e0b]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>0473 019 818</span>
          </a>
          <a
            href="mailto:info@tensekelectrical.com.au"
            className="hidden sm:flex items-center gap-1.5 transition-colors hover:text-[#f59e0b]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>info@tensekelectrical.com.au</span>
          </a>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            <span>24/7 Emergency Service Available</span>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1">
            <Zap className="h-8 w-8 text-[#2563eb]" />
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-bold text-[#2563eb] tracking-wide">
                TENSEK
              </span>
              <span className="text-[0.625rem] font-semibold tracking-[0.25em] text-gray-600">
                ELECTRICAL
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 font-medium transition-colors hover:text-[#2563eb]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full bg-[#2563eb] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Get a Quote
            </a>

            {/* Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 text-gray-700 transition-colors hover:text-[#2563eb]"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-gray-100 bg-white"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 font-medium py-2 transition-colors hover:text-[#2563eb]"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Get a Quote
              </a>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
