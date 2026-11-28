import { useEffect, useState } from 'react';
import { DICT, type Lang } from '../../i18n';
import { ShieldDisclaimerIcon, CheckSealIcon } from '../icons';
import { NativeDialog } from '../common/NativeDialog';

interface DisclaimerLayerProps {
  lang: Lang;
}

const STORAGE_KEY = 'jumbo_enishi_2026_disclaimer_v1';

export function DisclaimerLayer({ lang }: DisclaimerLayerProps) {
  const t = DICT[lang];
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = localStorage.getItem(STORAGE_KEY);
      if (!seen) setModalOpen(true);
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage restriction
    }
    setModalOpen(false);
  };

  // Closing via ESC / backdrop is NOT consent: it only hides the dialog until next visit.
  const handleDismiss = () => setModalOpen(false);

  return (
    <>
      {/* Pinned Disclaimer Footer */}
      <footer className="mt-14 border-t border-[var(--seal-border-strong)] bg-[var(--washi-muted)]/90 pb-8 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <ShieldDisclaimerIcon size={20} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[var(--ink)]">{t.disclaimer.footerBar}</p>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                  Jumbo Enishi 2026 (jumbo.chottoday.com) · Washi &amp; Shinkō Design Language ·{' '}
                  <a
                    href="https://www.takarakuji-official.jp/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-[var(--torii-text)]"
                  >
                    {t.common.officialSite}
                  </a>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="shrink-0 rounded-lg border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--torii)] hover:text-[var(--torii-text)]"
            >
              {t.disclaimer.readMoreBtn}
            </button>
          </div>
        </div>
      </footer>

      {/* First-visit / On-demand Native Modal Dialog */}
      <NativeDialog
        open={modalOpen}
        onClose={handleDismiss}
        titleId="disclaimer-dialog-title"
        title={t.disclaimer.modalTitle}
        lightDismiss={false}
        closeLabel={t.common.close}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t.disclaimer.modalBody}
          </p>
          <ul className="space-y-3">
            {[t.disclaimer.bullet1, t.disclaimer.bullet2, t.disclaimer.bullet3, t.disclaimer.bullet4].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-3 text-xs leading-relaxed text-[var(--ink)] sm:text-sm"
              >
                <CheckSealIcon size={18} className="mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button
              type="button"
              autoFocus
              onClick={handleAccept}
              className="w-full rounded-xl bg-[var(--torii)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--torii-hover)]"
            >
              {t.disclaimer.acceptBtn}
            </button>
          </div>
        </div>
      </NativeDialog>
    </>
  );
}
