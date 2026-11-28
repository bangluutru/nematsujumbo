import { lazy, Suspense, useEffect, useState } from 'react';
import { DICT, type Lang } from './i18n';
import { computeNumerologyProfile, type NumerologyProfile } from './engine/numerology';
import { Header, type SectionId } from './components/layout/Header';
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

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-dvh bg-[var(--washi-bg)] text-[var(--ink)]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection lang={lang} onNavigate={handleNavigate} />

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NumerologySection
            lang={lang}
            profile={profile}
            onUpdateProfile={setProfile}
            onJumpToMap={() => handleNavigate('map')}
          />

          <LazyOnVisible
            placeholder={
              <section id="map" className="scroll-mt-32 border-t border-[var(--seal-border)] py-10">
                <div className="washi-card flex min-h-[420px] items-center justify-center p-8 text-center text-sm text-[var(--ink-muted)]">
                  {DICT[lang].map.sectionTitle}
                </div>
              </section>
            }
          >
            <Suspense
              fallback={
                <section id="map" className="scroll-mt-32 border-t border-[var(--seal-border)] py-10">
                  <div className="washi-card flex min-h-[420px] items-center justify-center p-8 text-center text-sm text-[var(--ink-muted)]">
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
    </div>
  );
}

export default App;
