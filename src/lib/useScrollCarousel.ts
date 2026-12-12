"use client";

import { useCallback, useRef, useState } from "react";

/** State and controls for a CSS scroll-snap track. */
export function useScrollCarousel<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ index: 0, atStart: true, atEnd: false });

  const onScroll = useCallback(() => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const next = {
      index: Math.round(el.scrollLeft / first.offsetWidth),
      atStart: el.scrollLeft < 2,
      atEnd: el.scrollLeft + el.clientWidth > el.scrollWidth - 2,
    };
    setState((prev) =>
      prev.index === next.index && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next,
    );
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (first.offsetWidth + gap) });
  }, []);

  return { ref, onScroll, step, ...state };
}
