import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useNavbarContent } from "../lib/cms/hooks";
import {
  NAV_CTA_LABEL,
  NAV_CTA_TO,
  NAV_DROPDOWN_ITEM_ACCENT_CLASS,
  NAV_DROPDOWN_ITEM_BADGE_CLASS,
  NAV_DROPDOWN_ITEM_CLASS,
  NAV_DROPDOWN_ITEM_DESC_CLASS,
  NAV_DROPDOWN_ITEM_TITLE_CLASS,
  NAV_DROPDOWN_LINK_CLASS,
  isExternalNavHref,
  navDropdownPanelClassName,
  resolveNavDropdownPanelPosition,
  resolveNavDropdownPanelSize,
  type DesktopHeaderNavEntry,
  type NavDropdownConfig,
  type NavDropdownIconId,
  type NavDropdownLink,
  type PrimaryNavItem,
  resolveDesktopHeaderNav,
} from "../lib/navSections";
import { COMMITERS_HEADER_LOGO_DARK_SRC, COMMITERS_HEADER_LOGO_SRC } from "../lib/siteBrand";
import { HEADER_BRAND_CLASS, HEADER_SHELL_CLASS } from "../lib/siteBrandChrome";
import BrandLogo from "./BrandLogo";
import MobileNavDrawer from "./MobileNavDrawer";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import {
  IconAutomationSpark,
  IconBolt,
  IconChartLine,
  IconCheckCircle,
  IconClose,
  IconCloud,
  IconDatabase,
  IconExternalLink,
  IconGlobe,
  IconDocument,
  IconLayers,
  IconList,
  IconLock,
  IconMenu,
  IconRocket,
  IconShieldCheck,
  IconTarget,
  IconUsers,
  IconWorkflow,
} from "./icons";
import { handleInPageProductHashClick } from "../lib/inPageProductHashNav";
import {
  HEADER_DRAWER_OPEN_CLASS,
  HEADER_MENU_BTN_TESTID,
  HEADER_MENU_CLOSE_LABEL,
  HEADER_MENU_OPEN_LABEL,
  MOBILE_NAV_DRAWER_TESTID,
} from "../lib/mobileNavDrawer";

const MEGA_CLOSE_DELAY_MS = 140;

type DropdownPanelPosition = {
  top: number;
  left: number;
};

const NAV_DROPDOWN_ICONS: Record<NavDropdownIconId, typeof IconShieldCheck> = {
  shield: IconShieldCheck,
  layers: IconLayers,
  rocket: IconRocket,
  workflow: IconWorkflow,
  document: IconDocument,
  users: IconUsers,
  target: IconTarget,
  bolt: IconBolt,
  check: IconCheckCircle,
  list: IconList,
  lock: IconLock,
  database: IconDatabase,
  cloud: IconCloud,
  globe: IconGlobe,
  external: IconExternalLink,
  chart: IconChartLine,
  sparkles: IconAutomationSpark,
};

type NavItemDropdownPanelProps = {
  config: NavDropdownConfig;
  anchorRef: React.RefObject<HTMLElement | null>;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
};

