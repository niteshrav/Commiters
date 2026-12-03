import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "./HomePage";
import Layout from "../components/Layout";
import { HOME_DEMO_COPY } from "../lib/homeDemoContent";
import { NAV_CTA_LABEL } from "../lib/navSections";

describe("HomePage", () => {
  it("renders the business homepage sections", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    const page = screen.getByTestId("home-page");
    expect(within(page).getByTestId("home-demo-page")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: HOME_DEMO_COPY.hero.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.solutions.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.whyFit.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.process.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.work.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.audiences.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.partner.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: HOME_DEMO_COPY.cta.title })).toBeInTheDocument();
    expect(document.getElementById(HOME_DEMO_COPY.cta.legacyId)).toBeTruthy();
    expect(screen.queryByTestId("stitch-home-hero")).not.toBeInTheDocument();
    expect(screen.queryByTestId("home-lead-magnet")).not.toBeInTheDocument();
    expect(screen.queryByText("Code Your Success")).not.toBeInTheDocument();
  });

  it("links hero and closing actions to contact, solutions, services, and work", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    const actions = screen.getByTestId("home-demo-hero-actions");
    expect(within(actions).getByRole("link", { name: HOME_DEMO_COPY.hero.primaryCta })).toHaveAttribute(
      "href",
      HOME_DEMO_COPY.hero.primaryHref,
    );
    expect(within(actions).getByRole("link", { name: HOME_DEMO_COPY.hero.secondaryCta })).toHaveAttribute(
      "href",
      HOME_DEMO_COPY.hero.secondaryHref,
    );

    const solutions = screen.getByTestId("home-demo-solutions");
    expect(within(solutions).getAllByRole("link")).toHaveLength(HOME_DEMO_COPY.solutions.items.length);
    HOME_DEMO_COPY.solutions.items.forEach((item) => {
      expect(within(solutions).getByRole("link", { name: new RegExp(item.title) })).toHaveAttribute("href", item.to);
    });

    const work = screen.getByTestId("home-demo-work");
    expect(within(work).getAllByRole("link", { name: "View Case Study" })).toHaveLength(6);
    expect(within(work).getByRole("link", { name: HOME_DEMO_COPY.work.allWorkCta })).toHaveAttribute(
      "href",
      HOME_DEMO_COPY.work.allWorkTo,
    );

    const close = screen.getByTestId("home-demo-cta");
    expect(within(close).getByRole("link", { name: HOME_DEMO_COPY.cta.button })).toHaveAttribute("href", HOME_DEMO_COPY.cta.to);
    expect(within(close).getByRole("link", { name: HOME_DEMO_COPY.cta.secondary })).toHaveAttribute(
      "href",
      HOME_DEMO_COPY.cta.secondaryTo,
    );
  });

  it("keeps the production header and footer when the homepage is shown", () => {
    render(
      <MemoryRouter>
        <Layout>
          <HomePage />
        </Layout>
      </MemoryRouter>,
    );

    const header = screen.getByRole("banner");
    const footer = screen.getByRole("contentinfo");
    expect(within(header).getByRole("navigation", { name: /Primary navigation/i })).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: /^Prooflyn$/i })).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: NAV_CTA_LABEL })).toBeInTheDocument();
    expect(screen.queryByText(/ENGINEERING WITH PURPOSE/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Homepage concept preview/i)).not.toBeInTheDocument();
    expect(within(footer).getByRole("link", { name: /^Prooflyn$/i })).toBeInTheDocument();
    expect(within(footer).getByRole("link", { name: /^Testimonials$/i })).toBeInTheDocument();
  });
});
