import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Contact } from "./Contact";

describe("Contact", () => {
  it("has the correct section id", () => {
    render(<Contact />);
    const section = document.getElementById("contact");
    expect(section).toBeInTheDocument();
  });

  describe("Left column", () => {
    it("renders the heading", () => {
      render(<Contact />);
      expect(
        screen.getByRole("heading", { name: /Ready to Get Started\?/i }),
      ).toBeInTheDocument();
    });

    it("renders the subtext", () => {
      render(<Contact />);
      expect(
        screen.getByText(
          /Contact us today for a free quote on your electrical project/,
        ),
      ).toBeInTheDocument();
    });

    it("renders phone number", () => {
      render(<Contact />);
      expect(screen.getByText("0473 019 818")).toBeInTheDocument();
    });

    it("renders email address", () => {
      render(<Contact />);
      expect(
        screen.getByText("info@tensekelectrical.com.au"),
      ).toBeInTheDocument();
    });

    it("renders emergency availability text", () => {
      render(<Contact />);
      expect(
        screen.getByText("Available 24/7 for emergencies"),
      ).toBeInTheDocument();
    });

    it("renders Call Now button", () => {
      render(<Contact />);
      expect(
        screen.getByRole("link", { name: /Call Now/i }),
      ).toBeInTheDocument();
    });

    it("renders Email Us button", () => {
      render(<Contact />);
      expect(
        screen.getByRole("link", { name: /Email Us/i }),
      ).toBeInTheDocument();
    });
  });

  describe("Right column - Form", () => {
    it("renders form heading", () => {
      render(<Contact />);
      expect(
        screen.getByRole("heading", { name: /Request a Free Quote/i }),
      ).toBeInTheDocument();
    });

    it("renders Name input with label", () => {
      render(<Contact />);
      expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Name/i)).toHaveAttribute("type", "text");
    });

    it("renders Phone input with label", () => {
      render(<Contact />);
      expect(screen.getByLabelText(/Phone/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Phone/i)).toHaveAttribute("type", "tel");
    });

    it("renders Email input with label", () => {
      render(<Contact />);
      expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Email/i)).toHaveAttribute("type", "email");
    });

    it("renders Service Needed select with options", () => {
      render(<Contact />);
      const select = screen.getByLabelText(/Service Needed/i);
      expect(select).toBeInTheDocument();

      const options = [
        "Electrical Repairs",
        "Safety Inspection",
        "Lighting Installation",
        "Switchboard Upgrade",
        "CCTV Installation",
        "Emergency Service",
        "Other",
      ];
      for (const option of options) {
        expect(
          screen.getByRole("option", { name: option }),
        ).toBeInTheDocument();
      }
    });

    it("renders Message textarea with label", () => {
      render(<Contact />);
      expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
    });

    it("renders submit button", () => {
      render(<Contact />);
      expect(
        screen.getByRole("button", { name: /Get Your Free Quote/i }),
      ).toBeInTheDocument();
    });

    it("renders privacy policy text", () => {
      render(<Contact />);
      expect(
        screen.getByText(
          /By submitting this form, you agree to our privacy policy and terms of service\./,
        ),
      ).toBeInTheDocument();
    });

    it("allows filling out the form", async () => {
      const user = userEvent.setup();
      render(<Contact />);

      await user.type(screen.getByLabelText(/Name/i), "John Doe");
      expect(screen.getByLabelText(/Name/i)).toHaveValue("John Doe");

      await user.type(screen.getByLabelText(/Phone/i), "0412345678");
      expect(screen.getByLabelText(/Phone/i)).toHaveValue("0412345678");

      await user.type(screen.getByLabelText(/Email/i), "john@example.com");
      expect(screen.getByLabelText(/Email/i)).toHaveValue("john@example.com");

      await user.selectOptions(
        screen.getByLabelText(/Service Needed/i),
        "Lighting Installation",
      );
      expect(screen.getByLabelText(/Service Needed/i)).toHaveValue(
        "Lighting Installation",
      );

      await user.type(
        screen.getByLabelText(/Message/i),
        "I need help with my lights",
      );
      expect(screen.getByLabelText(/Message/i)).toHaveValue(
        "I need help with my lights",
      );
    });

    it("submits the form and shows an alert", async () => {
      const user = userEvent.setup();
      const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
      render(<Contact />);

      await user.type(screen.getByLabelText(/Name/i), "John Doe");
      await user.type(screen.getByLabelText(/Phone/i), "0412345678");
      await user.type(screen.getByLabelText(/Email/i), "john@example.com");
      await user.selectOptions(
        screen.getByLabelText(/Service Needed/i),
        "Electrical Repairs",
      );
      await user.type(screen.getByLabelText(/Message/i), "Test message");

      await user.click(
        screen.getByRole("button", { name: /Get Your Free Quote/i }),
      );

      expect(alertSpy).toHaveBeenCalledWith(
        "Thank you! We'll be in touch soon.",
      );
    });
  });
});
