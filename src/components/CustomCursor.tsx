import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const hasTouchOnly = window.matchMedia('(hover: none)').matches;
    if (!finePointer || hasTouchOnly) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let ringScale = 1;
    let targetScale = 1;
    let visible = false;
    let currentLabel = '';

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, [data-cursor="magnetic"]';

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(interactiveSelector) as HTMLElement | null;

      if (interactive) {
        const customLabel = interactive.getAttribute('data-cursor-label') || '';
        currentLabel = customLabel;
        targetScale = customLabel ? 2.15 : 1.45;
      } else {
        currentLabel = '';
        targetScale = 1;
      }
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const onMouseDown = () => {
      targetScale = 0.85;
    };

    const onMouseUp = () => {
      targetScale = 1;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    let rafId = 0;
    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ringScale += (targetScale - ringScale) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }

      if (labelRef.current) {
        labelRef.current.textContent = currentLabel;
        labelRef.current.style.opacity = currentLabel && visible ? '1' : '0';
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing aura ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-white/75 bg-white/10 backdrop-blur-[1px] mix-blend-difference transition-opacity duration-200 flex items-center justify-center"
        style={{ opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="text-[7px] font-mono-tag font-medium tracking-widest text-white uppercase"
        />
      </div>

      {/* Glowing white dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] mix-blend-difference transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
