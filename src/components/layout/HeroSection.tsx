import { DICT, type Lang } from '../../i18n';
import {
  OmikujiBoxIcon,
  EhoCompassIcon,
  ManekiNekoIcon,
  LuckyDayStarIcon,
} from '../icons';
import type { SectionId } from './Header';

interface HeroSectionProps {
  lang: Lang;
  onNavigate: (section: SectionId) => void;
}

export function HeroSection({ lang, onNavigate }: HeroSectionProps) {
  const t = DICT[lang];

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--seal-border)] bg-seigaiha">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-3.5 py-6 sm:px-6 sm:py-9 lg:grid-cols-12 lg:gap-8 lg:py-12">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--torii)]/30 bg-[var(--torii-soft)] px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--torii-text)]">
            <LuckyDayStarIcon size={14} className="shrink-0" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="hero-fluid-title mt-3.5 font-display font-bold text-[var(--ink)]">
            {t.hero.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {t.hero.lead}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('numerology')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--torii)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--torii-hover)]"
            >
              <OmikujiBoxIcon size={20} className="text-white" />
              <span>{t.hero.ctaPrimary}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-5 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--torii)] hover:text-[var(--torii-text)]"
            >
              <EhoCompassIcon size={20} />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </div>

          {/* 3 Transparent 2026 Key Metrics */}
          <dl className="mt-5 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-3">
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-card)]/95 p-2.5 sm:p-3">
              <dt className="text-[10px] font-medium leading-tight text-[var(--ink-muted)] sm:text-[11px]">{t.hero.stat1Label}</dt>
              <dd className="tabular-nums mt-1 text-sm font-bold text-[var(--torii-text)] sm:text-lg">
                {t.hero.stat1Value}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-card)]/95 p-2.5 sm:p-3">
              <dt className="text-[10px] font-medium leading-tight text-[var(--ink-muted)] sm:text-[11px]">{t.hero.stat2Label}</dt>
              <dd className="font-ticket mt-1 text-xs font-bold text-[var(--aizome)] sm:text-base">
                {t.hero.stat2Value}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--kinpaku)]/45 bg-[var(--kinpaku-soft)]/80 p-2.5 sm:p-3">
              <dt className="text-[10px] font-medium leading-tight text-[var(--kinpaku-text)] sm:text-[11px]">{t.hero.stat3Label}</dt>
              <dd className="tabular-nums mt-1 text-xs font-bold text-[var(--kinpaku-text)] sm:text-base">
                {t.hero.stat3Value}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Risograph Artwork (LCP Candidate -> fetchPriority="high", NO loading="lazy") */}
        <div className="lg:col-span-6">
          <figure className="relative overflow-hidden rounded-2xl border border-[var(--seal-border-strong)] bg-[#FAF7F2] p-2 shadow-md">
            <img
              src="/images/hero-nenmatsu.jpg"
              alt="Japanese Risograph illustration of Noshi celebration envelope, right-paw Maneki-neko, golden Daikokuten mallet, and Ebisu red sea bream on Washi paper"
              width={1400}
              height={788}
              fetchPriority="high"
              className="aspect-video w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2 flex items-center gap-2 px-2 pb-1 text-xs text-[var(--ink-muted)]">
              <ManekiNekoIcon size={18} className="shrink-0" />
              <span>{t.numerology.manekiNote}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
