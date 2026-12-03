import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CommitersCaseStudyPage from "./CommitersCaseStudyPage";
import { ROUTES } from "../lib/routes";

describe("CommitersCaseStudyPage", () => {
  it("presents the Commiters website as an interactive business showcase", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <CommitersCaseStudyPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "More Than a Website. A Better Way to Connect Businesses With Technology.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making Complex Digital Services Easier to Understand." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Start With the Business Need. Not the Technical Details." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "A Website Designed Around the Customer Journey." })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Start a Project" })[0]).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Industries" }));
    expect(screen.getByText(/grouped for education, healthcare, retail/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Repetitive daily tasks" }));
    expect(screen.getByRole("heading", { name: "AI & Workflow Automation" })).toBeInTheDocument();
  });
});
