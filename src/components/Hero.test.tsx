import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the main heading with highlighted text", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(
      "Your Trusted Electrical Experts in Melbourne",
    );
  });

  it("renders the subtext paragraph", () => {
    render(<Hero />);
    expect(
      screen.getByText(
        /Professional, reliable electrical services for residential and commercial properties/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Available 24\/7 for emergency callouts/),
    ).toBeInTheDocument();
  });

  it('renders a "Request a Quote" CTA linking to #contact', () => {
    render(<Hero />);
    const quoteLink = screen.getByRole("link", { name: /Request a Quote/i });
    expect(quoteLink).toBeInTheDocument();
    expect(quoteLink).toHaveAttribute("href", "#contact");
  });

  it('renders a "Call Now" CTA linking to tel:0473019818', () => {
    render(<Hero />);
    const callLink = screen.getByRole("link", { name: /Call Now/i });
    expect(callLink).toBeInTheDocument();
    expect(callLink).toHaveAttribute("href", "tel:0473019818");
  });

  it("renders the trust badges", () => {
    render(<Hero />);
    expect(screen.getByText(/Commercial & Industrial/i)).toBeInTheDocument();
    expect(screen.getByText(/Safety Day Records/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Refer a friend & receive \$50 off/i),
    ).toBeInTheDocument();
  });

  it('renders the "Call Us" info card with phone number', () => {
    render(<Hero />);
    expect(screen.getByText("Call Us")).toBeInTheDocument();
    expect(
      screen.getByText(/Need immediate assistance\? Call us today!/i),
    ).toBeInTheDocument();
    expect(screen.getByText("0473 019 818")).toBeInTheDocument();
  });

  it('renders the "24/7 Service" info card', () => {
    render(<Hero />);
    expect(screen.getByText("24/7 Service")).toBeInTheDocument();
    expect(
      screen.getByText(
        /Emergency callouts for prompt service\. Always Available/i,
      ),
    ).toBeInTheDocument();
  });

  it('renders the "Email Us" info card with email address', () => {
    render(<Hero />);
    expect(screen.getByText("Email Us")).toBeInTheDocument();
    expect(
      screen.getByText(/Solve any issue you have\? reach out to our email/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText("info@tensekelectrical.com.au"),
    ).toBeInTheDocument();
  });

  it("has the correct section id", () => {
    render(<Hero />);
    const section = document.getElementById("home");
    expect(section).toBeInTheDocument();
  });
});
