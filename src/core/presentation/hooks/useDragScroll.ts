import { useRef, useState, type MouseEvent } from 'react';

/**
 * Enables touch-like horizontal pointer drag scrolling on desktop browsers
 * while preserving normal click handling when the user doesn't drag.
 */
export function useDragScroll() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const moved = useRef(false);

  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    setIsDragging(true);
    moved.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeftStart.current = el.scrollLeft;
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = ref.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - startX.current;
    if (Math.abs(delta) > 4) {
      moved.current = true;
    }
    el.scrollLeft = scrollLeftStart.current - delta;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (moved.current) {
      e.stopPropagation();
      e.preventDefault();
      moved.current = false;
    }
  };

  return {
    ref,
    isDragging,
    handlers: {
      onMouseDown,
      onMouseMove,
      onMouseUp: stopDragging,
      onMouseLeave: stopDragging,
      onClickCapture,
    },
  };
}
