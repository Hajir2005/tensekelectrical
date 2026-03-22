import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  describe("Top bar", () => {
    it("renders phone number", () => {
      render(<Header />);
      expect(screen.getByText("0473 019 818")).toBeInTheDocument();
    });

    it("renders email address", () => {
      render(<Header />);
      expect(
        screen.getByText("info@tensekelectrical.com.au"),
      ).toBeInTheDocument();
    });

    it("renders emergency service message", () => {
      render(<Header />);
      expect(
        screen.getByText("24/7 Emergency Service Available"),
      ).toBeInTheDocument();
    });
  });

  describe("Logo", () => {
    it("renders company name TENSEK", () => {
      render(<Header />);
      expect(screen.getByText("TENSEK")).toBeInTheDocument();
    });

    it("renders ELECTRICAL text", () => {
      render(<Header />);
      expect(screen.getByText("ELECTRICAL")).toBeInTheDocument();
    });
  });

  describe("Navigation links", () => {
    const navLinks = [
      { name: "Home", href: "#home" },
      { name: "Services", href: "#services" },
      { name: "About", href: "#about" },
      { name: "Our Coverage", href: "#coverage" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "Contact", href: "#contact" },
    ];

    it("renders all navigation links", () => {
      render(<Header />);
      const nav = screen.getByRole("navigation", { name: /main/i });
      for (const link of navLinks) {
        expect(
          within(nav).getByRole("link", { name: link.name }),
        ).toBeInTheDocument();
      }
    });

    it("navigation links point to correct section IDs", () => {
      render(<Header />);
      const nav = screen.getByRole("navigation", { name: /main/i });
      for (const link of navLinks) {
        expect(
          within(nav).getByRole("link", { name: link.name }),
        ).toHaveAttribute("href", link.href);
      }
    });
  });

  describe("CTA button", () => {
    it("renders Get a Quote button", () => {
      render(<Header />);
      expect(
        screen.getByRole("link", { name: /get a quote/i }),
      ).toBeInTheDocument();
    });

    it("Get a Quote links to contact section", () => {
      render(<Header />);
      expect(
        screen.getByRole("link", { name: /get a quote/i }),
      ).toHaveAttribute("href", "#contact");
    });
  });

  describe("Mobile menu", () => {
    it("renders hamburger menu button", () => {
      render(<Header />);
      expect(
        screen.getByRole("button", { name: /open menu/i }),
      ).toBeInTheDocument();
    });

    it("toggles mobile menu on button click", async () => {
      const user = userEvent.setup();
      render(<Header />);

      // Mobile menu should not be visible initially
      expect(
        screen.queryByRole("navigation", { name: /mobile/i }),
      ).not.toBeInTheDocument();

      // Open mobile menu
      await user.click(screen.getByRole("button", { name: /open menu/i }));

      // Mobile menu should now be visible
      expect(
        screen.getByRole("navigation", { name: /mobile/i }),
      ).toBeInTheDocument();

      // Close button should appear
      await user.click(screen.getByRole("button", { name: /close menu/i }));

      // Mobile menu should be hidden again
      expect(
        screen.queryByRole("navigation", { name: /mobile/i }),
      ).not.toBeInTheDocument();
    });

    it("renders all links in mobile menu when open", async () => {
      const user = userEvent.setup();
      render(<Header />);

      await user.click(screen.getByRole("button", { name: /open menu/i }));

      const mobileNav = screen.getByRole("navigation", { name: /mobile/i });
      const linkNames = [
        "Home",
        "Services",
        "About",
        "Our Coverage",
        "Testimonials",
        "Contact",
      ];
      for (const name of linkNames) {
        expect(
          within(mobileNav).getByRole("link", { name }),
        ).toBeInTheDocument();
      }
    });
  });
});
