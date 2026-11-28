import { DICT, type Lang } from '../../i18n';
import type { SectionId } from './Header';
import {
  OmikujiBoxIcon,
  EhoCompassIcon,
  TicketVaultIcon,
  DiceSimIcon,
  StoryScrollIcon,
} from '../icons';

interface MobileBottomNavProps {
  lang: Lang;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const SHORT_LABELS: Record<Lang, Record<SectionId, string>> = {
  vi: {
    numerology: 'Gieo quẻ',
    map: 'Bản đồ',
    history: 'Ví vé',
    lab: 'Xác suất',
    culture: 'Lịch & Tin',
  },
  ja: {
    numerology: 'おみくじ',
    map: '売り場',
    history: '照合箱',
    lab: '確率ラボ',
    culture: '吉日・実話',
  },
  en: {
    numerology: 'Fortune',
    map: 'Map 47',
    history: 'Vault',
    lab: 'Odds Lab',
    culture: 'Calendar',
  },
};

/**
 * Thumb-zone Bottom Navigation Bar for Mobile & Tablet (< 1024px) — Modern Web Guidance
 * (`form-factor-adaptation` + `content-first-noise-reduction` + `scrollspy`).
 * Shows crisp compact labels on phones (< 640px) and full section labels on tablets (640px–1023px).
 */
export function MobileBottomNav({ lang, activeSection, onNavigate }: MobileBottomNavProps) {
  const shortLabels = SHORT_LABELS[lang];
  const fullLabels = DICT[lang].nav;
  const items: Array<{ id: SectionId; Icon: typeof OmikujiBoxIcon }> = [
    { id: 'numerology', Icon: OmikujiBoxIcon },
    { id: 'map', Icon: EhoCompassIcon },
    { id: 'history', Icon: TicketVaultIcon },
    { id: 'lab', Icon: DiceSimIcon },
    { id: 'culture', Icon: StoryScrollIcon },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile and tablet sections">
      <ul className="mobile-bottom-nav-list">
        {items.map(({ id, Icon }) => {
          const active = activeSection === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(id);
                }}
                aria-current={active ? 'location' : undefined}
                className="mobile-bottom-nav-link"
              >
                <Icon size={20} />
                <span className="sm:hidden">{shortLabels[id]}</span>
                <span className="hidden sm:inline">{fullLabels[id]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
