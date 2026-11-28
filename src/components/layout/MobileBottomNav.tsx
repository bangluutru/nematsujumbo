import type { Lang } from '../../i18n';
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
 * Thumb-zone Mobile Bottom Navigation Bar (< 768px) — Modern Web Guidance
 * (`form-factor-adaptation` + `content-first-noise-reduction` + `scrollspy`).
 */
export function MobileBottomNav({ lang, activeSection, onNavigate }: MobileBottomNavProps) {
  const labels = SHORT_LABELS[lang];
  const items: Array<{ id: SectionId; Icon: typeof OmikujiBoxIcon }> = [
    { id: 'numerology', Icon: OmikujiBoxIcon },
    { id: 'map', Icon: EhoCompassIcon },
    { id: 'history', Icon: TicketVaultIcon },
    { id: 'lab', Icon: DiceSimIcon },
    { id: 'culture', Icon: StoryScrollIcon },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile sections">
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
                <span>{labels[id]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
