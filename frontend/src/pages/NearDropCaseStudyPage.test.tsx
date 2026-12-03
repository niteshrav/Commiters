import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import NearDropCaseStudyPage from "./NearDropCaseStudyPage";
import { ROUTES } from "../lib/routes";

describe("NearDropCaseStudyPage", () => {
  it("presents NearDrop as a labeled concept preview", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <NearDropCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "A New Way to Connect. Designed Around NearDrop." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What Makes NearDrop Different?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Project Outcomes" })).toBeInTheDocument();
    expect(screen.getByText(/public product address is not part of this project/i)).toBeInTheDocument();
    expect(screen.getByText(/does not include a NearDrop application/i)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Live Demo/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Admin Experience" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start a Project With Commiters" })).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getByRole("link", { name: "BrowseMyVacation" })).toHaveAttribute("href", ROUTES.browseMyVacationCaseStudy);

    await user.click(screen.getByRole("tab", { name: "Phone preview" }));
    expect(screen.getByText(/It sits in the same concept image/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Keep the three roles in the plan/i }));
    expect(screen.getByText(/Vendors, delivery partners, and customers stay in the brief/i)).toBeInTheDocument();
  });
});
