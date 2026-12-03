import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import NextSaasCaseStudyPage from "./NextSaasCaseStudyPage";
import { ROUTES } from "../lib/routes";

describe("NextSaasCaseStudyPage", () => {
  it("presents the travel showcase with live Browse My Vacations screens", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <NextSaasCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Every Journey Begins With the Right Experience." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View live product" })).toHaveAttribute("href", "https://browsemyvacations.com/");
    expect(screen.getByRole("link", { name: "Let's Build Something Similar for Your Business." })).toHaveAttribute(
      "href",
      ROUTES.contact,
    );
    expect(screen.getByRole("heading", { name: "The business challenge" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Explore Destinations" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Discover Holiday Packages" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Plan Your Trip" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Jaisalmer" }));
    expect(screen.getByRole("heading", { name: "Jaisalmer" })).toBeInTheDocument();
    expect(screen.getByText("2D/1N Jaisalmer: The Sand Dunes Experience")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Mobile website" }));
    expect(screen.getByRole("img", { name: "Browse My Vacations homepage on a phone" })).toBeInTheDocument();
  });
});
