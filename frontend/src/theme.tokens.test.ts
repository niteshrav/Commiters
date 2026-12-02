import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { BRAND_LOGO_FOOTER_HEIGHT_PX, BRAND_LOGO_HEADER_HEIGHT_PX } from "./lib/brandDisplay";
import { LOGO_CSS_VARIABLES, LOGO_THEME } from "./lib/themeColors";

const __dirname = dirname(fileURLToPath(import.meta.url));

describe("theme CSS tokens", () => {
  const css = readFileSync(join(__dirname, "styles.css"), "utf8");
  const darkCss = readFileSync(join(__dirname, "styles", "themeDark.css"), "utf8");
  const auditCss = readFileSync(join(__dirname, "styles", "aiOperationalAudit.css"), "utf8");
  const aiSolutionsCss = readFileSync(join(__dirname, "styles", "aiSolutions.css"), "utf8");
  const serviceDetailCss = readFileSync(join(__dirname, "styles", "serviceDetail.css"), "utf8");
  const webApplicationsCss = readFileSync(join(__dirname, "styles", "webApplications.css"), "utf8");
  const homeDemoCss = readFileSync(join(__dirname, "styles", "homeDemo.css"), "utf8");
  const studioProductCss = readFileSync(join(__dirname, "styles", "studioProduct.css"), "utf8");
  const trustTapCss = readFileSync(join(__dirname, "styles", "trustTap.css"), "utf8");
  const workCaseStudyCss = readFileSync(join(__dirname, "styles", "workCaseStudy.css"), "utf8");

  it("uses white canvas and site button tokens in :root", () => {
    expect(css).toContain(`--page-background: ${LOGO_THEME.pageBackground}`);
    expect(css).toContain(`--stitch-blue: ${LOGO_THEME.stitchBlue}`);
    expect(css).toContain("--max-width: 100%");
    expect(css).toContain("--site-gutter: 3cm");
    expect(LOGO_THEME.pageBackground).toBe("#ffffff");
  });

  it("applies Stitch blue on primary buttons and links", () => {
    expect(css).toMatch(/\.btn-primary\s*\{[\s\S]*?var\(--site-btn-primary-bg/);
    expect(css).toMatch(/\.btn-secondary\s*\{[\s\S]*?var\(--site-btn-secondary-bg/);
    expect(css).toMatch(/\.quote-link\s*\{[\s\S]*?var\(--stitch-blue/);
    expect(css).toContain(".stitch-home-hero");
  });

  it("styles bold full-opacity header and footer logos", () => {
    expect(css).toContain(`--brand-logo-header-height: ${BRAND_LOGO_HEADER_HEIGHT_PX}px`);
    expect(css).toContain(`--brand-logo-footer-height: ${BRAND_LOGO_FOOTER_HEIGHT_PX}px`);
    expect(css).toMatch(/\.brand-logo--display\s*\{[\s\S]*?opacity:\s*1/);
  });

  it("keeps themeColors and styles.css :root in sync", () => {
    for (const [name, value] of Object.entries(LOGO_CSS_VARIABLES)) {
      expect(css).toContain(`${name}: ${value};`);
    }
  });

  it("defines dark surfaces, readable text, and dark-mode coverage for page styles", () => {
    expect(darkCss).toContain('html[data-theme="dark"]');
    expect(darkCss).toContain("--page-background: #0b1120;");
    expect(darkCss).toContain("--text: #f3f6fc;");
    expect(darkCss).toContain(".home-demo-page");
    expect(darkCss).toContain(".footer-blackbook-social-link");
    expect(darkCss).toContain(".case-studies-page .case-studies-intro-title");
    expect(darkCss).toContain(".case-studies-bottom-cta-inner");
    expect(darkCss).toContain(".about-founder-quote");
    expect(darkCss).toContain(".trusttap-bottom-cta-inner");
    expect(darkCss).toContain(".opsflow-panel-card .opsflow-trust");
    expect(darkCss).toContain(".work-case-study");
    expect(darkCss).toContain(".cookie-consent-banner");
  });

  it("covers dark surfaces and controls on the recent chat and work features", () => {
    for (const selector of [
      ".site-chat-panel .site-chat-prompts button",
      ".site-chat-panel .site-chat-send",
      ".work-case-study .wcs-sticky",
      ".wcs-stack-item",
      ".work-featured-card",
      ".work-project-card",
      ".work-final-cta-inner",
    ]) {
      expect(darkCss).toContain(selector);
    }
    expect(darkCss).toContain("--wcs-navy: var(--text);");
  });

  it("keeps oversized homepage hero and planner wrappers transparent in dark mode", () => {
    const homeDarkSurfaceSelectors = darkCss.match(
      /html\[data-theme="dark"\] \.home-demo-page :is\(\s*([\s\S]*?)\s*\)\s*\{\s*color:\s*var\(--ink\);/,
    )?.[1];
    expect(homeDarkSurfaceSelectors).toBeDefined();
    expect(homeDarkSurfaceSelectors).not.toMatch(/^\s*\.hero\s*,?\s*$/m);
    expect(homeDarkSurfaceSelectors).not.toMatch(/^\s*\.finder\s*,?\s*$/m);
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.home-demo-page \.hero,\s*html\[data-theme="dark"\] \.home-demo-page \.finder\s*\{\s*background:\s*transparent;\s*box-shadow:\s*none;/,
    );
    expect(darkCss).toContain('[class*="card"]:not(.cards)');
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.studio-product-page\s*\{[^}]*background:\s*var\(--page-background\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.open-positions-hero-band\s*\{\s*background:\s*var\(--page-background\);/,
    );
  });

  it("uses dark surfaces for service category badges in dark mode", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.services-overview-page \.services-overview-offering-tag\s*\{\s*color:\s*var\(--stitch-blue\);\s*background-color:\s*var\(--surface-soft\);\s*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.services-overview-page :is\(\.services-overview-card-icon, \.services-overview-capability-icon\)\s*\{\s*color:\s*var\(--stitch-blue\);/,
    );
  });

  it("keeps hovered and focused mega-menu links readable in dark mode", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.nav-item-dropdown-panel \.nav-dropdown-link\.nav-dropdown-link--stacked:is\(\s*:hover,\s*:focus-visible,\s*\.active,\s*\.nav-dropdown-link--active\s*\)\s*\{\s*color:\s*var\(--text\);\s*background:\s*var\(--surface-soft\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.nav-item-dropdown-panel \.nav-dropdown-link\.nav-dropdown-link--stacked:is\([\s\S]*?\)\s*\.nav-dropdown-link-description\s*\{\s*color:\s*var\(--body-text\);/,
    );
  });

  it("uses readable dark surfaces across the audit page and shared icon tiles", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.audit-page \.audit-float:not\(\.audit-float--note\)\s*\{\s*color:\s*var\(--text\);\s*background:\s*var\(--surface-soft\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.audit-page \.audit-pricing-market\s*\{\s*background:\s*var\(--surface-soft\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.audit-page \.audit-engage\s*\{\s*color:\s*var\(--text\);\s*background:\s*var\(--surface\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.route-shell :is\([\s\S]*?\.services-overview-capability-icon,[\s\S]*?\.webapp-card-icon\s*\)\s*\{\s*background-color:\s*var\(--surface-soft\);\s*border:\s*1px solid var\(--border\);/,
    );
    expect(auditCss).toMatch(/\.audit-float--insight\s*\{\s*left:\s*4%;\s*bottom:\s*20%;/);
    expect(auditCss).toMatch(/\.audit-float--note\s*\{\s*right:\s*2%;\s*bottom:\s*0;\s*max-width:\s*9rem;/);
  });

  it("keeps the AI solutions mockup and technology logos visible in dark mode", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.aisol-page :is\(\.aisol-float, \.aisol-stack-badge\)\s*\{\s*color:\s*var\(--text\);\s*background:\s*var\(--surface-soft\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.aisol-page \.aisol-stack-badge img,[\s\S]*?filter:\s*brightness\(0\) invert\(1\);/,
    );
    expect(darkCss).toContain(".aisol-dash-side");
    expect(darkCss).toContain(".aisol-page .aisol-engage");
    expect(aiSolutionsCss).toContain(".aisol-stack-badge img");
  });

  it("restyles service-detail panels and brightens technology logos in dark mode", () => {
    expect(darkCss).toContain(".svc-detail-plan-timeline-list li");
    expect(darkCss).toContain(".svc-detail-plan-pricing-item");
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.service-detail-page \.svc-detail-tech-card img\s*\{\s*filter:\s*brightness\(0\) invert\(1\);/,
    );
    expect(serviceDetailCss).toContain(".svc-detail-tech-card img");
  });

  it("keeps the web-applications section wrappers transparent in dark mode", () => {
    expect(darkCss).toContain('[class*="card"]:not(.cards):not(.webapp-cards):not(.dm-card-grid)');
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.webapp-page \.webapp-stack\.bg-white\\\/80\s*\{\s*background:\s*transparent;\s*border:\s*0;\s*box-shadow:\s*none;/,
    );
    expect(webApplicationsCss).toMatch(
      /\.webapp-stack\s*\{[^}]*background:\s*none;[^}]*border:\s*none;[^}]*box-shadow:\s*none;/,
    );
  });

  it("uses readable dark surfaces across the insurance and digital marketing studios", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.service-detail-page \.dm-studio :is\([\s\S]*?\.dm-card-grid article,[\s\S]*?\.dm-metrics li\s*\)\s*\{\s*color:\s*var\(--text\);\s*background-color:\s*var\(--surface\);\s*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.service-detail-page \.dm-studio \.dm-funnel button\s*\{\s*color:\s*var\(--text\);\s*background-color:\s*var\(--surface\);\s*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.service-detail-page \.dm-studio \.dm-stack img\s*\{\s*filter:\s*brightness\(0\) invert\(1\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.service-detail-page \.dm-studio \.dm-mark rect\s*\{\s*fill:\s*var\(--surface-soft\);\s*stroke:\s*var\(--border\);/,
    );
  });

  it("uses readable dark surfaces for the web-applications project brief", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.webapp-page\s*\{[^}]*--webapp-blue:\s*var\(--stitch-blue\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.webapp-page \.webapp-engage\s*\{\s*color:\s*var\(--text\);\s*background:\s*var\(--surface\);\s*border:\s*1px solid var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.webapp-page :is\(\.webapp-engage-checks, \.webapp-engage-code\)\s*\{\s*background:\s*var\(--surface-soft\);\s*border:\s*1px solid var\(--border\);\s*box-shadow:\s*none;/,
    );
  });

  it("places the project summary after the planner on narrow screens", () => {
    expect(homeDemoCss).toMatch(
      /@media\(max-width:1090px\)\s*\{\s*\.home-demo-page \.planner-body\s*\{\s*display:flex;\s*flex-direction:column;\s*align-items:stretch\s*\}\s*\.home-demo-page \.planner-main\s*\{\s*width:100%\s*\}\s*\.home-demo-page \.planner-summary\s*\{\s*position:static;\s*order:1\s*\}/,
    );
  });

  it("uses readable dark-mode colors for the project summary card", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.home-demo-page \.planner-summary\s*\{\s*color:\s*var\(--ink\);\s*background-color:\s*var\(--surface\);\s*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.home-demo-page :is\(\.summary-lead, \.srow span\)\s*\{\s*color:\s*var\(--muted\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.home-demo-page \.srow\s*\{\s*border-color:\s*var\(--border\);/,
    );
  });

  it("keeps Prooflyn, case-study logos, About, and Studio product pages legible in dark mode", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.trusttap-page \.trusttap-bottom-cta-inner\s*\{\s*background:\s*transparent;\s*border-color:\s*transparent;\s*box-shadow:\s*none;/,
    );
    expect(trustTapCss).toMatch(
      /\.trusttap-step:not\(:last-child\)::after\s*\{[^}]*font-size:\s*2rem;[^}]*line-height:\s*1;/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.trusttap-page \.trusttap-step:not\(:last-child\)::after\s*\{[^}]*width:\s*36px;[^}]*background:\s*var\(--stitch-blue\);[^}]*text-shadow:/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.work-case-study \.wcs-stack-item img\s*\{\s*filter:\s*brightness\(0\) invert\(1\);/,
    );
    expect(workCaseStudyCss).toContain(".wcs-stack-item img");
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.brand-watermark\s*\{\s*filter:\s*brightness\(0\) invert\(1\);\s*opacity:\s*0\.16;/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.about-principle-icon--navy\s*\{\s*color:\s*var\(--stitch-blue\);\s*background:\s*var\(--surface-soft\);/,
    );
    expect(css).toContain("left: 11px;");
    expect(css).toContain("right: calc(25% - 26px);");
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.about-journey-track::before\s*\{\s*background:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.studio-product-page :is\(\.sp-card, \.sp-steps li\)\s*\{[^}]*background:\s*var\(--surface\);[^}]*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toContain(".studio-product-page .sp-btn.secondary");
    expect(studioProductCss).toContain(".studio-product-page .sp-card");
  });

  it("keeps FAQ navigation, dividers, and CTA readable in dark mode", () => {
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.faq-page\s*\{\s*background:\s*var\(--page-background\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.faq-page \.faq-sidebar-link:hover,\s*html\[data-theme="dark"\] \.faq-page \.faq-sidebar-link:focus-visible,\s*html\[data-theme="dark"\] \.faq-page \.faq-sidebar-link--active\s*\{[^}]*color:\s*var\(--stitch-blue\);[^}]*background:\s*var\(--surface-soft\);[^}]*border-left-color:\s*var\(--stitch-blue\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.faq-page \.faq-accordion-list,\s*html\[data-theme="dark"\] \.faq-page \.faq-accordion-item,\s*html\[data-theme="dark"\] \.faq-page \.faq-bottom-cta-box\s*\{\s*border-color:\s*var\(--border\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.faq-page \.faq-bottom-cta-btn\s*\{\s*color:\s*var\(--page-background\);/,
    );
    expect(darkCss).toMatch(
      /html\[data-theme="dark"\] \.faq-page :is\([\s\S]*?\.faq-bottom-cta-btn\s*\):focus-visible\s*\{\s*outline-color:\s*var\(--stitch-blue\);/,
    );
  });
});
