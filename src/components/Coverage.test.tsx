import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Coverage } from "./Coverage";

describe("Coverage", () => {
  it("renders the section heading", () => {
    render(<Coverage />);
    const heading = screen.getByRole("heading", {
      name: /Areas We Serve/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders the small label text", () => {
    render(<Coverage />);
    expect(screen.getByText("Our Service Areas")).toBeInTheDocument();
  });

  it("renders the subtext", () => {
    render(<Coverage />);
    expect(
      screen.getByText(
        /Providing quality electrical service throughout Melbourne and surrounding suburbs/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders the map iframe", () => {
    render(<Coverage />);
    expect(screen.getByTitle("Map showing Point Cook")).toBeInTheDocument();
  });

  it("renders the Western Suburbs column heading", () => {
    render(<Coverage />);
    const heading = screen.getByRole("heading", {
      name: /Western Suburbs/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders the Inner Suburbs column heading", () => {
    render(<Coverage />);
    const heading = screen.getByRole("heading", {
      name: /Inner Suburbs/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders the Northern Suburbs column heading", () => {
    render(<Coverage />);
    const heading = screen.getByRole("heading", {
      name: /Northern Suburbs/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders suburb names from Western Suburbs", () => {
    render(<Coverage />);
    expect(screen.getByRole("button", { name: "Point Cook" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tarneit" })).toBeInTheDocument();
  });

  it("renders suburb names from Inner Suburbs", () => {
    render(<Coverage />);
    expect(screen.getByText("Melbourne CBD")).toBeInTheDocument();
    expect(screen.getByText("South Yarra")).toBeInTheDocument();
  });

  it("renders suburb names from Northern Suburbs", () => {
    render(<Coverage />);
    expect(screen.getByText("Brunswick")).toBeInTheDocument();
    expect(screen.getByText("Yarraville")).toBeInTheDocument();
  });

  it("renders the CTA text", () => {
    render(<Coverage />);
    expect(
      screen.getByText(
        /Don't see your area\? Contact us to check if we service your location\./i,
      ),
    ).toBeInTheDocument();
  });

  it("renders a Contact Us link pointing to #contact", () => {
    render(<Coverage />);
    const link = screen.getByRole("link", { name: /Contact Us/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#contact");
  });

  it("has the correct section id", () => {
    render(<Coverage />);
    const section = document.getElementById("coverage");
    expect(section).toBeInTheDocument();
  });
});
