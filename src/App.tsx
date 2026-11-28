import { lazy, Suspense, useEffect, useState } from 'react';
import { DICT, type Lang } from './i18n';
import { computeNumerologyProfile, type NumerologyProfile } from './engine/numerology';
import { Header, type SectionId } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { HeroSection } from './components/layout/HeroSection';
import { DisclaimerLayer } from './components/layout/DisclaimerLayer';
import { NumerologySection } from './components/numerology/NumerologySection';
import { HistoryVaultSection } from './components/history/HistoryVaultSection';
import { ProbabilityLabSection } from './components/lab/ProbabilityLabSection';
import { CultureSection } from './components/culture/CultureSection';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LazyOnVisible } from './components/common/LazyOnVisible';

const KarmicMapSection = lazy(() =>
  import('./components/map/KarmicMapSection').then((m) => ({ default: m.KarmicMapSection }))
);

const LANG_STORAGE_KEY = 'jumbo_enishi_2026_lang';
const SECTION_IDS: SectionId[] = ['numerology', 'map', 'history', 'lab', 'culture'];

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'vi' || saved === 'ja' || saved === 'en') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'vi';
}

export function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [activeSection, setActiveSection] = useState<SectionId>('numerology');
  const [profile, setProfile] = useState<NumerologyProfile>(() =>
    computeNumerologyProfile({
      birthYear: 1992,
      birthMonth: 8,
      birthDay: 18,
      budgetYen: 9000,
      lotteryPreference: 'jumbo',
      targetYear: 2026,
    })
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${DICT[lang].brand.name} | ${DICT[lang].brand.subtitle}`;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restriction
    }
  }, [lang]);

  // Modern Web Guidance `scrollspy`: track visible section across desktop header & mobile bottom nav
  // including re-observing `#map` after LazyOnVisible replaces its placeholder.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const observed = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) setActiveSection(id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] }
    );

    const syncTargets = () => {
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      }
    };

    syncTargets();
    const mainEl = document.getElementById('main-content');
    const mo = mainEl ? new MutationObserver(syncTargets) : null;
    if (mainEl && mo) {
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Move keyboard focus safely to section target without fighting scroll
    if (el instanceof HTMLElement) {
      el.focus({ preventScroll: true });
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--washi-bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        {lang === 'ja' ? 'メインコンテンツへスキップ' : lang === 'en' ? 'Skip to main content' : 'Chuyển tới nội dung chính'}
      </a>

      <Header
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection lang={lang} onNavigate={handleNavigate} />

        <div className="mx-auto max-w-7xl px-3.5 sm:px-6">
          <NumerologySection
            lang={lang}
            profile={profile}
            onUpdateProfile={setProfile}
            onJumpToMap={() => handleNavigate('map')}
          />

          <LazyOnVisible
            placeholder={
              <section
                id="map"
                tabIndex={-1}
                className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10"
              >
                <div className="washi-card flex min-h-[380px] items-center justify-center p-8 text-center text-sm text-[var(--ink-muted)]">
                  {DICT[lang].map.sectionTitle}
                </div>
              </section>
            }
          >
            <Suspense
              fallback={
                <section
                  id="map"
                  tabIndex={-1}
                  className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10"
                >
                  <div className="washi-card flex min-h-[380px] items-center justify-center p-8 text-center text-sm text-[var(--ink-muted)]">
                    {DICT[lang].map.sectionTitle}
                  </div>
                </section>
              }
            >
              <ErrorBoundary variant="section">
                <KarmicMapSection lang={lang} profile={profile} />
              </ErrorBoundary>
            </Suspense>
          </LazyOnVisible>

          <HistoryVaultSection lang={lang} profile={profile} />

          <ProbabilityLabSection lang={lang} />

          <CultureSection
            lang={lang}
            recommendedLuckyDate={profile.counterStrategy.recommendedLuckyDay.date}
          />
        </div>
      </main>

      <DisclaimerLayer lang={lang} />
      <MobileBottomNav lang={lang} activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
