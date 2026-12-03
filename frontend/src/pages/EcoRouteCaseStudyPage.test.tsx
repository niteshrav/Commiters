import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import EcoRouteCaseStudyPage from "./EcoRouteCaseStudyPage";
import { ECOROUTE_LIVE_URL } from "../lib/ecoRouteCaseStudyContent";
import { ROUTES } from "../lib/routes";

describe("EcoRouteCaseStudyPage", () => {
  it("presents the hosted traffic sample without a personal route planner", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <EcoRouteCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Smarter Routes. More Informed Journeys." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Better Travel Decisions Need More Than Basic Directions." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Bringing Route Information Together." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making Better Journey Decisions Easier." })).toBeInTheDocument();
    expect(screen.getByText(/does not plan a personal trip/i)).toBeInTheDocument();
    expect(screen.getByText(/not connected to the live app/i)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Route Planner" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start a Project With Commiters" })).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getAllByRole("link", { name: "Open the live app" })[0]).toHaveAttribute("href", ECOROUTE_LIVE_URL);

    await user.click(screen.getByRole("tab", { name: "Critical Routes" }));
    expect(screen.getByText(/written recommendation for Highway Junction/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Six critical routes" }));
    expect(screen.getByRole("button", { name: /ROUTE_9/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /ROUTE_10/i })).not.toBeInTheDocument();
  });
});
