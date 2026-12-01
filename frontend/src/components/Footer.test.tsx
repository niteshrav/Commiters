import { render, screen, within } from "@testing-library/react";
import { afterEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";
import ThemeProvider from "./ThemeProvider";
import { BRAND_LOGO_FOOTER_HEIGHT_PX } from "../lib/brandDisplay";
import {
  FOOTER_BLACKBOOK_BAR_CLASS,
  FOOTER_BRAND_TAGLINE_CLASS,
  FOOTER_COPYRIGHT_CELL_CLASS,
  FOOTER_LOGO_CELL_CLASS,
  FOOTER_NOCK_CLASS,
  FOOTER_NOCK_MAIN_CLASS,
  FOOTER_NOCK_SHELL_CLASS,
} from "../lib/footerLayout";
import {
  COMMITERS_FOOTER_LOGO_DARK_SRC,
  COMMITERS_FOOTER_LOGO_SRC,
  COMMITERS_HEADER_LOGO_ALT,
  COMMITERS_TAGLINE,
} from "../lib/siteBrand";
import { ROUTES } from "../lib/routes";
import { THEME_PREFERENCE_STORAGE_KEY } from "../lib/themePreference";
import {
  SITE_FOOTER_BOTTOM_LEGAL_LINK_LABELS,
  SITE_FOOTER_COMPANY_NAV_LINK_LABELS,
  SITE_FOOTER_COPY,
  SITE_FOOTER_ENGINEERING_NAV_LINK_LABELS,
  SITE_FOOTER_FLAGSHIP_NAV_LINK_LABELS,
  SITE_FOOTER_SOCIAL_LINK_LABELS,
  SITE_FOOTER_TAGLINE,
} from "../lib/siteFooterCopy";
import { SITE_FACEBOOK_URL, SITE_GITHUB_URL, SITE_INSTAGRAM_URL, SITE_LINKEDIN_URL, SITE_YOUTUBE_URL } from "../lib/siteLinks";

function columnLabels(nav: HTMLElement) {
  return within(nav)
    .getAllByRole("link")
    .map((link) => link.querySelector(".footer-link-label")?.textContent ?? link.textContent);
}

describe("Footer", () => {
  afterEach(() => {
    window.localStorage.removeItem(THEME_PREFERENCE_STORAGE_KEY);
  });

  it("renders a 4-column footer with brand socials and a legal bar", () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </ThemeProvider>,
    );

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("footer--stitch", FOOTER_NOCK_CLASS, "footer--home-mockup");
    expect(footer.querySelector(`.${FOOTER_NOCK_SHELL_CLASS}`)).toBeInTheDocument();
    expect(footer.querySelector(`.${FOOTER_NOCK_MAIN_CLASS}`)).toHaveClass("grid-cols-1", "md:grid-cols-4");
    expect(footer.querySelector(`.${FOOTER_BLACKBOOK_BAR_CLASS}`)).toBeInTheDocument();

    const logoCell = screen.getByTestId("footer-logo-cell");
    const flagshipNav = screen.getByTestId("footer-nav-column-flagship");
    const engineeringNav = screen.getByTestId("footer-nav-column-engineering");
    const companyNav = screen.getByTestId("footer-nav-column-company");
    const socialIcons = screen.getByTestId("footer-social-icons");
    const copyrightCell = screen.getByTestId("footer-copyright-cell");
    const legalCell = screen.getByTestId("footer-legal-cell");

    expect(logoCell).toHaveClass(FOOTER_LOGO_CELL_CLASS);
    expect(copyrightCell).toHaveClass(FOOTER_COPYRIGHT_CELL_CLASS);
    expect(columnLabels(flagshipNav)).toEqual([...SITE_FOOTER_FLAGSHIP_NAV_LINK_LABELS]);
    expect(columnLabels(engineeringNav)).toEqual([...SITE_FOOTER_ENGINEERING_NAV_LINK_LABELS]);
    expect(columnLabels(companyNav)).toEqual([...SITE_FOOTER_COMPANY_NAV_LINK_LABELS]);
    expect(within(socialIcons).getAllByRole("link").map((link) => link.getAttribute("aria-label"))).toEqual([
      ...SITE_FOOTER_SOCIAL_LINK_LABELS,
    ]);
    expect(socialIcons.closest(".footer-nock-brand")).toBeTruthy();
    expect(screen.queryByTestId("footer-nav-column-social")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer-contact-block")).not.toBeInTheDocument();
    expect(screen.queryByTestId("footer-status-pill")).not.toBeInTheDocument();

    expect(screen.getByText(SITE_FOOTER_TAGLINE)).toHaveClass(
      FOOTER_BRAND_TAGLINE_CLASS,
      "text-sm",
      "font-semibold",
      "text-slate-300",
      "tracking-wide",
      "mt-1",
    );
    expect(screen.getByText(SITE_FOOTER_COPY.brandSubtext)).toHaveClass(
      "text-xs",
      "text-slate-400",
      "max-w-xs",
      "font-normal",
    );
    expect(screen.queryByText(COMMITERS_TAGLINE)).not.toBeInTheDocument();
    expect(screen.getByTestId("footer-logo-cell").parentElement).toHaveClass(
      "flex",
      "flex-col",
      "items-start",
      "text-left",
      "space-y-3",
    );
    expect(copyrightCell).toHaveTextContent(SITE_FOOTER_COPY.copyrightLine1);
    expect(within(legalCell).getByRole("link", { name: /^Privacy$/i })).toHaveAttribute("href", ROUTES.privacyPolicy);
    expect(within(legalCell).getByRole("link", { name: /^Terms$/i })).toHaveAttribute("href", ROUTES.terms);
    expect(within(legalCell).queryByRole("link", { name: /^Site Map$/i })).not.toBeInTheDocument();
    expect(within(legalCell).queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();
    expect(legalCell).toHaveTextContent("Privacy | Terms | Sitemap");

    const logoLink = within(logoCell).getByRole("link", { name: /Commiters/i });
    expect(logoLink).toHaveAttribute("href", ROUTES.home);
    const logo = within(logoLink).getByRole("img", { name: COMMITERS_HEADER_LOGO_ALT });
    expect(logo).toHaveAttribute("src", COMMITERS_FOOTER_LOGO_SRC);
    expect(logo).toHaveAttribute("height", String(BRAND_LOGO_FOOTER_HEIGHT_PX));

    expect(within(flagshipNav).getByRole("link", { name: /^AI Operational Audits$/i })).toHaveAttribute(
      "href",
      ROUTES.audit,
    );
    expect(within(flagshipNav).queryByRole("link", { name: /^Governed AI & Workflow Systems$/i })).not.toBeInTheDocument();
    expect(within(flagshipNav).queryByRole("link", { name: /^Spec-Driven Full-Stack Platforms$/i })).not.toBeInTheDocument();
    expect(within(flagshipNav).getByRole("link", { name: /^OpsFlow AI$/i })).toHaveAttribute(
      "href",
      ROUTES.opsFlow,
    );
    expect(within(flagshipNav).getByRole("link", { name: /^Free Business Utilities$/i })).toHaveAttribute(
      "href",
      ROUTES.utilities,
    );
    expect(within(flagshipNav).getByRole("link", { name: /^Prooflyn$/i })).toHaveAttribute("href", ROUTES.trustTap);
    expect(within(flagshipNav).getByRole("link", { name: /^Synapse$/i })).toHaveAttribute("href", ROUTES.synapse);
    expect(within(flagshipNav).getByRole("link", { name: /^Terminal$/i })).toHaveAttribute("href", ROUTES.terminal);
    expect(within(flagshipNav).queryByRole("link", { name: /^Custom AI Pipelines$/i })).not.toBeInTheDocument();
    expect(within(engineeringNav).getByRole("link", { name: /^Governed AI & Workflow Systems$/i })).toHaveAttribute(
      "href",
      ROUTES.aiSolutions,
    );
    expect(within(engineeringNav).getByRole("link", { name: /^Spec-Driven Full-Stack Platforms$/i })).toHaveAttribute(
      "href",
      ROUTES.webApplications,
    );
    expect(within(engineeringNav).getByRole("link", { name: /^B2B Web Applications$/i })).toHaveAttribute(
      "href",
      "/services/web-application-development",
    );
    expect(within(engineeringNav).getByRole("link", { name: /^B2B Web Applications$/i })).not.toHaveAttribute(
      "href",
      ROUTES.webApplications,
    );
    expect(within(engineeringNav).queryByRole("link", { name: /^Mobile Application Development$/i })).not.toBeInTheDocument();
    expect(within(companyNav).getByRole("link", { name: /^About Us$/i })).toHaveAttribute("href", ROUTES.about);
    expect(within(companyNav).getByRole("link", { name: /^Client Work$/i })).toHaveAttribute("href", ROUTES.caseStudies);
    expect(within(companyNav).getByRole("link", { name: /^Testimonials$/i })).toHaveAttribute("href", ROUTES.testimonials);
    expect(within(companyNav).queryByRole("link", { name: /^Services$/i })).not.toBeInTheDocument();
    expect(within(companyNav).getByRole("link", { name: /Jobs/i })).toHaveAttribute("href", ROUTES.jobs);
    expect(within(companyNav).getByRole("link", { name: /^FAQ$/i })).toHaveAttribute("href", ROUTES.faq);
    expect(within(companyNav).getByRole("link", { name: /^Blog$/i })).toHaveAttribute("href", ROUTES.technicalLedger);
    expect(within(companyNav).getByRole("link", { name: /^Contact$/i })).toHaveAttribute("href", ROUTES.contact);
    expect(within(companyNav).queryByRole("link", { name: /^Privacy$/i })).not.toBeInTheDocument();
    expect(within(companyNav).queryByRole("link", { name: /^Terms$/i })).not.toBeInTheDocument();

    const socialLinks = within(socialIcons).getAllByRole("link");
    for (const link of socialLinks) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.querySelector("svg")).toBeTruthy();
    }
    expect(within(socialIcons).getByRole("link", { name: /^LinkedIn$/i })).toHaveAttribute("href", SITE_LINKEDIN_URL);
    expect(within(socialIcons).getByRole("link", { name: /^Instagram$/i })).toHaveAttribute("href", SITE_INSTAGRAM_URL);
    expect(within(socialIcons).getByRole("link", { name: /^YouTube$/i })).toHaveAttribute("href", SITE_YOUTUBE_URL);
    expect(within(socialIcons).getByRole("link", { name: /^GitHub$/i })).toHaveAttribute("href", SITE_GITHUB_URL);
    expect(within(socialIcons).getByRole("link", { name: /^Facebook$/i })).toHaveAttribute("href", SITE_FACEBOOK_URL);
    expect(within(socialIcons).queryByRole("link", { name: /^Twitter$/i })).not.toBeInTheDocument();
    expect(within(legalCell).getAllByRole("link").map((link) => link.textContent)).toEqual([
      ...SITE_FOOTER_BOTTOM_LEGAL_LINK_LABELS,
    ]);
    expect(within(legalCell).getByRole("link", { name: /^Sitemap$/i })).toHaveAttribute("href", ROUTES.sitemap);
  });

  it("uses high-contrast logo artwork in dark mode", () => {
    window.localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, "dark");
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByRole("img", { name: COMMITERS_HEADER_LOGO_ALT })).toHaveAttribute(
      "src",
      COMMITERS_FOOTER_LOGO_DARK_SRC,
    );
  });

  it("highlights the active route in the navigation columns", () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={["/work"]}>
          <Footer />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByTestId("footer-nav-column-company").querySelector("a.active")).toHaveTextContent("Client Work");
  });
});
