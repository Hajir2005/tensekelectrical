import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Services } from "./Services";

describe("Services", () => {
  describe("Section header", () => {
    it("renders the section label", () => {
      render(<Services />);
      expect(screen.getByText("What We Offer")).toBeInTheDocument();
    });

    it("renders the main heading", () => {
      render(<Services />);
      expect(
        screen.getByRole("heading", { name: /our professional services/i }),
      ).toBeInTheDocument();
    });

    it("renders the subtext", () => {
      render(<Services />);
      expect(
        screen.getByText(
          "Comprehensive electrical solutions for your home and business",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("Service cards", () => {
    const services = [
      {
        title: "Safety Inspections",
        description:
          "Comprehensive electrical safety inspections and testing to ensure your property meets all safety standards.",
        iconLabel: "Safety Inspections icon",
      },
      {
        title: "Lighting Installation",
        description:
          "Professional installation of all types of lighting systems for homes and businesses.",
        iconLabel: "Lighting Installation icon",
      },
      {
        title: "Downlights",
        description:
          "Modern LED downlight installations for clean, efficient lighting throughout your property.",
        iconLabel: "Downlights icon",
      },
      {
        title: "Switchboard Upgrades",
        description:
          "Modern switchboard installations and upgrades to improve safety and electrical capacity.",
        iconLabel: "Switchboard Upgrades icon",
      },
      {
        title: "Switches",
        description:
          "Installation and replacement of light switches, dimmers, and smart control systems.",
        iconLabel: "Switches icon",
      },
      {
        title: "Powerpoints (GPO)",
        description:
          "Installation of new powerpoints and general power outlets for convenient electrical access.",
        iconLabel: "Powerpoints (GPO) icon",
      },
      {
        title: "CCTV Systems",
        description:
          "Professional CCTV camera installation for security and peace of mind.",
        iconLabel: "CCTV Systems icon",
      },
      {
        title: "Alarm Systems",
        description:
          "Installation and maintenance of alarm systems to protect your property.",
        iconLabel: "Alarm Systems icon",
      },
      {
        title: "Emergency Repairs",
        description:
          "24/7 emergency electrical repair services for urgent issues.",
        iconLabel: "Emergency Repairs icon",
      },
    ];

    it("renders all 9 service titles", () => {
      render(<Services />);
      for (const service of services) {
        expect(
          screen.getByRole("heading", { name: service.title }),
        ).toBeInTheDocument();
      }
    });

    it("renders all 9 service descriptions", () => {
      render(<Services />);
      for (const service of services) {
        expect(screen.getByText(service.description)).toBeInTheDocument();
      }
    });

    it("renders an icon for each service card", () => {
      render(<Services />);
      for (const service of services) {
        expect(screen.getByLabelText(service.iconLabel)).toBeInTheDocument();
      }
    });
  });

  describe("CTA section", () => {
    it("renders the CTA message", () => {
      render(<Services />);
      expect(
        screen.getByText(
          /need a service not listed\? contact us for a custom solution\./i,
        ),
      ).toBeInTheDocument();
    });

    it("renders the Contact Us button", () => {
      render(<Services />);
      const ctaButton = screen.getByRole("link", { name: /contact us/i });
      expect(ctaButton).toBeInTheDocument();
    });

    it("Contact Us button links to the contact section", () => {
      render(<Services />);
      const ctaButton = screen.getByRole("link", { name: /contact us/i });
      expect(ctaButton).toHaveAttribute("href", "#contact");
    });
  });

  describe("Section structure", () => {
    it("has the services section with correct id", () => {
      const { container } = render(<Services />);
      const section = container.querySelector("section#services");
      expect(section).toBeInTheDocument();
    });
  });
});
