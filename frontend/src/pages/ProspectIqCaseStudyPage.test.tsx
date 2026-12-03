import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProspectIqCaseStudyPage from "./ProspectIqCaseStudyPage";
import { PROSPECTIQ_LIVE_URL } from "../lib/prospectIqCaseStudyContent";
import { ROUTES } from "../lib/routes";

describe("ProspectIqCaseStudyPage", () => {
  it("presents the hosted loan prototype without invented company research", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProspectIqCaseStudyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Turn Business Data Into Better Sales Opportunities." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Finding the Right Customer Shouldn't Take Hours of Research." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "A Smarter Way to Discover Potential Customers." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Less Time Searching. More Time Understanding Opportunities." })).toBeInTheDocument();
    expect(screen.getByText(/does not approve or reject a loan/i)).toBeInTheDocument();
    expect(screen.getByText(/not connected to the live app/i)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Company Research" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start a Project With Commiters" })).toHaveAttribute("href", ROUTES.projectReadiness);
    expect(screen.getAllByRole("link", { name: "Open the live prototype" })[0]).toHaveAttribute("href", PROSPECTIQ_LIVE_URL);

    await user.click(screen.getByRole("tab", { name: "Agent Architecture" }));
    expect(screen.getByText(/Five agents run in order/i)).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Requested loan"), "Mortgage Loan");
    expect(screen.getByRole("button", { name: /Rakesh Singh/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Kavita Joshi/i })).not.toBeInTheDocument();
  });
});
