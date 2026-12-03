import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import TerminalPage from "./TerminalPage";
import { ROUTES } from "../lib/routes";
import { TERMINAL_LIVE_URL } from "../lib/studioProducts";

describe("TerminalPage", () => {
  it("presents the Terminal case study with real public courses", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TerminalPage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("terminal-case-study-page")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "One Standard. From Hiring to High-Quality Delivery." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Building a Consistent Engineering Team Takes More Than Hiring." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "One Connected Journey. Three Important Disciplines." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Consistency in Every Stage of Engineering." })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Explore More Commiters Projects" })[0]).toHaveAttribute("href", ROUTES.caseStudies);
    expect(screen.getByRole("link", { name: "Open Terminal" })).toHaveAttribute("href", TERMINAL_LIVE_URL);
    expect(screen.getByText(/no roles are open/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Learning Centre" }));
    expect(screen.getByText(/TypeScript Fundamentals, an open course/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Production Next.js" }));
    expect(screen.getByText("JWT sessions and RBAC")).toBeInTheDocument();
  });
});
