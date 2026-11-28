import { useRef, useState, type FormEvent } from 'react';
import { DICT, formatYen, type Lang } from '../../i18n';
import type { LotteryType } from '../../data/prize2026';
import { computeNumerologyProfile, type NumerologyProfile } from '../../engine/numerology';
import { renderOmikujiShareCard } from '../../engine/omikujiCard';
import {
  OmikujiBoxIcon,
  DarumaIcon,
  TicketRenbanIcon,
  TicketBaraIcon,
  LuckyDayStarIcon,
  EhoCompassIcon,
  ShareCardIcon,
  ShieldDisclaimerIcon,
  GoEnCoinIcon,
} from '../icons';

interface NumerologySectionProps {
  lang: Lang;
  profile: NumerologyProfile;
  onUpdateProfile: (profile: NumerologyProfile) => void;
  onJumpToMap: () => void;
}

export function NumerologySection({
  lang,
  profile,
  onUpdateProfile,
  onJumpToMap,
}: NumerologySectionProps) {
  const t = DICT[lang];
  const [dob, setDob] = useState(() => {
    const { birthYear, birthMonth, birthDay } = profile.input;
    return `${birthYear}-${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}`;
  });
  const [fullName, setFullName] = useState(profile.input.fullName ?? '');
  const [budgetYen, setBudgetYen] = useState<3000 | 9000 | 30000>(profile.input.budgetYen);
  const [lotteryPref, setLotteryPref] = useState<LotteryType>(profile.input.lotteryPreference);
  const [shaking, setShaking] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [darumaDone, setDarumaDone] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = dob.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return;
    const [birthYear, birthMonth, birthDay] = parts;
    // Keep in sync with the <input type="date"> min/max below and reject impossible dates (e.g. 31 Feb).
    if (birthYear < 1925 || birthYear > 2020) return;
    const probe = new Date(birthYear, birthMonth - 1, birthDay);
    if (
      probe.getFullYear() !== birthYear ||
      probe.getMonth() !== birthMonth - 1 ||
      probe.getDate() !== birthDay
    ) {
      return;
    }

    setShaking(true);
    window.setTimeout(() => {
      const next = computeNumerologyProfile({
        birthYear,
        birthMonth,
        birthDay,
        fullName: fullName.trim() || undefined,
        budgetYen,
        lotteryPreference: lotteryPref,
        targetYear: 2026,
      });
      onUpdateProfile(next);
      setShaking(false);
      setDarumaDone(true);
      // On mobile/tablet stacked layouts, scroll directly to the freshly drawn fortune card.
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 520);
  };

  const handleDownloadCard = async () => {
    setExporting(true);
    try {
      const dataUrl = await renderOmikujiShareCard(profile, lang);
      if (dataUrl) {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `jumbo-enishi-2026-lp${profile.lifePath}-${profile.luckyTicket.number}.png`;
        a.click();
      }
    } finally {
      setExporting(false);
    }
  };

  const StrategyIcon =
    profile.counterStrategy.packCode === 'bara' ? TicketBaraIcon : TicketRenbanIcon;

  return (
    <section id="numerology" tabIndex={-1} className="scroll-mt-20 py-8 sm:py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
            {t.numerology.sectionTitle}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-[var(--ink-secondary)]">
            {t.numerology.sectionSub}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDarumaDone((v) => !v)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--seal-border)] bg-[var(--washi-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition hover:border-[var(--torii)]"
          title="Daruma Wish Toggle"
        >
          <DarumaIcon size={20} eyes={darumaDone ? 2 : 1} />
          <span>{darumaDone ? 'だるま開眼 (2 eyes)' : 'だるま願掛け (1 eye)'}</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input Form Card */}
        <form onSubmit={handleSubmit} className="washi-card p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <label htmlFor="dob-input" className="block text-xs font-bold uppercase tracking-wide text-[var(--ink-secondary)]">
                {t.numerology.dobLabel}
              </label>
              <input
                id="dob-input"
                type="date"
                required
                min="1925-01-01"
                max="2020-12-31"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="font-ticket mt-1.5 w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3.5 py-2.5 text-base font-semibold text-[var(--ink)]"
              />
            </div>

            <div>
              <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wide text-[var(--ink-secondary)]">
                {t.numerology.nameLabel}
              </label>
              <input
                id="name-input"
                type="text"
                maxLength={60}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.numerology.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wide text-[var(--ink-secondary)]">
                {t.numerology.budgetLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {([3000, 9000, 30000] as const).map((amt) => {
                  const active = budgetYen === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setBudgetYen(amt)}
                      aria-pressed={active}
                      className={`rounded-xl border px-2.5 py-2 text-center transition ${
                        active
                          ? 'border-[var(--torii)] bg-[var(--torii-soft)] text-[var(--torii-text)]'
                          : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)] hover:border-[var(--seal-border-strong)]'
                      }`}
                    >
                      <div className="font-ticket text-sm font-bold">{amt.toLocaleString()}¥</div>
                      <div className="text-[11px]">{amt / 300} {t.common.tickets}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wide text-[var(--ink-secondary)]">
                {t.numerology.lotteryLabel}
              </span>
              <div className="mt-1.5 grid gap-2">
                {(['jumbo', 'mini'] as const).map((kind) => {
                  const active = lotteryPref === kind;
                  return (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setLotteryPref(kind)}
                      aria-pressed={active}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                        active
                          ? 'border-[var(--aizome)] bg-[var(--aizome-soft)] text-[var(--aizome)]'
                          : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {kind === 'jumbo' ? t.numerology.jumboOption : t.numerology.miniOption}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={shaking}
              className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--torii)] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--torii-hover)] disabled:opacity-75"
            >
              <OmikujiBoxIcon size={22} className={shaking ? 'animate-omikuji-shake text-white' : 'text-white'} />
              <span>{shaking ? t.numerology.shakingBtn : t.numerology.shakeBtn}</span>
            </button>
          </div>

          {/* Transparent Probability Disclaimer right under form */}
          <div className="mt-5 rounded-xl border border-[var(--aizome)]/25 bg-[var(--aizome-soft)]/70 p-3.5 text-xs leading-relaxed text-[var(--aizome)]">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldDisclaimerIcon size={16} />
              <span>{t.numerology.mathTruthTitle}</span>
            </div>
            <p className="mt-1 opacity-90">{t.numerology.mathTruthBody}</p>
          </div>
        </form>

        {/* Right: Dual-Layer Output Panel */}
        <div ref={resultRef} className="scroll-mt-20 space-y-5 lg:col-span-7">
          {/* Top Card: Guardian Deity + Pythagorean Numbers */}
          <div className="washi-card overflow-hidden p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--seal-border)] pb-3">
              <span className="text-xs font-bold tracking-wider text-[var(--torii-text)]">
                {t.numerology.resultBadge}
              </span>
              <span className="hanko-seal px-2 py-0.5 text-xs">
                {t.numerology.harmonyScoreLabel}: {profile.harmonyScore}/100
              </span>
            </div>

            {/* 4 Pythagorean Core Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-[var(--torii)]/30 bg-[var(--torii-soft)]/60 p-3">
                <div className="text-[11px] font-semibold text-[var(--torii-text)]">
                  {t.numerology.lifePathLabel}
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-ticket text-2xl font-bold text-[var(--torii-text)]">
                    {profile.lifePath}
                  </span>
                  {profile.isMasterNumber && (
                    <span className="rounded bg-[var(--torii)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {t.numerology.masterBadge}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
                <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                  {t.numerology.personalYearLabel}
                </div>
                <div className="font-ticket mt-1 text-2xl font-bold text-[var(--kinpaku-text)]">
                  {profile.personalYear}
                </div>
                <div className="text-[10px] text-[var(--ink-muted)]">{t.numerology.universalYearNote}</div>
              </div>

              <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
                <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                  {t.numerology.birthdayNumLabel}
                </div>
                <div className="font-ticket mt-1 text-2xl font-bold text-[var(--ink)]">
                  {profile.birthdayNumber}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
                <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                  {t.numerology.expressionLabel}
                </div>
                <div className="font-ticket mt-1 text-2xl font-bold text-[var(--aizome)]">
                  {profile.expressionNumber ?? '—'}
                </div>
              </div>
            </div>

            {/* Perforated Signature Ticket Stub */}
            <div className="ticket-stub mt-5 px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--kinpaku-text)]">
                  {t.numerology.ticketBoxTitle}
                </span>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                  {t.numerology.digitSumLabel}: <strong className="font-ticket">{profile.luckyTicket.digitSum}</strong> · {t.numerology.parityLabel}: <strong className="font-ticket">{profile.luckyTicket.evenCount}:{profile.luckyTicket.oddCount}</strong>
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-ticket rounded-lg bg-[var(--torii)] px-3 py-1 text-lg font-bold text-white sm:text-xl">
                    {profile.luckyTicket.groupFormatted}
                  </span>
                  <span className="font-ticket text-3xl font-bold tracking-widest text-[var(--ink)] sm:text-4xl">
                    {profile.luckyTicket.number}
                  </span>
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {t.numerology.bonusTitle}:{' '}
                  <span className="font-ticket font-bold text-[var(--aizome)]">
                    N4: {profile.numbers4Bonus}
                  </span>{' '}
                  ·{' '}
                  <span className="font-ticket font-bold text-[var(--matsuba)]">
                    Loto6: {profile.loto6Bonus.join('-')}
                  </span>
                </div>
              </div>

              <p className="mt-3 border-t border-dashed border-[#D7B46A] pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {t.numerology.ticketRealityNote}
              </p>
            </div>

            {/* Actionable Real-World Counter Strategy */}
            <div className="mt-5 rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                <StrategyIcon size={20} />
                <span>{t.numerology.strategyTitle}</span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-[var(--washi-card)] p-3 border border-[var(--seal-border)]">
                  <div className="text-[11px] text-[var(--ink-muted)]">{t.numerology.strategyPack}</div>
                  <div className="mt-0.5 text-sm font-bold text-[var(--torii-text)]">
                    {profile.counterStrategy.packNameJa}
                  </div>
                  <div className="font-ticket text-xs text-[var(--ink-secondary)]">
                    {formatYen(profile.counterStrategy.estimatedCostYen, lang)}
                  </div>
                </div>
                <div className="rounded-lg bg-[var(--washi-card)] p-3 border border-[var(--seal-border)]">
                  <div className="text-[11px] text-[var(--ink-muted)]">{t.numerology.strategyWindow}</div>
                  <div className="font-ticket mt-0.5 text-lg font-bold text-[var(--kinpaku-text)]">
                    {t.common.windowPrefix} {profile.counterStrategy.suggestedWindowNumber}
                  </div>
                </div>
                <div className="rounded-lg bg-[var(--washi-card)] p-3 border border-[var(--seal-border)]">
                  <div className="text-[11px] text-[var(--ink-muted)]">{t.numerology.strategyLuckyDay}</div>
                  <div className="font-ticket mt-0.5 text-sm font-bold text-[var(--matsuba)]">
                    {profile.counterStrategy.recommendedLuckyDay.date}
                  </div>
                  <div className="text-[11px] text-[var(--ink-secondary)]">
                    {profile.counterStrategy.recommendedLuckyDay.recommendedWindow ?? profile.counterStrategy.recommendedLuckyDay.rokuyo}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {profile.counterStrategy.reason[lang]}
              </p>
            </div>
          </div>

          {/* Guardian Seven Lucky God Card (compact side-by-side header on mobile) */}
          <div className="washi-card p-4 sm:p-6">
            <div className="grid items-start gap-4 sm:grid-cols-12 sm:items-center sm:gap-5">
              <div className="flex items-center gap-3.5 sm:col-span-4 sm:block">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--seal-border)] bg-[#FAF7F2] p-1 sm:h-auto sm:w-full sm:p-1.5">
                  <img
                    src={profile.deity.image}
                    alt={`${profile.deity.name[lang]} (${profile.deity.kanji}) Risograph portrait`}
                    width={720}
                    height={720}
                    loading="lazy"
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                </div>
                <div className="sm:hidden">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--kinpaku-text)]">
                    {t.numerology.deityTitle}
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold leading-snug text-[var(--ink)]">
                    {profile.deity.name[lang]}
                  </h3>
                  <div className="text-xs text-[var(--ink-muted)]">
                    {profile.deity.kanji} · {profile.deity.kana}
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--torii-text)]">
                    {profile.deity.title[lang]}
                  </p>
                </div>
              </div>
              <div className="sm:col-span-8">
                <div className="hidden sm:block">
                  <div className="text-xs font-bold uppercase tracking-wide text-[var(--kinpaku-text)]">
                    {t.numerology.deityTitle}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
                    {profile.deity.name[lang]}{' '}
                    <span className="text-base font-normal text-[var(--ink-muted)]">
                      ({profile.deity.kanji} · {profile.deity.kana})
                    </span>
                  </h3>
                  <p className="text-xs font-semibold text-[var(--torii-text)]">
                    {profile.deity.title[lang]}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:mt-2.5">
                  {profile.deity.blessing[lang]}
                </p>

                <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-lg bg-[var(--washi-bg)] px-3 py-2">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: profile.deity.luckyColor.hex }}
                    />
                    <span>
                      <strong>{t.numerology.deityColor}:</strong> {profile.deity.luckyColor[lang]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-[var(--washi-bg)] px-3 py-2">
                    <EhoCompassIcon size={16} className="shrink-0" />
                    <span>
                      <strong>{t.numerology.deityDirection}:</strong>{' '}
                      {profile.deity.preferredDirectionLabel[lang]}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[var(--kinpaku)]/30 bg-[var(--kinpaku-soft)]/50 px-3 py-2 text-xs text-[var(--ink-secondary)]">
                  <GoEnCoinIcon size={16} className="mt-0.5 shrink-0" />
                  <span>
                    <strong>{t.numerology.deityRitual}:</strong> {profile.deity.ritualTip[lang]}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
                  <button
                    type="button"
                    onClick={handleDownloadCard}
                    disabled={exporting}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--torii)] disabled:opacity-70"
                  >
                    <ShareCardIcon size={17} className="text-white" />
                    <span>{exporting ? t.numerology.downloadingBtn : t.numerology.shareBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onJumpToMap}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-4 py-2.5 text-xs font-bold text-[var(--ink)] transition hover:border-[var(--torii)] hover:text-[var(--torii-text)]"
                  >
                    <LuckyDayStarIcon size={16} />
                    <span>{t.numerology.jumpToMapBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
