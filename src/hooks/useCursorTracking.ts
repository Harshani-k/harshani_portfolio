import { useEffect, useRef } from 'react';

export interface CursorPosition {
  x: number;
  y: number;
  active: boolean;
  isTouch: boolean;
}

/**
 * Tracks pointer coordinates in a mutable ref at zero React re-render cost.
 * Supports mouse, pen/pointer events on desktop and touch interaction on mobile.
 */
export function useCursorTracking(disabled = false) {
  const cursorRef = useRef<CursorPosition>({
    x: 0,
    y: 0,
    active: false,
    isTouch: false,
  });

  useEffect(() => {
    if (disabled) return;

    let touchResetTimer: number | undefined;
    let lastTouchTime = 0;

    const updateMousePoint = (x: number, y: number) => {
      // Ignore synthetic compatibility mouse events fired right after touch interactions
      if (performance.now() - lastTouchTime < 700) return;
      if (touchResetTimer) {
        window.clearTimeout(touchResetTimer);
        touchResetTimer = undefined;
      }
      cursorRef.current.x = x;
      cursorRef.current.y = y;
      cursorRef.current.active = true;
      cursorRef.current.isTouch = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      updateMousePoint(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        lastTouchTime = performance.now();
        if (touchResetTimer) {
          window.clearTimeout(touchResetTimer);
          touchResetTimer = undefined;
        }
        cursorRef.current.x = e.clientX;
        cursorRef.current.y = e.clientY;
        cursorRef.current.active = true;
        cursorRef.current.isTouch = true;
      } else {
        updateMousePoint(e.clientX, e.clientY);
      }
    };

    const handleMouseLeave = () => {
      cursorRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchTime = performance.now();
        if (touchResetTimer) {
          window.clearTimeout(touchResetTimer);
          touchResetTimer = undefined;
        }
        cursorRef.current.x = e.touches[0].clientX;
        cursorRef.current.y = e.touches[0].clientY;
        cursorRef.current.active = true;
        cursorRef.current.isTouch = true;
      }
    };

    const handleTouchEnd = () => {
      lastTouchTime = performance.now();
      // Keep the tapped/dragged gaze briefly on mobile before returning smoothly to center
      if (touchResetTimer) window.clearTimeout(touchResetTimer);
      touchResetTimer = window.setTimeout(() => {
        cursorRef.current.active = false;
      }, 1100);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      if (touchResetTimer) window.clearTimeout(touchResetTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [disabled]);

  return cursorRef;
}
