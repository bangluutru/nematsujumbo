import { useState } from 'react';
import { DICT, type Lang } from '../../i18n';
import { SALE_CALENDAR_2026, type AuspiciousTag, type SaleCalendarDay } from '../../data/calendar2026';
import { TRUE_STORIES } from '../../data/stories';
import { DEITY_LIST } from '../../data/deities';
import { buildNenmatsuIcs } from '../../engine/icsExport';
import type { LotteryType } from '../../data/prize2026';
import type { PackStrategyCode } from '../../engine/numerology';
import { NativeDialog } from '../common/NativeDialog';
import {
  CalendarIcsIcon,
  LuckyDayStarIcon,
  WarningFujojuIcon,
  SpeechCardIcon,
  SpeakerWaveIcon,
  StoryScrollIcon,
  ShieldDisclaimerIcon,
  ArrowOutIcon,
  NoshiEnvelopeIcon,
} from '../icons';

interface CultureSectionProps {
  lang: Lang;
  recommendedLuckyDate: string;
}

const TAG_LABELS: Record<AuspiciousTag, string> = {
  tensha: '天赦日',
  ichiryu: '一粒万倍日',
  kinoene: '甲子',
  taian: '大安',
  tora: '寅の日',
  mi: '巳の日',
  tsuchinoto_mi: '己巳の日',
  fujoju: '不成就日',
  launch: '発売日',
  final: '最終日',
};

