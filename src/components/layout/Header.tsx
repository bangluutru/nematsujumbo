import { DICT, type Lang } from '../../i18n';
import {
  ToriiIcon,
  OmikujiBoxIcon,
  EhoCompassIcon,
  TicketVaultIcon,
  DiceSimIcon,
  StoryScrollIcon,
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
 * Compact single-row responsive Header:
 * - Desktop (>= 1024px): all 5 sections spread cleanly inline on one row — no menu toggle needed.
 * - Tablet & Mobile (< 1024px): single uncluttered top bar (Brand + Countdown on tablet + Language);
 *   primary section navigation moves down to the thumb-zone MobileBottomNav.
 */
export function Header({ lang, onChangeLang, activeSection, onNavigate }: HeaderProps) {
  const t = DICT[lang];
  const daysLeft = getDaysRemaining2026();

  const navItems: Array<{ id: SectionId; label: string; Icon: typeof OmikujiBoxIcon }> = [
    { id: 'numerology', label: t.nav.numerology, Icon: OmikujiBoxIcon },
    { id: 'map', label: t.nav.map, Icon: EhoCompassIcon },
    { id: 'history', label: t.nav.history, Icon: TicketVaultIcon },
    { id: 'lab', label: t.nav.lab, Icon: DiceSimIcon },
    { id: 'culture', label: t.nav.culture, Icon: StoryScrollIcon },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Brand Lockup */}
        <a
          href="#top"
          className="flex min-h-[40px] shrink-0 items-center gap-2 text-left no-underline"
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

        {/* Desktop Inline Semantic Navigation (>= 1024px) */}
        <nav className="site-nav" aria-label="Primary">
          <ul className="site-menu">
            {navItems.map(({ id, label, Icon }) => {
              const active = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleLinkClick(e, id)}
                    aria-current={active ? 'location' : undefined}
                  >
                    <Icon size={16} className="site-menu-icon shrink-0" />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions: Countdown (Tablet & Wide Desktop) + Language Switcher */}
        <div className="flex shrink-0 items-center gap-2">
          {daysLeft > 0 && (
            <div className="header-countdown hidden items-center gap-1 rounded-full border border-[var(--kinpaku)]/40 bg-[var(--kinpaku-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--kinpaku-text)] md:inline-flex lg:hidden 2xl:inline-flex">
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
