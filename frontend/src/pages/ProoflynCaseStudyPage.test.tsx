import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { resolveCaseStudyProjects } from "../lib/cms/projects";
import { ROUTES } from "../lib/routes";
import ProoflynCaseStudyPage from "./ProoflynCaseStudyPage";

describe("Prooflyn case study", () => {
  it("uses the shared theme and supports gallery and workflow navigation", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.prooflynCaseStudy]}>
        <ProoflynCaseStudyPage />
      </MemoryRouter>,
    );

    const page = screen.getByTestId("prooflyn-case-study-page");
    expect(page).toHaveClass("work-case-study", "site-cloud-theme");
    expect(within(page).getByRole("heading", { level: 1 })).toHaveTextContent("Feedback that starts at the counter.");
    expect(within(page).getByRole("link", { name: /^Explore the case study/ })).toHaveAttribute("href", "#wcs-overview");
    expect(within(page).getByRole("link", { name: /^View the Prooflyn product/ })).toHaveAttribute("href", ROUTES.trustTap);

    const dashboard = within(page).getByRole("button", { name: /^Live dashboard$/ });
    await user.click(dashboard);
    expect(dashboard).toHaveAttribute("aria-pressed", "true");
    await user.click(within(page).getByRole("button", { name: "View full screen" }));
    const dialog = screen.getByRole("dialog", { name: "Full screen project view" });
    expect(within(dialog).getByRole("img", { name: "Prooflyn owner dashboard preview" })).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const followUp = within(page).getByRole("button", { name: /Review and follow up/ });
    await user.click(followUp);
    expect(followUp).toHaveAttribute("aria-pressed", "true");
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
