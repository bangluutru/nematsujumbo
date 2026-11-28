import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** 'page' = full-screen fallback; 'section' = compact card that keeps the rest of the app alive. */
  variant?: 'page' | 'section';
  /** localStorage keys offered for reset on the page-level fallback. */
  resetStorageKeys?: string[];
}

interface ErrorBoundaryState {
  failed: boolean;
}

const MESSAGE = {
  title: 'Có lỗi xảy ra · 問題が発生しました · Something went wrong',
  body: 'Vui lòng tải lại trang. / ページを再読み込みしてください。 / Please reload the page.',
  reload: 'Tải lại / 再読み込み / Reload',
  reset: 'Xóa dữ liệu lưu cục bộ rồi tải lại / 保存データを削除 / Clear saved data & reload',
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  private handleReload = () => window.location.reload();

  private handleReset = () => {
    try {
      for (const key of this.props.resetStorageKeys ?? []) localStorage.removeItem(key);
    } catch {
      // Ignore storage restriction
    }
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;

    const compact = this.props.variant === 'section';
    return (
      <div
        role="alert"
        className={
          compact
            ? 'washi-card my-6 p-6 text-center text-sm text-[var(--ink-secondary)]'
            : 'mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center gap-4 p-6 text-center'
        }
      >
        <p className="font-bold text-[var(--ink)]">{MESSAGE.title}</p>
        <p className="text-sm text-[var(--ink-secondary)]">{MESSAGE.body}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-xl bg-[var(--torii)] px-4 py-2 text-xs font-bold text-white"
          >
            {MESSAGE.reload}
          </button>
          {!compact && (this.props.resetStorageKeys?.length ?? 0) > 0 && (
            <button
              type="button"
              onClick={this.handleReset}
              className="rounded-xl border border-[var(--seal-border-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink)]"
            >
              {MESSAGE.reset}
            </button>
          )}
        </div>
      </div>
    );
  }
}
