import { useState } from 'react';
import { DICT, formatYen, type Lang } from '../../i18n';
import {
  computeSpecAnalytics,
  JUMBO_2026_SPEC,
  MINI_2026_SPEC,
  type LotteryType,
} from '../../data/prize2026';
import { runMonteCarloSimulation, type SimulationResult } from '../../engine/simulator';
import { DiceSimIcon, UchideMalletIcon, ShieldDisclaimerIcon } from '../icons';

interface ProbabilityLabSectionProps {
  lang: Lang;
}

export function ProbabilityLabSection({ lang }: ProbabilityLabSectionProps) {
  const t = DICT[lang];
  const [simType, setSimType] = useState<LotteryType>('jumbo');
  const [ticketCount, setTicketCount] = useState<number>(30);
  const [simResult, setSimResult] = useState<SimulationResult>(() =>
    runMonteCarloSimulation('jumbo', 30)
  );
  const [dreamYen, setDreamYen] = useState<number>(700_000_000);
  const [compareType, setCompareType] = useState<LotteryType>('jumbo');

  const spec = compareType === 'mini' ? MINI_2026_SPEC : JUMBO_2026_SPEC;
  const analytics = computeSpecAnalytics(spec);

  const runOnce = (count = ticketCount, type = simType) => {
    setSimResult(runMonteCarloSimulation(type, count));
  };

  const dreamCards = [
    {
      label:
        lang === 'ja'
          ? '東京・福岡のマンション（5,000万円換算）'
          : lang === 'en'
            ? 'Modern Japan Condos (¥50M each)'
            : 'Căn hộ hiện đại Tokyo/Fukuoka (50M¥/căn)',
      value: `${Math.floor(dreamYen / 50_000_000).toLocaleString()} ${lang === 'ja' ? '戸' : lang === 'en' ? 'units' : 'căn'}`,
    },
    {
      label:
        lang === 'ja'
          ? '日本で食べるフォー（1杯1,000円）'
          : lang === 'en'
            ? 'Bowls of Pho in Japan (¥1,000)'
            : 'Tô phở tại Nhật (1.000¥/tô)',
      value: `${Math.floor(dreamYen / 1_000).toLocaleString()} ${lang === 'ja' ? '杯' : lang === 'en' ? 'bowls' : 'tô'}`,
    },
    {
      label:
        lang === 'ja'
          ? '日本↔ベトナム往復航空券（8万円）'
          : lang === 'en'
            ? 'Japan ↔ Vietnam Round-Trip Flights (¥80k)'
            : 'Vé khứ hồi Nhật ↔ Việt Nam (80.000¥)',
      value: `${Math.floor(dreamYen / 80_000).toLocaleString()} ${lang === 'ja' ? '往復' : lang === 'en' ? 'trips' : 'chuyến'}`,
    },
    {
      label:
        lang === 'ja'
          ? '年利4%運用時の年間不労所得（税引前）'
          : lang === 'en'
            ? 'Est. Annual Yield at 4% Portfolio'
            : 'Thu nhập thụ động mỗi năm (lãi 4%/năm)',
      value: `${formatYen(Math.round(dreamYen * 0.04), lang)} / yr`,
    },
  ];

  return (
    <section id="lab" tabIndex={-1} className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          {t.lab.sectionTitle}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--ink-secondary)]">
          {t.lab.sectionSub}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Monte Carlo True-Odds Simulator */}
        <div className="washi-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <DiceSimIcon size={22} />
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">{t.lab.simTitle}</h3>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {(['jumbo', 'mini'] as const).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  setSimType(kind);
                  runOnce(ticketCount, kind);
                }}
                aria-pressed={simType === kind}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  simType === kind
                    ? 'border-[var(--torii)] bg-[var(--torii)] text-white'
                    : 'border-[var(--seal-border-strong)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                }`}
              >
                {kind === 'jumbo' ? 'Jumbo 2026 (第1134回)' : 'Mini 2026 (第1135回)'}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <span className="text-xs font-bold text-[var(--ink-secondary)]">
              {t.lab.simTicketsLabel}:
            </span>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {[10, 30, 100, 1000].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    setTicketCount(cnt);
                    runOnce(cnt, simType);
                  }}
                  aria-pressed={ticketCount === cnt}
                  className={`rounded-xl border py-2 text-center transition ${
                    ticketCount === cnt
                      ? 'border-[var(--kinpaku)] bg-[var(--kinpaku-soft)] text-[var(--kinpaku-text)]'
                      : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                  }`}
                >
                  <div className="font-ticket text-sm font-bold">{cnt.toLocaleString()}</div>
                  <div className="font-ticket text-[10px]">{(cnt * 300).toLocaleString()}¥</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => runOnce(ticketCount, simType)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--torii)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--torii-hover)]"
            >
              <DiceSimIcon size={17} className="text-white" />
              <span>{t.lab.simRunBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const fiftyYears = ticketCount * 50;
                runOnce(fiftyYears, simType);
              }}
              className="rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-4 py-2.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--torii)]"
            >
              {t.lab.simRun50Btn} ({(ticketCount * 50).toLocaleString()} {t.common.tickets})
            </button>
          </div>

          {/* Result KPIs */}
          <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
              <dt className="text-[11px] text-[var(--ink-muted)]">{t.lab.simSpent}</dt>
              <dd className="font-ticket mt-1 text-base font-bold text-[var(--ink)]">
                {formatYen(simResult.totalSpentYen, lang)}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
              <dt className="text-[11px] text-[var(--ink-muted)]">{t.lab.simWon}</dt>
              <dd className="font-ticket mt-1 text-base font-bold text-[var(--matsuba)]">
                {formatYen(simResult.totalWonYen, lang)}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
              <dt className="text-[11px] text-[var(--ink-muted)]">{t.lab.simReturnRate}</dt>
              <dd
                className={`font-ticket mt-1 text-base font-bold ${
                  simResult.returnRatePercent >= 100
                    ? 'text-[var(--matsuba)]'
                    : 'text-[var(--torii-text)]'
                }`}
              >
                {simResult.returnRatePercent}%
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3">
              <dt className="text-[11px] text-[var(--ink-muted)]">{t.lab.simHighest}</dt>
              <dd className="font-ticket mt-1 text-base font-bold text-[var(--kinpaku-text)]">
                {simResult.highestPrizeYen > 0 ? formatYen(simResult.highestPrizeYen, lang) : '0¥'}
              </dd>
            </div>
          </dl>

          {/* Compact Tier Hits Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {simResult.tierBreakdown
              .filter((b) => b.hits > 0)
              .map((b) => (
                <span
                  key={b.tierId}
                  className="font-ticket rounded-full border border-[var(--kinpaku)]/45 bg-[var(--kinpaku-soft)]/80 px-2.5 py-1 text-xs font-bold text-[var(--kinpaku-text)]"
                >
                  {formatYen(b.amountYen, lang)} × {b.hits}
                </span>
              ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--aizome)]/20 bg-[var(--aizome-soft)]/60 p-3 text-xs text-[var(--aizome)]">
            <ShieldDisclaimerIcon size={16} className="mt-0.5 shrink-0" />
            <span>{t.lab.simLegalNote}</span>
          </div>
        </div>

        {/* Right: Dream Visualizer (700M / 1B / 30M Yen — Tax Free!) */}
        <div className="washi-card p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <UchideMalletIcon size={22} />
              <h3 className="font-display text-lg font-bold text-[var(--ink)]">{t.lab.dreamTitle}</h3>
            </div>
            <span className="rounded-full bg-[var(--matsuba-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--matsuba)]">
              {t.lab.dreamTaxFreeBadge}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t.lab.dreamSub}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-1.5">
            {[
              { amount: 700_000_000, label: t.lab.dreamAmount700 },
              { amount: 1_000_000_000, label: t.lab.dreamAmount1000 },
              { amount: 30_000_000, label: t.lab.dreamAmount30 },
            ].map((opt) => (
              <button
                key={opt.amount}
                type="button"
                onClick={() => setDreamYen(opt.amount)}
                aria-pressed={dreamYen === opt.amount}
                className={`rounded-xl border px-2 py-2 text-center text-[11px] font-bold transition ${
                  dreamYen === opt.amount
                    ? 'border-[var(--torii)] bg-[var(--torii-soft)] text-[var(--torii-text)]'
                    : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-2.5">
            {dreamCards.map((card, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] px-4 py-3"
              >
                <span className="text-xs font-medium text-[var(--ink-secondary)]">{card.label}</span>
                <span className="font-ticket shrink-0 text-sm font-bold text-[var(--torii-text)] sm:text-base">
                  {card.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official 2026 Prize & True Odds Comparison Table */}
      <div className="washi-card mt-6 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ink)]">
              {t.lab.prizeTableTitle}
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              {spec.title[lang]} · {spec.totalTickets.toLocaleString()} {t.common.tickets} · EV ≈{' '}
              <strong className="font-ticket">{analytics.expectedReturnPerTicketYen.toFixed(1)}¥</strong> / 300¥ (
              {(analytics.payoutRatio * 100).toFixed(2)}%)
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-0.5 text-xs">
            {(['jumbo', 'mini'] as const).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setCompareType(kind)}
                aria-pressed={compareType === kind}
                className={`rounded-lg px-3 py-1.5 font-bold ${
                  compareType === kind
                    ? 'bg-[var(--aizome)] text-white'
                    : 'text-[var(--ink-secondary)]'
                }`}
              >
                {kind === 'jumbo' ? 'Jumbo 2026' : 'Mini 2026'}
              </button>
            ))}
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="prize-2026-table-caption"
          className="mwg-table-wrapper"
        >
          <table className="mwg-table mwg-table-stacked">
            <caption id="prize-2026-table-caption" className="sr-only">
              {spec.title[lang]}
            </caption>
            <thead>
              <tr>
                <th scope="col">{t.history.prizeTierCol}</th>
                <th scope="col">{t.history.amountCol}</th>
                <th scope="col">{lang === 'ja' ? '当せん本数' : lang === 'en' ? 'Total Winners' : 'Tổng số vé trúng'}</th>
                <th scope="col">{lang === 'ja' ? '1枚あたり確率' : lang === 'en' ? 'True Odds' : 'Xác suất thật'}</th>
                <th scope="col">{t.history.ruleCol}</th>
              </tr>
            </thead>
            <tbody>
              {spec.tiers.map((tier) => {
                const denom = Math.round(spec.totalTickets / tier.countTotal);
                return (
                  <tr key={tier.id}>
                    <th scope="row">{tier.rankLabel[lang]}</th>
                    <td data-label={t.history.amountCol} className="font-ticket font-bold text-[var(--torii-text)]">
                      {formatYen(tier.amountYen, lang)}
                    </td>
                    <td data-label="Count" className="font-ticket">
                      {tier.countTotal.toLocaleString()}
                    </td>
                    <td data-label="Odds" className="font-ticket font-semibold text-[var(--aizome)]">
                      1 / {denom.toLocaleString()}
                    </td>
                    <td data-label={t.history.ruleCol} className="text-xs text-[var(--ink-secondary)]">
                      {tier.ruleSummary[lang]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