function NavDropdownItemLink({
  link,
  onNavigate,
  role,
}: {
  link: NavDropdownLink;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  role?: "menuitem";
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const Icon = NAV_DROPDOWN_ICONS[link.icon];
  const itemClass = `${NAV_DROPDOWN_LINK_CLASS} nav-dropdown-link--stacked ${
    link.accent === "blue" ? NAV_DROPDOWN_ITEM_ACCENT_CLASS : NAV_DROPDOWN_ITEM_CLASS
  }`;
  const content = (
    <>
      <span className={`nav-dropdown-link-heading ${NAV_DROPDOWN_ITEM_TITLE_CLASS}`}>
        <Icon width={16} height={16} aria-hidden className="nav-dropdown-link-icon" />
        <span className={`nav-dropdown-link-label ${NAV_DROPDOWN_ITEM_TITLE_CLASS}`}>{link.label}</span>
      </span>
      <span className={`nav-dropdown-link-description ${NAV_DROPDOWN_ITEM_DESC_CLASS}`}>{link.description}</span>
      {link.badge ? <span className={`nav-dropdown-link-badge ${NAV_DROPDOWN_ITEM_BADGE_CLASS}`}>{link.badge}</span> : null}
    </>
  );

  if (isExternalNavHref(link.to, link.external)) {
    return (
      <a
        href={link.to}
        role={role}
        className={itemClass}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      to={link.to}
      role={role}
      className={itemClass}
      onClick={(event) => {
        onNavigate(event);
        handleInPageProductHashClick(event, link.to, location.pathname, navigate);
      }}
    >
      {content}
    </Link>
  );
}

function NavItemDropdownPanel({
  config,
  anchorRef,
  onNavigate,
  onPointerEnter,
  onPointerLeave,
}: NavItemDropdownPanelProps) {
  const [position, setPosition] = useState<DropdownPanelPosition | null>(null);
  const columns = config.columns === 3 ? 3 : config.columns === 2 ? 2 : 1;
  const panelSize = resolveNavDropdownPanelSize(config);
  const groups = config.groups?.length ? config.groups : null;

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;

    const updatePosition = () => {
      const rect = anchor.getBoundingClientRect();
      setPosition(resolveNavDropdownPanelPosition(rect, columns, window.innerWidth, panelSize));
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [anchorRef, columns, config.id, panelSize]);

  if (!position) return null;

  return createPortal(
    <div
      className={navDropdownPanelClassName(config)}
      id={`nav-mega-panel-${config.id}`}
      data-testid={`nav-mega-panel-${config.id}`}
      role="menu"
      style={{ top: position.top, left: position.left }}
      onMouseEnter={onPointerEnter}
      onMouseLeave={onPointerLeave}
    >
      {groups
        ? groups.map((group) => (
            <div key={group.id} className="nav-mega-column" data-testid={`nav-mega-column-${group.id}`}>
              <p className="nav-mega-column-title">{group.label}</p>
              <div className="nav-mega-column-links">
                {group.links.map((link) => (
                  <NavDropdownItemLink key={link.id} link={link} role="menuitem" onNavigate={onNavigate} />
                ))}
              </div>
            </div>
          ))
        : config.links.map((link) => (
            <NavDropdownItemLink key={link.id} link={link} role="menuitem" onNavigate={onNavigate} />
          ))}
    </div>,
    document.body,
  );
}

const NAV_ITEM_ALIGN_END_IDS = new Set(["about"]);

type NavDesktopItemsProps = {
  entries: DesktopHeaderNavEntry[];
  openDropdownId: string | null;
  onOpenDropdown: (id: string) => void;
  onScheduleClose: () => void;
  onCancelClose: () => void;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

function NavDesktopPlainLink({
  item,
  onNavigate,
}: {
  item: PrimaryNavItem;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={() => "nav-primary-link"}
      data-testid={`nav-item-${item.id}`}
      data-nav-emphasis={item.emphasis}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  );
}

function NavDesktopItems({
  entries,
  openDropdownId,
  onOpenDropdown,
  onScheduleClose,
  onCancelClose,
  onNavigate,
}: NavDesktopItemsProps) {
  return (
    <div className="nav-menus-desktop" data-testid="nav-menus-desktop">
      {entries.map((entry) =>
        entry.kind === "link" ? (
          <NavDesktopPlainLink key={entry.item.id} item={entry.item} onNavigate={onNavigate} />
        ) : (
          <NavDesktopDropdownItem
            key={entry.config.id}
            config={entry.config}
            isOpen={openDropdownId === entry.config.id}
            onOpenDropdown={onOpenDropdown}
            onScheduleClose={onScheduleClose}
            onCancelClose={onCancelClose}
            onNavigate={onNavigate}
          />
        ),
      )}
    </div>
  );
}

type NavDesktopDropdownItemProps = {
  config: NavDropdownConfig;
  isOpen: boolean;
  onOpenDropdown: (id: string) => void;
  onScheduleClose: () => void;
  onCancelClose: () => void;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

function NavDesktopDropdownItem({
  config,
  isOpen,
  onOpenDropdown,
  onScheduleClose,
  onCancelClose,
  onNavigate,
}: NavDesktopDropdownItemProps) {
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const alignEnd = NAV_ITEM_ALIGN_END_IDS.has(config.id);

  return (
    <div
      className={["nav-item-dropdown", alignEnd ? "nav-item-dropdown--align-end" : ""].filter(Boolean).join(" ")}
      data-testid={`nav-item-${config.id}`}
      onMouseEnter={() => {
        onCancelClose();
        onOpenDropdown(config.id);
      }}
      onMouseLeave={onScheduleClose}
    >
      <NavLink
        ref={triggerRef}
        to={config.overviewTo}
        end={config.end}
        className={() =>
          ["nav-primary-link", "nav-dropdown-trigger", isOpen ? "nav-dropdown-trigger--open" : ""]
            .filter(Boolean)
            .join(" ")
        }
        data-nav-emphasis={config.emphasis}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={`nav-mega-panel-${config.id}`}
        onMouseEnter={() => onOpenDropdown(config.id)}
        onClick={onNavigate}
      >
        {config.label}
      </NavLink>

      {isOpen ? (
        <NavItemDropdownPanel
          config={config}
          anchorRef={triggerRef}
          onNavigate={onNavigate}
          onPointerEnter={onCancelClose}
          onPointerLeave={onScheduleClose}
        />
      ) : null}
    </div>
  );
}

export default function Navbar() {
  const location = useLocation();
  const closeTimerRef = useRef<number | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { logo, logoAlt } = useNavbarContent();
  const { theme } = useTheme();
  const themedLogo =
    theme === "dark" && logo === COMMITERS_HEADER_LOGO_SRC ? COMMITERS_HEADER_LOGO_DARK_SRC : logo;
  const headerNavEntries = resolveDesktopHeaderNav();

  useEffect(() => {
    setOpenDropdownId(null);
    setMobileMenuOpen(false);
  }, [location.hash, location.pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenDropdownId(null);
      setMobileMenuOpen(false);
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function cancelCloseTimer() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleClose() {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      closeTimerRef.current = null;
    }, MEGA_CLOSE_DELAY_MS);
  }

  function handleNavigate(event: React.MouseEvent<HTMLAnchorElement>) {
    cancelCloseTimer();
    setOpenDropdownId(null);
    setMobileMenuOpen(false);
    const element = event.currentTarget;
    queueMicrotask(() => element?.blur());
  }

  return (
    <header
      className={["header", "header-light", HEADER_SHELL_CLASS, mobileMenuOpen ? HEADER_DRAWER_OPEN_CLASS : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="container header-inner">
        <div className={HEADER_BRAND_CLASS}>
          <BrandLogo onNavigate={handleNavigate} logoSrc={themedLogo} logoAlt={logoAlt} />
        </div>

        <nav className="nav" aria-label="Primary navigation">
          <NavDesktopItems
            entries={headerNavEntries}
            openDropdownId={openDropdownId}
            onOpenDropdown={setOpenDropdownId}
            onScheduleClose={scheduleClose}
            onCancelClose={cancelCloseTimer}
            onNavigate={handleNavigate}
          />
        </nav>

        <div className="header-actions">
          <ThemeToggle testId="theme-toggle-header" />
          <Link
            className="btn btn-primary btn-nav-cta nav-cta-desktop"
            to={NAV_CTA_TO}
            onClick={handleNavigate}
            data-testid="nav-start-project-cta"
          >
            {NAV_CTA_LABEL}
          </Link>
          <button
            type="button"
            className="header-menu-btn"
            data-testid={HEADER_MENU_BTN_TESTID}
            aria-label={mobileMenuOpen ? HEADER_MENU_CLOSE_LABEL : HEADER_MENU_OPEN_LABEL}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_NAV_DRAWER_TESTID}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <IconClose width={22} height={22} /> : <IconMenu width={22} height={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <MobileNavDrawer
          ctaLabel={NAV_CTA_LABEL}
          ctaUrl={NAV_CTA_TO}
          onNavigate={handleNavigate}
        />
      ) : null}
    </header>
  );
}
