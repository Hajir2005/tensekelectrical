import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  describe("Company info", () => {
    it("renders company name TENSEK", () => {
      render(<Footer />);
      expect(
        screen.getByRole("img", { name: /tensek electrical/i }),
      ).toBeInTheDocument();
    });

    it("renders ELECTRICAL text", () => {
      render(<Footer />);
      expect(
        screen.getByAltText("Tensek Electrical"),
      ).toBeInTheDocument();
    });

    it("renders company description", () => {
      render(<Footer />);
      expect(
        screen.getByText(
          "Professional electrical services for residential and commercial properties across Melbourne.",
        ),
      ).toBeInTheDocument();
    });

    it("renders social media links", () => {
      render(<Footer />);
      expect(
        screen.getByRole("link", { name: /facebook/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /instagram/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /linkedin/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /twitter/i }),
      ).toBeInTheDocument();
    });
  });

  describe("Quick Links", () => {
    it("renders Quick Links heading", () => {
      render(<Footer />);
      expect(
        screen.getByRole("heading", { name: /quick links/i }),
      ).toBeInTheDocument();
    });

    it("renders all quick links", () => {
      render(<Footer />);
      const quickLinkNames = [
        "Home",
        "Services",
        "About Us",
        "Our Coverage",
        "Testimonials",
        "Contact Us",
      ];
      for (const name of quickLinkNames) {
        expect(screen.getByRole("link", { name })).toBeInTheDocument();
      }
    });
  });

  describe("Our Services", () => {
    it("renders Our Services heading", () => {
      render(<Footer />);
      expect(
        screen.getByRole("heading", { name: /our services/i }),
      ).toBeInTheDocument();
    });

    it("renders all service links", () => {
      render(<Footer />);
      const serviceNames = [
        "Electrical Repairs",
        "Installations",
        "Safety Inspections",
        "Emergency Services",
        "Commercial Services",
        "Residential Services",
      ];
      for (const name of serviceNames) {
        expect(screen.getByRole("link", { name })).toBeInTheDocument();
      }
    });
  });

  describe("Contact Us", () => {
    it("renders Contact Us heading", () => {
      render(<Footer />);
      expect(
        screen.getByRole("heading", { name: /contact us/i }),
      ).toBeInTheDocument();
    });

    it("renders phone number", () => {
      render(<Footer />);
      expect(screen.getByText("0473 019 818")).toBeInTheDocument();
    });

    it("renders email", () => {
      render(<Footer />);
      expect(
        screen.getByText("info@tensekelectrical.com.au"),
      ).toBeInTheDocument();
    });

    it("renders location", () => {
      render(<Footer />);
      expect(screen.getByText("Melbourne, VIC, Australia")).toBeInTheDocument();
    });

    it("renders business hours", () => {
      render(<Footer />);
      expect(screen.getByText("Mon-Fri | 7am-6pm")).toBeInTheDocument();
    });

    it("renders emergency hours", () => {
      render(<Footer />);
      expect(screen.getByText("Emergency 24/7")).toBeInTheDocument();
    });
  });

  describe("Bottom bar", () => {
    it("renders copyright text", () => {
      render(<Footer />);
      expect(
        screen.getByText(/© 2025 Tensek Electrical\. All rights reserved\./),
      ).toBeInTheDocument();
    });

    it("renders Privacy Policy link", () => {
      render(<Footer />);
      expect(
        screen.getByRole("link", { name: /privacy policy/i }),
      ).toBeInTheDocument();
    });

    it("renders Terms of Service link", () => {
      render(<Footer />);
      expect(
        screen.getByRole("link", { name: /terms of service/i }),
      ).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has a footer landmark", () => {
      render(<Footer />);
      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });
  });
});
