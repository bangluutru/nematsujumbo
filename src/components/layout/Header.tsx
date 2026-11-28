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

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--seal-border)] bg-[var(--washi-bg)]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-left no-underline"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--torii)]/35 bg-[var(--washi-card)] shadow-xs">
              <ToriiIcon size={24} />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold leading-none text-[var(--ink)]">
                  {t.brand.name}
                </span>
                <span className="hanko-seal px-1.5 py-0.5 text-[10px] leading-none">縁</span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{t.brand.subtitle}</p>
            </div>
          </a>

          {/* Countdown + Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {daysLeft > 0 && (
              <div className="hidden items-center gap-1.5 rounded-full border border-[var(--kinpaku)]/40 bg-[var(--kinpaku-soft)] px-3 py-1 text-xs font-semibold text-[var(--kinpaku-text)] md:inline-flex">
                <span>{t.brand.countdownPrefix}</span>
                <span className="font-ticket text-sm font-bold text-[var(--torii-text)]">
                  {daysLeft}
                </span>
                <span>{t.brand.daysLeft}</span>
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
                    className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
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

        {/* Semantic Main Navigation (single scrollable row on mobile) */}
        <nav aria-label="Main sections" className="-mx-4 flex overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          <ul className="flex min-w-max items-center gap-1.5">
            {navItems.map(({ id, label, Icon }) => {
              const active = activeSection === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    aria-current={active ? 'location' : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'border-[var(--torii)] bg-[var(--torii-soft)] text-[var(--torii-text)]'
                        : 'border-transparent bg-transparent text-[var(--ink-secondary)] hover:border-[var(--seal-border)] hover:bg-[var(--washi-card)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Icon size={17} />
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
