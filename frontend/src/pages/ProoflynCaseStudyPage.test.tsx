import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { resolveCaseStudyProjects } from "../lib/cms/projects";
import { ROUTES } from "../lib/routes";
import ProoflynCaseStudyPage from "./ProoflynCaseStudyPage";

describe("Prooflyn case study", () => {
  it("tells the product story separately from the product page", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.prooflynCaseStudy]}>
        <ProoflynCaseStudyPage />
      </MemoryRouter>,
    );

    const page = screen.getByTestId("prooflyn-case-study-page");
    expect(page).toHaveClass("pf-study", "site-cloud-theme");
    expect(within(page).getByRole("heading", { level: 1 })).toHaveTextContent(
      "Turning Customer Feedback Into Better Business Experiences.",
    );
    expect(within(page).getAllByRole("link", { name: "Start a Project With Commiters" })[0]).toHaveAttribute(
      "href",
      ROUTES.projectReadiness,
    );
    expect(within(page).getByRole("link", { name: "View the Prooflyn product" })).toHaveAttribute("href", ROUTES.trustTap);
    expect(within(page).queryByRole("link", { name: /Get Started With Prooflyn/i })).not.toBeInTheDocument();

    await user.click(within(page).getByRole("tab", { name: "DinePro Restaurant Experience" }));
    expect(within(page).getByText(/table QR codes, guest feedback, Live Floor Pulse/i)).toBeInTheDocument();
    await user.click(within(page).getByRole("button", { name: "Google stays open" }));
    expect(within(page).getByText(/same review option is on the page/i)).toBeInTheDocument();
  });

  it("replaces a CMS card link to the product with the dedicated portfolio route", () => {
    const projects = resolveCaseStudyProjects([
      { name: "Prooflyn", slug: "prooflyn", projectUrl: ROUTES.trustTap, isActive: true },
    ]);
    expect(projects.filter((project) => project.id === "prooflyn")).toEqual([
      expect.objectContaining({ detailsHref: ROUTES.prooflynCaseStudy, external: false }),
    ]);
  });
});