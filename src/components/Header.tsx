import { Clock, Mail, Menu, Phone, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <div className="bg-charcoal text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2.5 flex items-center justify-between">
          <a
            href="tel:0473019818"
            className="flex items-center gap-1.5 text-white/70 transition-colors hover:text-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            <span>0473 019 818</span>
          </a>
          <a
            href="mailto:info@tensekelectrical.com.au"
            className="hidden sm:flex items-center gap-1.5 text-white/70 transition-colors hover:text-gold"
          >
            <Mail className="h-3.5 w-3.5 text-gold" />
            <span>info@tensekelectrical.com.au</span>
          </a>
          <div className="flex items-center gap-1.5 text-white/70">
            <Clock className="h-3.5 w-3.5 text-gold" />
            <span>24/7 Emergency Service Available</span>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 border-transparent"
            : "bg-white border-warm-border"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="block">
            <img
              src="/tensek-logo.png"
              alt="Tensek Electrical"
              className="h-12 w-auto"
            />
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
                className="text-sm font-medium text-charcoal/70 transition-colors hover:text-gold"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center bg-gold px-6 py-2.5 text-sm font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
            >
              Get a Quote
            </a>

            {/* Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 text-charcoal/70 transition-colors hover:text-gold"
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
            className="lg:hidden border-t border-warm-border bg-white"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-charcoal/70 font-medium py-2 text-sm transition-colors hover:text-gold"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex items-center justify-center bg-gold px-5 py-2.5 text-sm font-semibold text-white rounded-sm transition-all duration-300 hover:bg-gold-dark"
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
