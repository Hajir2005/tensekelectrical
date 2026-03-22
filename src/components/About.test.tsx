import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "./About";

describe("About", () => {
  it("renders the section heading", () => {
    render(<About />);
    const heading = screen.getByRole("heading", {
      name: /Melbourne's Premier Electrical Service/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders the experience paragraph", () => {
    render(<About />);
    expect(
      screen.getByText(
        /With over 10 years of experience, Tensek Electrical has been providing top-quality electrical services/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders the commitment paragraph", () => {
    render(<About />);
    expect(
      screen.getByText(
        /Our team of licensed professionals is committed to excellence, safety, and customer satisfaction/i,
      ),
    ).toBeInTheDocument();
  });

  it('renders the "Licensed Experts" feature badge', () => {
    render(<About />);
    expect(screen.getByText("Licensed Experts")).toBeInTheDocument();
  });

  it('renders the "Quality Materials" feature badge', () => {
    render(<About />);
    expect(screen.getByText("Quality Materials")).toBeInTheDocument();
  });

  it("renders two decorative image placeholders", () => {
    render(<About />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);
  });

  it("has the correct section id", () => {
    render(<About />);
    const section = document.getElementById("about");
    expect(section).toBeInTheDocument();
  });
});
