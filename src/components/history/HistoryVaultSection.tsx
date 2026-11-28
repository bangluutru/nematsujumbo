import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { DICT, formatYen, type Lang } from '../../i18n';
import { HISTORICAL_DRAWS, OFFICIAL_JUMBO_DRAWS } from '../../data/historyDraws';
import type { LotteryType } from '../../data/prize2026';
import {
  computeHistoricalChiSquare,
  scoreRealTicketHarmony,
  TICKET_SUM_STATS,
} from '../../engine/statistics';
import {
  checkTicketAgainstDraw,
  expandRenbanPack,
  isValidTicketInput,
  mergeTickets,
  newTicketId,
  sanitizeVault,
  type UserTicket,
} from '../../engine/ticketChecker';
import type { NumerologyProfile } from '../../engine/numerology';
import {
  TicketVaultIcon,
  ChiSquareChartIcon,
  CheckSealIcon,
  TrashBinIcon,
  LuckyDayStarIcon,
} from '../icons';

interface HistoryVaultSectionProps {
  lang: Lang;
  profile: NumerologyProfile;
}

type SubTab = 'archive' | 'vault' | 'stats';

const VAULT_STORAGE_KEY = 'jumbo_enishi_2026_vault_v1';

export function HistoryVaultSection({ lang, profile }: HistoryVaultSectionProps) {
  const t = DICT[lang];
  const [activeTab, setActiveTab] = useState<SubTab>('archive');
  const [archiveType, setArchiveType] = useState<LotteryType>('jumbo');
  const [selectedYear, setSelectedYear] = useState<number>(2025);

  // Vault state (persisted strictly in localStorage)
  const [vault, setVault] = useState<UserTicket[]>(() => {
    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      if (raw) return sanitizeVault(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
    return [];
  });
  const [entryType, setEntryType] = useState<LotteryType>('jumbo');
  const [entryMode, setEntryMode] = useState<'single' | 'renban'>('single');
  const [groupInput, setGroupInput] = useState('22');
  const [numberInput, setNumberInput] = useState('146503');
  const [formError, setFormError] = useState<string | null>(null);
  const [checkYear, setCheckYear] = useState<number>(2025);

  useEffect(() => {
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault));
    } catch {
      // Ignore storage errors
    }
  }, [vault]);

  const drawsByType = useMemo(
    () => HISTORICAL_DRAWS.filter((d) => d.type === archiveType),
    [archiveType]
  );

  const currentDraw = useMemo(
    () => drawsByType.find((d) => d.year === selectedYear) ?? drawsByType[0],
    [drawsByType, selectedYear]
  );

  const chiReport = useMemo(() => computeHistoricalChiSquare(OFFICIAL_JUMBO_DRAWS), []);

  const vaultCheckResults = useMemo(() => {
    return vault.map((ticket) => {
      const draw =
        HISTORICAL_DRAWS.find((d) => d.type === ticket.lotteryType && d.year === checkYear) ??
        HISTORICAL_DRAWS.find((d) => d.type === ticket.lotteryType && d.status === 'official')!;
      const match = checkTicketAgainstDraw(ticket, draw);
      const harmony = scoreRealTicketHarmony(
        ticket.number,
        ticket.group,
        profile.seedDigits,
        profile.lifePath
      );
      return { ticket, match, harmony };
    });
  }, [vault, checkYear, profile.seedDigits, profile.lifePath]);

  const totalVaultWon = useMemo(
    () => vaultCheckResults.reduce((sum, r) => sum + r.match.totalWonYen, 0),
    [vaultCheckResults]
  );

  const addTickets = (incoming: UserTicket[]) => {
    const { merged, added } = mergeTickets(vault, incoming);
    if (added === 0) {
      setFormError(
        lang === 'ja'
          ? 'この宝くじはすでに保存されています。'
          : lang === 'en'
            ? 'This ticket is already saved.'
            : 'Vé này đã có trong ví.'
      );
      return;
    }
    setVault(merged);
  };

  const handleAddTicket = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const groupNum = Number(groupInput.trim());
    const numClean = numberInput.trim();
    if (!isValidTicketInput(groupNum, numClean, entryType)) {
      setFormError(
        lang === 'ja'
          ? '組（1〜200）と6ケタ番号（100000〜199999）を正しく入力してください。'
          : lang === 'en'
            ? 'Enter a valid Group (1–200) and 6-digit number (100000–199999).'
            : 'Vui lòng nhập Nhóm hợp lệ (1–200) và đúng 6 chữ số (100000–199999).'
      );
      return;
    }

    if (entryMode === 'renban') {
      const pack = expandRenbanPack(groupNum, numClean, entryType, '連番10枚');
      addTickets(pack);
    } else {
      const single: UserTicket = {
        id: newTicketId(),
        lotteryType: entryType,
        group: groupNum,
        number: numClean,
        addedAt: new Date().toISOString(),
      };
      addTickets([single]);
    }
  };

  const handleLoadDemo2025 = () => {
    const now = new Date().toISOString();
    const demo: UserTicket[] = [
      { id: newTicketId(), lotteryType: 'jumbo', group: 22, number: '146503', note: 'Demo 2025 前後賞', addedAt: now },
      { id: newTicketId(), lotteryType: 'jumbo', group: 88, number: '146504', note: 'Demo 2025 組違い賞', addedAt: now },
      { id: newTicketId(), lotteryType: 'jumbo', group: 15, number: '182345', note: 'Demo 2025 5等', addedAt: now },
      { id: newTicketId(), lotteryType: 'jumbo', group: 64, number: '190002', note: 'Demo 2025 6等', addedAt: now },
      { id: newTicketId(), lotteryType: 'jumbo', group: 101, number: '177210', note: 'Demo 2025 7等', addedAt: now },
    ];
    setCheckYear(2025);
    addTickets(demo);
  };

  const rankNames: Record<string, Record<Lang, string>> = {
    first: { vi: 'Giải Nhất (1等)', ja: '1等', en: '1st Prize' },
    zenkogo: { vi: 'Trước/Sau 1等 (前後賞)', ja: '1等の前後賞', en: '1st Adjacent' },
    kumichigai: { vi: 'Khác nhóm 1等 (組違い賞)', ja: '1等の組違い賞', en: 'Group Mismatch' },
    second: { vi: 'Giải Nhì (2等)', ja: '2等', en: '2nd Prize' },
    third: { vi: 'Giải Ba (3等)', ja: '3等', en: '3rd Prize' },
    fourth: { vi: 'Giải Tư (4等)', ja: '4等', en: '4th Prize' },
    fifth: { vi: 'Giải Năm (5等)', ja: '5等', en: '5th Prize' },
    sixth: { vi: 'Giải Sáu (6等)', ja: '6等', en: '6th Prize' },
    seventh: { vi: 'Giải Bảy (7等)', ja: '7等', en: '7th Prize' },
  };

  return (
    <section id="history" tabIndex={-1} className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10">
      <div className="mb-5">
        <h2 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          {t.history.sectionTitle}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--ink-secondary)]">
          {t.history.sectionSub}
        </p>
      </div>

      {/* Accessible Tablist (Modern Web Guidance non-color ::after underline) */}
      <div role="tablist" aria-label={t.history.sectionTitle} className="mwg-tablist mb-6">
        {(
          [
            { id: 'archive', label: t.history.tabArchive },
            { id: 'vault', label: `${t.history.tabVault} (${vault.length})` },
            { id: 'stats', label: t.history.tabStats },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            id={`history-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="mwg-tab"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Official Historical Archive */}
      <div
        role="tabpanel"
        aria-labelledby="history-tab-archive"
        hidden={activeTab !== 'archive'}
      >
        <div className="washi-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['jumbo', 'mini'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => {
                    setArchiveType(kind);
                    setSelectedYear(2025);
                  }}
                  aria-pressed={archiveType === kind}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                    archiveType === kind
                      ? 'border-[var(--torii)] bg-[var(--torii)] text-white'
                      : 'border-[var(--seal-border-strong)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {kind === 'jumbo' ? '年末ジャンボ (Jumbo)' : '年末ジャンボミニ (Mini)'}
                </button>
              ))}
            </div>

            <div className="h-scroll-chips h-scroll-chips-md-wrap w-full md:w-auto">
              {drawsByType.map((d) => (
                <button
                  key={`${d.type}-${d.year}`}
                  type="button"
                  onClick={() => setSelectedYear(d.year)}
                  aria-pressed={currentDraw?.year === d.year}
                  className={`font-ticket min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    currentDraw?.year === d.year
                      ? 'border-[var(--kinpaku)] bg-[var(--kinpaku-soft)] text-[var(--kinpaku-text)]'
                      : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)] hover:border-[var(--seal-border-strong)]'
                  }`}
                >
                  {d.year}
                  {d.status === 'upcoming' ? '★' : ''}
                </button>
              ))}
            </div>
          </div>

          {currentDraw && currentDraw.status === 'upcoming' ? (
            <div className="rounded-xl border border-[var(--kinpaku)]/45 bg-[var(--kinpaku-soft)]/60 p-5 text-center">
              <LuckyDayStarIcon size={28} className="mx-auto" />
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--ink)]">
                {currentDraw.sourceNote}
              </h3>
              <p className="mx-auto mt-1.5 max-w-xl text-sm text-[var(--ink-secondary)]">
                {t.history.upcomingNotice}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('vault')}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--torii)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--torii-hover)]"
              >
                <TicketVaultIcon size={16} className="text-white" />
                <span>{t.history.tabVault}</span>
              </button>
            </div>
          ) : currentDraw ? (
            <>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                <span className="font-bold text-[var(--ink)]">
                  {currentDraw.year} · 第{currentDraw.drawNumber}回 ({currentDraw.drawDate})
                </span>
                <span>{currentDraw.sourceNote}</span>
              </div>

              {/* Modern Web Guidance Responsive Table */}
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="archive-table-caption"
                className="mwg-table-wrapper"
              >
                <table className="mwg-table mwg-table-stacked">
                  <caption id="archive-table-caption" className="sr-only">
                    {currentDraw.year} {currentDraw.type} winning numbers
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{t.history.prizeTierCol}</th>
                      <th scope="col">{t.history.amountCol}</th>
                      <th scope="col">{t.history.winningNumbersCol}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">{rankNames.first[lang]}</th>
                      <td data-label={t.history.amountCol} className="font-ticket font-bold text-[var(--torii-text)]">
                        {formatYen(currentDraw.firstPrizeYen, lang)}
                      </td>
                      <td data-label={t.history.winningNumbersCol} className="font-ticket text-base font-bold text-[var(--ink)]">
                        {currentDraw.first.group !== undefined
                          ? `${String(currentDraw.first.group).padStart(2, '0')}組 `
                          : `組下1ケタ ${currentDraw.first.groupLastDigit}組 `}
                        {currentDraw.first.number}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{rankNames.zenkogo[lang]}</th>
                      <td data-label={t.history.amountCol} className="font-ticket font-bold text-[var(--kinpaku-text)]">
                        {formatYen(currentDraw.zenkogoYen, lang)}
                      </td>
                      <td data-label={t.history.winningNumbersCol} className="font-ticket text-sm">
                        {Number(currentDraw.first.number) - 1} / {Number(currentDraw.first.number) + 1}
                      </td>
                    </tr>
                    {currentDraw.kumichigaiYen && (
                      <tr>
                        <th scope="row">{rankNames.kumichigai[lang]}</th>
                        <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                          {formatYen(currentDraw.kumichigaiYen, lang)}
                        </td>
                        <td data-label={t.history.winningNumbersCol} className="font-ticket text-sm">
                          組違い {currentDraw.first.number}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th scope="row">{rankNames.second[lang]}</th>
                      <td data-label={t.history.amountCol} className="font-ticket font-bold text-[var(--aizome)]">
                        {formatYen(currentDraw.secondYen, lang)}
                      </td>
                      <td data-label={t.history.winningNumbersCol} className="font-ticket text-xs leading-relaxed">
                        {currentDraw.second
                          .map((s) =>
                            s.allGroups
                              ? `各組共通 ${s.number}`
                              : s.group !== undefined
                                ? `${String(s.group).padStart(2, '0')}組 ${s.number}`
                                : `組下1ケタ${s.groupLastDigit}組 ${s.number}`
                          )
                          .join(' · ')}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{rankNames.third[lang]}</th>
                      <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                        {formatYen(currentDraw.thirdYen, lang)}
                      </td>
                      <td data-label={t.history.winningNumbersCol} className="font-ticket text-xs leading-relaxed">
                        {currentDraw.third
                          .map((s) =>
                            s.lastDigits
                              ? `下${s.lastDigits.length}ケタ ${s.lastDigits}`
                              : s.allGroups
                                ? `各組共通 ${s.number}`
                                : s.group !== undefined
                                  ? `${String(s.group).padStart(2, '0')}組 ${s.number}`
                                  : `組下1ケタ${s.groupLastDigit}組 ${s.number}`
                          )
                          .join(' · ')}
                      </td>
                    </tr>
                    {currentDraw.fourthYen && currentDraw.fourth && (
                      <tr>
                        <th scope="row">{rankNames.fourth[lang]}</th>
                        <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                          {formatYen(currentDraw.fourthYen, lang)}
                        </td>
                        <td data-label={t.history.winningNumbersCol} className="font-ticket text-xs">
                          {currentDraw.fourth
                            .map((s) =>
                              s.lastDigits
                                ? `下${s.lastDigits.length}ケタ ${s.lastDigits}`
                                : s.groupLastDigit !== undefined
                                  ? `組下1ケタ${s.groupLastDigit}組 ${s.number}`
                                  : `各組共通 ${s.number}`
                            )
                            .join(' · ')}
                        </td>
                      </tr>
                    )}
                    {currentDraw.fifthYen && currentDraw.fifthLastDigits && (
                      <tr>
                        <th scope="row">{rankNames.fifth[lang]}</th>
                        <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                          {formatYen(currentDraw.fifthYen, lang)}
                        </td>
                        <td data-label={t.history.winningNumbersCol} className="font-ticket text-sm font-bold">
                          下{currentDraw.fifthLastDigits[0]?.length ?? 3}ケタ: {currentDraw.fifthLastDigits.join(' · ')}
                        </td>
                      </tr>
                    )}
                    {currentDraw.sixthYen && currentDraw.sixthLastDigits && (
                      <tr>
                        <th scope="row">{rankNames.sixth[lang]}</th>
                        <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                          {formatYen(currentDraw.sixthYen, lang)}
                        </td>
                        <td data-label={t.history.winningNumbersCol} className="font-ticket text-sm font-bold">
                          下{currentDraw.sixthLastDigits[0]?.length ?? 2}ケタ: {currentDraw.sixthLastDigits.join(' · ')}
                        </td>
                      </tr>
                    )}
                    {currentDraw.seventhYen && currentDraw.seventhLastDigits && (
                      <tr>
                        <th scope="row">{rankNames.seventh[lang]}</th>
                        <td data-label={t.history.amountCol} className="font-ticket font-semibold">
                          {formatYen(currentDraw.seventhYen, lang)}
                        </td>
                        <td data-label={t.history.winningNumbersCol} className="font-ticket text-sm font-bold">
                          下1ケタ: {currentDraw.seventhLastDigits.join(' · ')}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* TAB 2: Personal Ticket Vault & Auto-Checker */}
      <div
        role="tabpanel"
        aria-labelledby="history-tab-vault"
        hidden={activeTab !== 'vault'}
      >
        <div className="grid gap-5 lg:grid-cols-12">
          <form onSubmit={handleAddTicket} className="washi-card p-5 lg:col-span-5">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-[var(--ink)]">
              <TicketVaultIcon size={22} />
              <h3>{t.history.vaultTitle}</h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {t.history.vaultSub}
            </p>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {(['jumbo', 'mini'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setEntryType(kind)}
                    aria-pressed={entryType === kind}
                    className={`rounded-xl border py-2 text-xs font-bold ${
                      entryType === kind
                        ? 'border-[var(--aizome)] bg-[var(--aizome-soft)] text-[var(--aizome)]'
                        : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {kind === 'jumbo' ? 'Jumbo (1–200組)' : 'Mini (1–100組)'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(['single', 'renban'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setEntryMode(mode)}
                    aria-pressed={entryMode === mode}
                    className={`rounded-xl border py-2 text-xs font-bold ${
                      entryMode === mode
                        ? 'border-[var(--torii)] bg-[var(--torii-soft)] text-[var(--torii-text)]'
                        : 'border-[var(--seal-border)] bg-[var(--washi-bg)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {mode === 'single' ? t.history.vaultModeSingle : t.history.vaultModeRenban}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-4">
                  <label htmlFor="vault-group" className="block text-[11px] font-bold text-[var(--ink-secondary)]">
                    {t.history.vaultGroupLabel}
                  </label>
                  <input
                    id="vault-group"
                    type="number"
                    min={1}
                    max={entryType === 'mini' ? 100 : 200}
                    value={groupInput}
                    onChange={(e) => setGroupInput(e.target.value)}
                    className="font-ticket mt-1 w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div className="col-span-8">
                  <label htmlFor="vault-number" className="block text-[11px] font-bold text-[var(--ink-secondary)]">
                    {t.history.vaultNumberLabel}
                  </label>
                  <input
                    id="vault-number"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={numberInput}
                    onChange={(e) => setNumberInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="font-ticket mt-1 w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-sm font-bold"
                  />
                </div>
              </div>

              {formError && <p className="text-xs font-semibold text-[var(--torii-text)]">{formError}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--torii)] py-2.5 text-xs font-bold text-white transition hover:bg-[var(--torii-hover)]"
              >
                {t.history.vaultAddBtn}
              </button>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleLoadDemo2025}
                  className="flex-1 rounded-xl border border-[var(--kinpaku)]/50 bg-[var(--kinpaku-soft)]/70 px-3 py-2 text-xs font-bold text-[var(--kinpaku-text)] hover:bg-[var(--kinpaku-soft)]"
                >
                  {t.history.vaultDemoBtn}
                </button>
                {vault.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setVault([])}
                    className="rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--torii-text)]"
                  >
                    {t.history.vaultClearBtn}
                  </button>
                )}
              </div>

              <p className="text-[11px] text-[var(--ink-muted)]">{t.history.vaultPrivacyNote}</p>
            </div>
          </form>

          {/* Saved Tickets & Auto-Check Output */}
          <div className="washi-card flex flex-col p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--seal-border)] pb-3.5">
              <div className="flex items-center gap-2">
                <label htmlFor="check-year-select" className="text-xs font-bold text-[var(--ink-secondary)]">
                  {t.history.vaultCheckYearLabel}:
                </label>
                <select
                  id="check-year-select"
                  value={checkYear}
                  onChange={(e) => setCheckYear(Number(e.target.value))}
                  className="font-ticket rounded-lg border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-2.5 py-1.5 text-xs font-bold"
                >
                  <option value={2026}>2026 (第1134回 · 12/31)</option>
                  {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-[var(--ink-muted)]">{t.history.vaultTotalWon}</div>
                <div className="font-ticket text-lg font-bold text-[var(--matsuba)]">
                  {formatYen(totalVaultWon, lang)}
                </div>
              </div>
            </div>

            {vaultCheckResults.some((r) => r.match.allMatchedRanks.length > 1) && (
              <p className="mb-3 rounded-lg border border-[var(--warning-border)] bg-[var(--warning-bg)] px-3 py-2 text-xs text-[var(--warning-text)]">
                {lang === 'ja'
                  ? '複数の等級に該当する券があります。表示額は最高等級のみの目安です。重複当せん時の支払いは宝くじ公式サイトまたは窓口でご確認ください。'
                  : lang === 'en'
                    ? 'Some tickets match more than one tier. The amount shown is the highest single tier only (a minimum). Confirm how overlapping wins are paid on the official site or at the counter.'
                    : 'Một số vé trúng nhiều hạng. Số tiền hiển thị chỉ tính hạng cao nhất (mức tối thiểu). Hãy xác nhận cách chi trả khi trúng chồng hạng trên trang chính thức hoặc tại quầy.'}
              </p>
            )}

            {vaultCheckResults.length === 0 ? (
              <div className="flex flex-1 items-center justify-center py-12 text-center text-sm text-[var(--ink-muted)]">
                {t.history.vaultEmpty}
              </div>
            ) : (
              <ul className="mt-3 max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
                {vaultCheckResults.map(({ ticket, match, harmony }) => (
                  <li
                    key={ticket.id}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                      match.status === 'won'
                        ? 'border-[var(--matsuba)] bg-[var(--matsuba-soft)]/70'
                        : 'border-[var(--seal-border)] bg-[var(--washi-bg)]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[var(--ink)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                          {ticket.lotteryType}
                        </span>
                        <span className="font-ticket text-sm font-bold text-[var(--ink)]">
                          {String(ticket.group).padStart(2, '0')}組 {ticket.number}
                        </span>
                        <span className="rounded-full bg-[var(--kinpaku-soft)] px-2 py-0.5 font-ticket text-[11px] font-bold text-[var(--kinpaku-text)]">
                          {t.history.vaultHarmony}: {harmony.score}/100
                        </span>
                      </div>
                      {ticket.note && (
                        <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{ticket.note}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      {match.status === 'won' ? (
                        <div className="text-right">
                          <div className="inline-flex items-center gap-1 text-xs font-bold text-[var(--matsuba)]">
                            <CheckSealIcon size={15} />
                            <span>
                              {t.history.vaultStatusWon}{' '}
                              {rankNames[match.matchedRanks[0]?.rankKey ?? 'seventh']?.[lang]}
                            </span>
                          </div>
                          <div className="font-ticket text-sm font-bold text-[var(--torii-text)]">
                            +{formatYen(match.totalWonYen, lang)}
                          </div>
                        </div>
                      ) : match.status === 'pending' ? (
                        <span className="rounded-full bg-[var(--aizome-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--aizome)]">
                          {t.history.vaultStatusPending}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--ink-muted)]">
                          {t.history.vaultStatusMiss}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setVault((prev) => prev.filter((v) => v.id !== ticket.id))}
                        aria-label="Remove ticket"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-white hover:text-[var(--torii-text)]"
                      >
                        <TrashBinIcon size={16} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* TAB 3: Real Pearson Chi-Square Statistical Audit */}
      <div
        role="tabpanel"
        aria-labelledby="history-tab-stats"
        hidden={activeTab !== 'stats'}
      >
        <div className="washi-card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ChiSquareChartIcon size={24} />
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              {t.history.chiSquareTitle}
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{t.history.chiSquareDesc}</p>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3.5">
              <div className="text-xs text-[var(--ink-muted)]">{t.history.chiSample}</div>
              <div className="font-ticket mt-1 text-2xl font-bold text-[var(--ink)]">
                {chiReport.sampleSizeDigits}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3.5">
              <div className="text-xs text-[var(--ink-muted)]">{t.history.chiStat}</div>
              <div className="font-ticket mt-1 text-2xl font-bold text-[var(--aizome)]">
                χ² = {chiReport.chiSquareStat}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3.5">
              <div className="text-xs text-[var(--ink-muted)]">{t.history.sumDistributionNote}</div>
              <div className="font-ticket mt-1 text-2xl font-bold text-[var(--kinpaku-text)]">
                {chiReport.historicalFirstSumAvg}{' '}
                <span className="text-xs font-normal text-[var(--ink-muted)]">
                  (μ = {TICKET_SUM_STATS.mean})
                </span>
              </div>
            </div>
          </div>

          {/* Crisp SVG Digit Frequency Bar Chart (0..9) */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--ink-secondary)]">
                {lang === 'ja'
                  ? '数字 0〜9 の実測出現回数'
                  : lang === 'en'
                    ? 'Observed Frequency (Digits 0–9)'
                    : 'Tần suất thực tế từng chữ số (0–9)'}
              </span>
              <span className="inline-flex items-center gap-1.5 font-ticket font-bold text-[var(--torii-text)]">
                <span className="inline-block w-5 border-t-2 border-dashed border-[#C82829]" />
                Expected = {chiReport.expectedPerDigit.toFixed(1)}
              </span>
            </div>
            {(() => {
              const maxCount = Math.max(...chiReport.observedCounts, chiReport.expectedPerDigit * 1.25, 1);
              const expectedY = 148 - (chiReport.expectedPerDigit / maxCount) * 116;
              return (
                <svg viewBox="0 0 600 185" className="h-48 w-full min-w-[440px]" role="img" aria-label="Digit frequency chart 0 to 9">
                  {/* Expected Uniform dashed line */}
                  <line
                    x1="28"
                    y1={expectedY}
                    x2="580"
                    y2={expectedY}
                    stroke="#C82829"
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />

                  {chiReport.observedCounts.map((count, digit) => {
                    const barH = (count / maxCount) * 116;
                    const x = 42 + digit * 54;
                    const y = 148 - barH;
                    return (
                      <g key={digit}>
                        <rect
                          x={x}
                          y={y}
                          width="34"
                          height={barH}
                          rx="5"
                          fill={count >= chiReport.expectedPerDigit ? '#C68B00' : '#1E4068'}
                          opacity="0.88"
                        />
                        <text x={x + 17} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1A1D21">
                          {count}
                        </text>
                        <text x={x + 17} y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4A515B">
                          {digit}
                        </text>
                      </g>
                    );
                  })}
                  <line x1="28" y1="148" x2="580" y2="148" stroke="#C5B9A6" strokeWidth="1.5" />
                </svg>
              );
            })()}
          </div>

          <div className="mt-4 rounded-xl border border-[var(--matsuba)]/30 bg-[var(--matsuba-soft)]/70 p-3.5 text-xs font-semibold text-[var(--matsuba)] sm:text-sm">
            {chiReport.isUniformAt05 ? t.history.chiVerdictUniform : t.history.chiVerdictSkew}
          </div>
        </div>
      </div>
    </section>
  );
}
