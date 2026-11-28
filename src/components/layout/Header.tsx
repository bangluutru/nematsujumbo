import { useEffect, useRef, useState } from 'react';
import { DICT, type Lang } from '../../i18n';
import {
  ToriiIcon,
  OmikujiBoxIcon,
  EhoCompassIcon,
  TicketVaultIcon,
  DiceSimIcon,
  StoryScrollIcon,
  MenuLinesIcon,
} from '../icons';

export type SectionId = 'numerology' | 'map' | 'history' | 'lab' | 'culture';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

function getDaysRemaining2026(): number {
  const now = new Date();
  const saleEnd = new Date('2026-12-25T23:59:59+09:00');
  const diffMs = saleEnd.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

/**
 * Compact single-row responsive Header adhering to Modern Web Guidance `navbar`:
 * - Mobile (< 768px): compact single bar (< 56px, < 8% viewport height); primary
 *   navigation lives in the thumb-zone MobileBottomNav.
 * - Tablet/Desktop (>= 768px): single semantic <nav> that measures `scrollWidth <= clientWidth`
 *   to switch automatically between native Popover menu and inline links without hard breakpoints.
 */
export function Header({ lang, onChangeLang, activeSection, onNavigate }: HeaderProps) {
  const t = DICT[lang];
  const daysLeft = getDaysRemaining2026();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastWidthRef = useRef<number>(0);
  const [isWide, setIsWide] = useState(false);

  const navItems: Array<{ id: SectionId; label: string; Icon: typeof OmikujiBoxIcon }> = [
    { id: 'numerology', label: t.nav.numerology, Icon: OmikujiBoxIcon },
    { id: 'map', label: t.nav.map, Icon: EhoCompassIcon },
    { id: 'history', label: t.nav.history, Icon: TicketVaultIcon },
    { id: 'lab', label: t.nav.lab, Icon: DiceSimIcon },
    { id: 'culture', label: t.nav.culture, Icon: StoryScrollIcon },
  ];

  useEffect(() => {
    if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return;
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const measure = (force = false) => {
      const currentWidth = header.clientWidth;
      // On phones (< 768px), mobile bottom nav handles primary sections
      if (currentWidth < 768) {
        setIsWide(false);
        menu.setAttribute('popover', 'auto');
        lastWidthRef.current = currentWidth;
        return;
      }
      if (!force && !header.classList.contains('is-wide') && currentWidth <= lastWidthRef.current) {
        return;
      }
      lastWidthRef.current = currentWidth;

      const wasOpen = menu.matches(':popover-open') || menu.classList.contains(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      if (fitsInline) {
        setIsWide(true);
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        setIsWide(false);
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore popover state error
          }
        }
      }
      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    measure(true);
    const ro = new ResizeObserver(() => measure(false));
    ro.observe(header);
    ro.observe(menu);
    return () => ro.disconnect();
  }, [lang]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    const menu = menuRef.current;
    if (menu && !isWide && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if not open
      }
    }
    onNavigate(id);
  };

  const menuPopoverProps = isWide ? {} : ({ popover: 'auto' } as Record<string, string>);

  return (
    <header ref={headerRef} className={`site-header${isWide ? ' is-wide' : ''}`}>
      <div ref={innerRef} className="header-inner">
        {/* Brand Lockup */}
        <a
          href="#top"
          className="flex min-h-[40px] items-center gap-2 text-left no-underline"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--torii)]/35 bg-[var(--washi-card)] shadow-xs">
            <ToriiIcon size={21} />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold leading-none text-[var(--ink)] sm:text-lg">
                {lang === 'ja' ? 'ジャンボ縁' : 'Jumbo Enishi'}
                <span className="brand-year"> 2026</span>
              </span>
              <span className="hanko-seal px-1.5 py-0.5 text-[10px] leading-none">縁</span>
            </div>
            <p className="brand-subtitle mt-0.5 text-[11px] text-[var(--ink-muted)]">
              {t.brand.subtitle}
            </p>
          </div>
        </a>

        {/* Desktop / Tablet Adaptive Semantic Navigation (`navbar` + `scrollspy`) */}
        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="menu-button"
            aria-controls="site-menu"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
          >
            <MenuLinesIcon size={18} />
            <span>{lang === 'ja' ? 'メニュー' : lang === 'en' ? 'Menu' : 'Mục lục'}</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu" {...menuPopoverProps}>
            {navItems.map(({ id, label, Icon }) => {
              const active = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleLinkClick(e, id)}
                    aria-current={active ? 'location' : undefined}
                  >
                    <Icon size={16} />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions: Countdown + Language Switcher */}
        <div className="flex items-center gap-2">
          {daysLeft > 0 && (
            <div className="header-countdown hidden items-center gap-1 rounded-full border border-[var(--kinpaku)]/40 bg-[var(--kinpaku-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--kinpaku-text)] 2xl:inline-flex">
              <span>{t.brand.countdownPrefix}</span>
              <span className="font-ticket text-xs font-bold text-[var(--torii-text)]">
                {daysLeft}
              </span>
              <span>{lang === 'ja' ? '日' : lang === 'en' ? 'd left' : 'ngày'}</span>
            </div>
          )}

          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-full border border-[var(--seal-border-strong)] bg-[var(--washi-card)] p-0.5"
          >
            {(['vi', 'ja', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`min-h-[34px] rounded-full px-2.5 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-[var(--torii)] text-white shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {code === 'vi' ? 'VI' : code === 'ja' ? '日本語' : 'EN'}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
