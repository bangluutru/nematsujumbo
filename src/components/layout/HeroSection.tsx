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
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:py-12">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--torii)]/30 bg-[var(--torii-soft)] px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--torii-text)]">
            <LuckyDayStarIcon size={15} />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[var(--ink)] sm:text-4xl lg:text-[2.65rem]">
            {t.hero.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {t.hero.lead}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('numerology')}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--torii)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--torii-hover)]"
            >
              <OmikujiBoxIcon size={20} className="text-white" />
              <span>{t.hero.ctaPrimary}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-5 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--torii)] hover:text-[var(--torii-text)]"
            >
              <EhoCompassIcon size={20} />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </div>

          {/* 3 Transparent 2026 Key Metrics */}
          <dl className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-card)]/95 p-3">
              <dt className="text-[11px] font-medium text-[var(--ink-muted)]">{t.hero.stat1Label}</dt>
              <dd className="tabular-nums mt-1 text-base font-bold text-[var(--torii-text)] sm:text-lg">
                {t.hero.stat1Value}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-card)]/95 p-3">
              <dt className="text-[11px] font-medium text-[var(--ink-muted)]">{t.hero.stat2Label}</dt>
              <dd className="font-ticket mt-1 text-sm font-bold text-[var(--aizome)] sm:text-base">
                {t.hero.stat2Value}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--kinpaku)]/45 bg-[var(--kinpaku-soft)]/80 p-3">
              <dt className="text-[11px] font-medium text-[var(--kinpaku-text)]">{t.hero.stat3Label}</dt>
              <dd className="tabular-nums mt-1 text-sm font-bold text-[var(--kinpaku-text)] sm:text-base">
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
