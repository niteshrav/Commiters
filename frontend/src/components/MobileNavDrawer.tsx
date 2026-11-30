import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { handleInPageProductHashClick } from "../lib/inPageProductHashNav";
import { SocialBrandIcon } from "./icons";
import { useFooterContent } from "../lib/cms/hooks";
import type { FooterExternalLink } from "../lib/siteFooterCopy";
import ThemeToggle from "./ThemeToggle";
import {
  MOBILE_NAV_BODY_LOCK_CLASS,
  MOBILE_NAV_DRAWER_CLASS,
  MOBILE_NAV_DRAWER_COPYRIGHT,
  MOBILE_NAV_DRAWER_ITEMS,
  MOBILE_NAV_DRAWER_TESTID,
  MOBILE_NAV_OVERLAY_CLASS,
} from "../lib/mobileNavDrawer";
import {
  NAV_DROPDOWN_ITEM_ACCENT_CLASS,
  NAV_DROPDOWN_ITEM_BADGE_CLASS,
  NAV_DROPDOWN_ITEM_CLASS,
  NAV_DROPDOWN_ITEM_DESC_CLASS,
  NAV_DROPDOWN_ITEM_TITLE_CLASS,
  isExternalNavHref,
} from "../lib/navSections";

function DrawerSocialIcon({ label }: { label: string }) {
  return <SocialBrandIcon label={label} width={16} height={16} aria-hidden />;
}

type Props = {
  ctaLabel: string;
  ctaUrl: string;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export default function MobileNavDrawer({ ctaLabel, ctaUrl, onNavigate }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { socialLinks } = useFooterContent();
  const drawerSocialLinks = socialLinks.filter((link): link is FooterExternalLink => link.kind === "external");

  useEffect(() => {
    document.body.classList.add(MOBILE_NAV_BODY_LOCK_CLASS);
    document.body.style.overflow = "hidden";

    return () => {
      document.body.classList.remove(MOBILE_NAV_BODY_LOCK_CLASS);
      document.body.style.overflow = "unset";
    };
  }, []);

  return createPortal(
    <div className={MOBILE_NAV_OVERLAY_CLASS}>
      <div
        className={MOBILE_NAV_DRAWER_CLASS}
        data-testid={MOBILE_NAV_DRAWER_TESTID}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="nav-mobile-drawer-nav" aria-label="Mobile navigation links">
          {MOBILE_NAV_DRAWER_ITEMS.map((item) => {
            if ("children" in item) {
              const isOpen = expandedId === item.id;
              const panelId = `nav-mobile-drawer-panel-${item.id}`;
              return (
                <div key={item.id} className="nav-mobile-drawer-group" data-testid={`nav-mobile-drawer-group-${item.id}`}>
                  <button
                    type="button"
                    className={[
                      "nav-mobile-drawer-link",
                      "nav-mobile-drawer-link--button",
                      isOpen ? "nav-mobile-drawer-link--open" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedId((current) => (current === item.id ? null : item.id))}
                  >
                    {item.label}
                  </button>
                  {isOpen ? (
                    <div id={panelId} className="nav-mobile-drawer-subnav">
                      {item.sections?.length
                        ? item.sections.map((section) => (
                            <div
                              key={section.id}
                              className="nav-mobile-drawer-section"
                              data-testid={`nav-mobile-drawer-section-${section.id}`}
                            >
                              <p className="nav-mobile-drawer-section-title">{section.label}</p>
                              {section.links.map((child) => {
                                const itemClass = `nav-mobile-drawer-sublink nav-dropdown-link--stacked ${
                                  child.accent === "blue" ? NAV_DROPDOWN_ITEM_ACCENT_CLASS : NAV_DROPDOWN_ITEM_CLASS
                                }`;
                                const copy = (
                                  <>
                                    <span className={`nav-dropdown-link-label ${NAV_DROPDOWN_ITEM_TITLE_CLASS}`}>
                                      {child.label}
                                    </span>
                                    <span className={`nav-dropdown-link-description ${NAV_DROPDOWN_ITEM_DESC_CLASS}`}>
                                      {child.description}
                                    </span>
                                    {child.badge ? (
                                      <span className={`nav-dropdown-link-badge ${NAV_DROPDOWN_ITEM_BADGE_CLASS}`}>
                                        {child.badge}
                                      </span>
                                    ) : null}
                                  </>
                                );
                                return isExternalNavHref(child.to, child.external) ? (
                                  <a
                                    key={child.id}
                                    href={child.to}
                                    className={itemClass}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={onNavigate}
                                  >
                                    {copy}
                                  </a>
                                ) : (
                                  <NavLink
                                    key={child.id}
                                    to={child.to}
                                    className={itemClass}
                                    onClick={(event) => {
                                      onNavigate(event);
                                      handleInPageProductHashClick(event, child.to, location.pathname, navigate);
                                    }}
                                  >
                                    {copy}
                                  </NavLink>
                                );
                              })}
                            </div>
                          ))
                        : item.children.map((child) => {
                            const itemClass = `nav-mobile-drawer-sublink nav-dropdown-link--stacked ${
                              child.accent === "blue" ? NAV_DROPDOWN_ITEM_ACCENT_CLASS : NAV_DROPDOWN_ITEM_CLASS
                            }`;
                            const copy = (
                              <>
                                <span className={`nav-dropdown-link-label ${NAV_DROPDOWN_ITEM_TITLE_CLASS}`}>{child.label}</span>
                                <span className={`nav-dropdown-link-description ${NAV_DROPDOWN_ITEM_DESC_CLASS}`}>
                                  {child.description}
                                </span>
                                {child.badge ? (
                                  <span className={`nav-dropdown-link-badge ${NAV_DROPDOWN_ITEM_BADGE_CLASS}`}>{child.badge}</span>
                                ) : null}
                              </>
                            );
                            return isExternalNavHref(child.to, child.external) ? (
                              <a
                                key={child.id}
                                href={child.to}
                                className={itemClass}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={onNavigate}
                              >
                                {copy}
                              </a>
                            ) : (
                              <NavLink
                                key={child.id}
                                to={child.to}
                                className={itemClass}
                                onClick={(event) => {
                                  onNavigate(event);
                                  handleInPageProductHashClick(event, child.to, location.pathname, navigate);
                                }}
                              >
                                {copy}
                              </NavLink>
                            );
                          })}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.to}
                className="nav-mobile-drawer-link"
                data-testid={`nav-mobile-drawer-link-${item.id}`}
                onClick={onNavigate}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="nav-mobile-drawer-footer">
          <div className="nav-mobile-drawer-appearance">
            <span>Appearance</span>
            <ThemeToggle testId="theme-toggle-mobile-drawer" />
          </div>
          <Link className="btn btn-primary nav-mobile-cta" to={ctaUrl} onClick={onNavigate} data-testid="nav-start-project-cta-mobile">
            {ctaLabel}
          </Link>
          <div className="nav-mobile-socials" data-testid="nav-mobile-socials">
            {drawerSocialLinks.map((link) => (
              <a
                key={link.label}
                className="nav-mobile-social-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <DrawerSocialIcon label={link.label} />
              </a>
            ))}
          </div>
          <p className="nav-mobile-copyright">{MOBILE_NAV_DRAWER_COPYRIGHT}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
