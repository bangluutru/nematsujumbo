import { useEffect, useRef, useState, type ReactNode } from 'react';

interface LazyOnVisibleProps {
  /** Rendered (and its code chunk fetched) only once the placeholder is near the viewport. */
  children: ReactNode;
  /** Placeholder shown until then; keeps layout stable and anchors in-page navigation. */
  placeholder: ReactNode;
  rootMargin?: string;
}

export function LazyOnVisible({ children, placeholder, rootMargin = '600px 0px' }: LazyOnVisibleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) return <>{children}</>;
  return <div ref={ref}>{placeholder}</div>;
}
