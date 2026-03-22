import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Testimonials } from "./Testimonials";

describe("Testimonials", () => {
  it("has the correct section id", () => {
    render(<Testimonials />);
    const section = document.getElementById("testimonials");
    expect(section).toBeInTheDocument();
  });

  describe("Section header", () => {
    it("renders the small label", () => {
      render(<Testimonials />);
      expect(screen.getByText("What Our Clients Say")).toBeInTheDocument();
    });

    it("renders the main heading", () => {
      render(<Testimonials />);
      const heading = screen.getByRole("heading", {
        name: /Customer Testimonials/i,
      });
      expect(heading).toBeInTheDocument();
    });

    it("renders the subtext", () => {
      render(<Testimonials />);
      expect(
        screen.getByText(
          /Don't just take our word for it\. Here's what our satisfied customers have to say about our services\./,
        ),
      ).toBeInTheDocument();
    });
  });

  describe("Testimonial cards", () => {
    it("renders all 3 testimonial names", () => {
      render(<Testimonials />);
      expect(screen.getByText("Sarah Johnson")).toBeInTheDocument();
      expect(screen.getByText("Michael Chen")).toBeInTheDocument();
      expect(screen.getByText("Emma Williams")).toBeInTheDocument();
    });

    it("renders all 3 testimonial locations", () => {
      render(<Testimonials />);
      expect(screen.getByText("Mentone East")).toBeInTheDocument();
      expect(screen.getByText("Melbourne CBD")).toBeInTheDocument();
      expect(screen.getByText("Point Cook")).toBeInTheDocument();
    });

    it("renders all 3 testimonial quotes", () => {
      render(<Testimonials />);
      expect(
        screen.getByText(
          /Tensek Electrical provided exceptional service when we needed urgent repairs/,
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          /We've been using Tensek for all our commercial electrical needs/,
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          /Had an emergency late at night and Tensek was there within the hour/,
        ),
      ).toBeInTheDocument();
    });

    it("renders star ratings for each testimonial", () => {
      render(<Testimonials />);
      const stars = screen.getAllByLabelText("5 out of 5 stars");
      expect(stars).toHaveLength(3);
    });
  });

  describe("Dot indicators", () => {
    it("renders 3 dot indicators", () => {
      render(<Testimonials />);
      const dots = screen.getAllByRole("tab");
      expect(dots).toHaveLength(3);
    });

    it("first dot is active", () => {
      render(<Testimonials />);
      const dots = screen.getAllByRole("tab");
      expect(dots[0]).toHaveAttribute("aria-selected", "true");
      expect(dots[1]).toHaveAttribute("aria-selected", "false");
      expect(dots[2]).toHaveAttribute("aria-selected", "false");
    });
  });
});