export function CultureSection({ lang, recommendedLuckyDate }: CultureSectionProps) {
  const t = DICT[lang];
  const [selectedDay, setSelectedDay] = useState<SaleCalendarDay>(
    () => SALE_CALENDAR_2026.find((d) => d.date === '2026-12-16') ?? SALE_CALENDAR_2026[0]
  );

  // Point-and-Speak Counter Card state
  const [psLottery, setPsLottery] = useState<LotteryType>('jumbo');
  const [psPack, setPsPack] = useState<PackStrategyCode>('renban');
  const [psSets, setPsSets] = useState<1 | 2 | 3>(1);
  const [psFullscreen, setPsFullscreen] = useState(false);

  const buildCounterPhrase = () => {
    const lotJa = psLottery === 'mini' ? '年末ジャンボミニ' : '年末ジャンボ宝くじ';
    const lotReading = psLottery === 'mini' ? 'ねんまつジャンボミニ' : 'ねんまつジャンボたからくじ';
    const lotVi = psLottery === 'mini' ? 'Nenmatsu Jumbo Mini' : 'Nenmatsu Jumbo';

    if (psPack === 'sanrenbara') {
      const totalTickets = psSets * 30;
      return {
        ja: `${lotJa}の「3連バラ」を${psSets}セット（${totalTickets}枚）ください。`,
        reading: `${lotReading} の さんれんばら を ${psSets}セット（${totalTickets}まい）ください。`,
        meaningVi: `Cho tôi ${psSets} bộ 3-Renbara (${totalTickets} tờ = ${(totalTickets * 300).toLocaleString()}¥) loại ${lotVi}.`,
        meaningEn: `Please give me ${psSets} set(s) of 3-Renbara (${totalTickets} tickets = ¥${(totalTickets * 300).toLocaleString()}) for ${lotVi}.`,
      };
    }

    if (psPack === 'fukuren100') {
      return {
        ja: `${lotJa}の「福連100」を1セット（100枚）ください。`,
        reading: `${lotReading} の ふくれんひゃく を 1セット（100まい）ください。`,
        meaningVi: `Cho tôi 1 bộ Fukuren 100 (100 tờ = 30.000¥) loại ${lotVi}.`,
        meaningEn: `Please give me 1 set of Fukuren 100 (100 tickets = ¥30,000) for ${lotVi}.`,
      };
    }

    const totalTickets = psSets * 10;
    const packJa = psPack === 'bara' ? 'バラ' : '連番';
    const packRead = psPack === 'bara' ? 'バラ' : 'れんばん';
    return {
      ja: `${lotJa}を「${packJa}」で${totalTickets}枚ください。`,
      reading: `${lotReading} を ${packRead} で ${totalTickets}まい ください。`,
      meaningVi: `Cho tôi ${totalTickets} tờ (${(totalTickets * 300).toLocaleString()}¥) loại ${lotVi} kiểu ${packJa}.`,
      meaningEn: `Please give me ${totalTickets} ${psPack === 'bara' ? 'Bara (mixed)' : 'Renban (consecutive)'} tickets (¥${(totalTickets * 300).toLocaleString()}) of ${lotVi}.`,
    };
  };

  const phrase = buildCounterPhrase();

  const handleSpeakJa = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase.ja);
    utter.lang = 'ja-JP';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const handleDownloadIcs = () => {
    const ics = buildNenmatsuIcs(lang, recommendedLuckyDate);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nenmatsu-jumbo-2026-lucky-calendar.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const weekdayLabels =
    lang === 'ja'
      ? ['日', '月', '火', '水', '木', '金', '土']
      : lang === 'en'
        ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        : ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  const ratingCellStyle: Record<SaleCalendarDay['rating'], string> = {
    supreme: 'border-[var(--torii)] bg-[var(--torii)] text-white shadow-sm',
    great: 'border-[var(--kinpaku)] bg-[var(--kinpaku-soft)] text-[var(--kinpaku-text)]',
    good: 'border-[var(--matsuba)]/45 bg-[var(--matsuba-soft)] text-[var(--matsuba)]',
    caution: 'border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-text)]',
    normal: 'border-[var(--seal-border)] bg-[var(--washi-card)] text-[var(--ink-secondary)]',
  };

  return (
    <section id="culture" tabIndex={-1} className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          {t.culture.sectionTitle}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--ink-secondary)]">
          {t.culture.sectionSub}
        </p>
      </div>

      {/* 1. 32-Day Auspicious & Caution Calendar + .ICS Export */}
      <div className="washi-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <CalendarIcsIcon size={22} />
              <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                {t.culture.calendarTitle}
              </h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {t.culture.calendarSub}
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--torii)]"
          >
            <CalendarIcsIcon size={16} className="text-white" />
            <span>{t.culture.icsBtn}</span>
          </button>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold">
          <span className="rounded-full bg-[var(--torii)] px-2.5 py-0.5 text-white">★ {t.culture.legendSupreme}</span>
          <span className="rounded-full border border-[var(--kinpaku)] bg-[var(--kinpaku-soft)] px-2.5 py-0.5 text-[var(--kinpaku-text)]">{t.culture.legendGreat}</span>
          <span className="rounded-full border border-[var(--matsuba)]/40 bg-[var(--matsuba-soft)] px-2.5 py-0.5 text-[var(--matsuba)]">{t.culture.legendGood}</span>
          <span className="rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-0.5 text-[var(--warning-text)]">⚠ {t.culture.legendCaution}</span>
        </div>

        {/* Selected Day Detail Bar placed directly above grid so mobile taps reveal details immediately */}
        <div className="mt-4 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-ticket text-base font-bold text-[var(--ink)]">
                {selectedDay.date} ({weekdayLabels[selectedDay.weekdayIndex]})
              </span>
              <span className="rounded-md bg-[var(--washi-muted)] px-2 py-0.5 text-xs font-bold text-[var(--ink-secondary)]">
                {selectedDay.rokuyo}
              </span>
              {selectedDay.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    tag === 'fujoju'
                      ? 'bg-[var(--warning-bg)] text-[var(--warning-text)]'
                      : 'bg-[var(--torii-soft)] text-[var(--torii-text)]'
                  }`}
                >
                  {TAG_LABELS[tag]}
                </span>
              ))}
            </div>
            {selectedDay.recommendedWindow && (
              <span className="font-ticket text-xs font-bold text-[var(--matsuba)]">
                ⏰ {selectedDay.recommendedWindow}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {selectedDay.note[lang]}
          </p>
        </div>

        {/* 32-day interactive grid */}
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {SALE_CALENDAR_2026.map((day) => {
            const isSelected = selectedDay.date === day.date;
            return (
              <button
                key={day.date}
                type="button"
                onClick={() => setSelectedDay(day)}
                aria-pressed={isSelected}
                className={`flex min-h-[64px] flex-col items-start rounded-xl border p-2 text-left transition ${ratingCellStyle[day.rating]} ${
                  isSelected ? 'ring-2 ring-[var(--ink)] ring-offset-1' : 'hover:opacity-90'
                }`}
              >
                <div className="flex w-full items-center justify-between text-[10px] opacity-85">
                  <span>{day.month}/{day.dayOfMonth}</span>
                  <span>{weekdayLabels[day.weekdayIndex]}</span>
                </div>
                <div className="mt-0.5 text-xs font-bold">{day.rokuyo}</div>
                <div className="mt-1 flex flex-wrap gap-0.5">
                  {day.rating === 'supreme' && <LuckyDayStarIcon size={12} />}
                  {day.rating === 'caution' && <WarningFujojuIcon size={12} />}
                  {day.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-[9px] font-bold leading-tight">
                      {TAG_LABELS[tag]}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Point-and-Speak Counter Card + Tax/Foreigner Guide */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="washi-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2">
            <SpeechCardIcon size={22} />
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              {t.culture.pointSpeakTitle}
            </h3>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t.culture.pointSpeakSub}
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <select
              aria-label="Lottery type"
              value={psLottery}
              onChange={(e) => setPsLottery(e.target.value as LotteryType)}
              className="rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-bold"
            >
              <option value="jumbo">年末ジャンボ (Jumbo)</option>
              <option value="mini">年末ジャンボミニ (Mini)</option>
            </select>
            <select
              aria-label="Pack style"
              value={psPack}
              onChange={(e) => setPsPack(e.target.value as PackStrategyCode)}
              className="rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-bold"
            >
              <option value="renban">連番 (Renban)</option>
              <option value="bara">バラ (Bara)</option>
              <option value="sanrenbara">3連バラ (30枚)</option>
              <option value="fukuren100">福連100 (100枚)</option>
            </select>
            <select
              aria-label="Sets"
              value={psSets}
              disabled={psPack === 'fukuren100'}
              onChange={(e) => setPsSets(Number(e.target.value) as 1 | 2 | 3)}
              className="rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-bold disabled:opacity-50"
            >
              <option value={1}>1 set</option>
              <option value={2}>2 sets</option>
              <option value={3}>3 sets</option>
            </select>
          </div>

          <div className="mt-4 rounded-2xl border-2 border-[var(--torii)]/35 bg-[#FFFDF9] p-5">
            <p className="font-display text-xl font-bold leading-snug text-[var(--ink)] sm:text-2xl">
              {phrase.ja}
            </p>
            <p className="mt-2 text-xs font-medium text-[var(--torii-text)]">{phrase.reading}</p>
            <p className="mt-2 border-t border-dashed border-[var(--seal-border)] pt-2 text-xs text-[var(--ink-secondary)]">
              {lang === 'ja'
                ? `そのまま売り場窓口でご提示ください · EN: ${phrase.meaningEn}`
                : lang === 'en'
                  ? phrase.meaningEn
                  : phrase.meaningVi}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPsFullscreen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--torii)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--torii-hover)]"
            >
              <SpeechCardIcon size={16} className="text-white" />
              <span>{t.culture.pointSpeakFullscreen}</span>
            </button>
            <button
              type="button"
              onClick={handleSpeakJa}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-4 py-2.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--torii)]"
            >
              <SpeakerWaveIcon size={16} />
              <span>{t.culture.pointSpeakListen}</span>
            </button>
          </div>
        </div>

        {/* Foreign Residents Tax & Gift-Tax Warning Guide */}
        <div className="washi-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2">
            <ShieldDisclaimerIcon size={22} />
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              {t.culture.taxGuideTitle}
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {t.culture.taxGuideItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3.5"
              >
                <h4 className="text-sm font-bold text-[var(--torii-text)]">{item.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. True Stories Showcase */}
      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <StoryScrollIcon size={24} />
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
              {t.culture.storiesTitle}
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] sm:text-sm">{t.culture.storiesSub}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRUE_STORIES.map((story) => (
            <article key={story.id} className="washi-card flex flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-full bg-[var(--washi-muted)] px-2.5 py-0.5 font-bold text-[var(--ink-secondary)]">
                    {story.prefecture[lang]}
                  </span>
                  <span className="font-ticket rounded-full bg-[var(--kinpaku-soft)] px-2.5 py-0.5 font-bold text-[var(--kinpaku-text)]">
                    {story.prizeHighlight[lang]}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold leading-snug text-[var(--ink)]">
                  {story.title[lang]}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {story.body[lang]}
                </p>
                {story.quote && (
                  <blockquote className="mt-3 border-l-3 border-[var(--torii)] bg-[var(--torii-soft)]/50 px-3 py-2 font-display text-xs italic text-[var(--torii-text)]">
                    “{story.quote[lang]}”
                  </blockquote>
                )}
              </div>
              <div className="mt-4 border-t border-[var(--seal-border)] pt-2.5 text-[11px] text-[var(--ink-muted)]">
                {t.culture.sourceLabel}:{' '}
                <a
                  href={story.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="touch-link inline-flex items-center gap-0.5 font-semibold text-[var(--aizome)] underline"
                >
                  <span>{story.sourceName}</span>
                  <ArrowOutIcon size={11} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4. Seven Lucky Gods (七福神) Gallery + Cultural Glossary */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="washi-card p-5 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <NoshiEnvelopeIcon size={20} />
            <h3 className="font-display text-lg font-bold text-[var(--ink)]">
              {lang === 'ja'
                ? '七福神ギャラリー（数秘ライフパス対応）'
                : lang === 'en'
                  ? 'Seven Lucky Gods Gallery (Shichifukujin)'
                  : 'Bộ sưu tập Thất Phúc Thần Nhật Bản (七福神)'}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DEITY_LIST.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-2.5 text-center"
              >
                <img
                  src={d.image}
                  alt={d.name[lang]}
                  width={240}
                  height={240}
                  loading="lazy"
                  className="aspect-square w-full rounded-lg object-cover"
                />
                <div className="mt-2 font-display text-xs font-bold text-[var(--ink)]">
                  {d.kanji}
                </div>
                <div className="text-[10px] text-[var(--ink-muted)]">
                  LP: {d.lifePaths.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <details className="washi-card washi-disclosure p-5 lg:col-span-5" open>
          <summary className="font-display text-lg font-bold text-[var(--ink)]">
            <span>{t.culture.glossaryTitle}</span>
            <span className="disclosure-chevron text-xs text-[var(--ink-muted)]" aria-hidden="true">▼</span>
          </summary>
          <dl className="mt-2 divide-y divide-[var(--seal-border)] text-xs">
            {t.culture.glossaryItems.map((g) => (
              <div key={g.term} className="py-2">
                <dt className="font-bold text-[var(--torii-text)]">
                  {g.term}{' '}
                  <span className="font-normal text-[var(--ink-muted)]">({g.reading})</span>
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">{g.meaning}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

      {/* Fullscreen Point-and-Speak Native <dialog> for Counter Clerk */}
      <NativeDialog
        open={psFullscreen}
        onClose={() => setPsFullscreen(false)}
        titleId="point-speak-modal-title"
        title="売り場指さしカード / Counter Order Card"
        lightDismiss
        closeLabel={t.common.close}
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4 py-2 text-center">
          <p className="font-display text-3xl font-bold leading-snug text-[var(--ink)] sm:text-4xl">
            {phrase.ja}
          </p>
          <p className="text-base font-semibold text-[var(--torii-text)]">{phrase.reading}</p>
          <p className="rounded-xl bg-[var(--washi-bg)] p-3 text-sm text-[var(--ink-secondary)]">
            {lang === 'ja'
              ? `このまま売り場スタッフへお見せください · ${phrase.meaningEn}`
              : lang === 'en'
                ? phrase.meaningEn
                : phrase.meaningVi}
          </p>
          <button
            type="button"
            onClick={handleSpeakJa}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--torii)]"
          >
            <SpeakerWaveIcon size={18} className="text-white" />
            <span>{t.culture.pointSpeakListen}</span>
          </button>
        </div>
      </NativeDialog>
    </section>
  );
}
