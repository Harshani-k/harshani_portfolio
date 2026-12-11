import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useCursorTracking } from '../hooks/useCursorTracking';
import { angleDistance, lerpAngle } from '../utils/lerpAngle';

interface FrameMeta {
  file: string;
  sourceFrame: number;
  angleRad: number;
  angleDeg: number;
  pose: string;
}

interface FrameManifest {
  sourceWidth: number;
  sourceHeight: number;
  backgroundColor: string;
  centerFrame: string;
  frames: FrameMeta[];
}

interface LoadedFrame {
  img: HTMLImageElement;
  angleRad: number;
  pose: string;
  file: string;
}

const SMOOTHING_FACTOR = 0.26;
const DEADZONE_RATIO = 0.12; // ~12% of screen radius around character face

export function CursorTrackingCharacter() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useCursorTracking(prefersReducedMotion);

  const [centerReady, setCenterReady] = useState(false);

  const centerImgRef = useRef<HTMLImageElement | null>(null);
  const bgColorRef = useRef<string>('#7f0c0f');
  const loadedFramesRef = useRef<LoadedFrame[]>([]);
  const smoothedAngleRef = useRef<number>(-Math.PI / 4);
  const hasAngleInitRef = useRef(false);
  const lastDrawnSrcRef = useRef<string>('');
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  useEffect(() => {
    let cancelled = false;

    const loadImage = (src: string): Promise<HTMLImageElement> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${src}`));
        img.src = src;
      });

    async function init() {
      try {
        // Preload center.webp immediately for direct eye contact default
        const centerImg = await loadImage('/frames/center.webp');
        if (cancelled) return;
        centerImgRef.current = centerImg;
        setCenterReady(true);

        if (prefersReducedMotion) return;

        const res = await fetch('/frames/manifest.json');
        if (!res.ok) return;
        const manifest = (await res.json()) as FrameManifest;
        if (cancelled) return;
        if (manifest.backgroundColor) {
          bgColorRef.current = manifest.backgroundColor;
        }

        const settled = await Promise.allSettled(
          manifest.frames.map(async (meta) => {
            const img = await loadImage(meta.file);
            return {
              img,
              angleRad: meta.angleRad,
              pose: meta.pose,
              file: meta.file,
            } satisfies LoadedFrame;
          })
        );

        if (cancelled) return;
        loadedFramesRef.current = settled
          .filter((r): r is PromiseFulfilledResult<LoadedFrame> => r.status === 'fulfilled')
          .map((r) => r.value);
      } catch {
        // Fallback portrait stays visible via /frames/center.webp or /character.png
      }
    }

    void init();

    return () => {
      cancelled = true;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));

      if (sizeRef.current.width !== w || sizeRef.current.height !== h || sizeRef.current.dpr !== dpr) {
        sizeRef.current = { width: w, height: h, dpr };
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        lastDrawnSrcRef.current = '';
      }
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const drawSingleFrame = (img: HTMLImageElement, pose: string, file: string) => {
      const { width, height, dpr } = sizeRef.current;
      if (width === 0 || height === 0) return;

      // Never draw or blend overlapping frames: draw exactly one frame at 100% opacity.
      // Use object-fit: contain math on the matched video backdrop so the full head,
      // hair crown, face, and shoulders always remain completely visible with zero cropping.
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = bgColorRef.current;
      ctx.fillRect(0, 0, width, height);

      const imgW = img.naturalWidth || 1280;
      const imgH = img.naturalHeight || 720;
      const scale = Math.min(width / imgW, height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (width - drawW) * 0.5;
      const offsetY = (height - drawH) * 0.5;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();

      canvas.dataset.pose = pose;
      canvas.dataset.frame = file;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const centerImg = centerImgRef.current;
      if (centerImg) {
        let frameToDraw: HTMLImageElement = centerImg;
        let poseLabel = 'center';
        let fileLabel = '/frames/center.webp';

        const frames = loadedFramesRef.current;
        const cursor = cursorRef.current;

        if (!prefersReducedMotion && cursor.active && frames.length > 0) {
          const rect = canvas.getBoundingClientRect();
          // Eye-line anchor in the 16:9 full-head portrait frame
          const faceX = rect.left + rect.width * 0.5;
          const faceY = rect.top + rect.height * 0.38;
          const dx = cursor.x - faceX;
          const dy = cursor.y - faceY;
          const dist = Math.hypot(dx, dy);

          const screenRadius = Math.hypot(window.innerWidth, window.innerHeight) * 0.5;
          const deadzone = screenRadius * DEADZONE_RATIO;

          if (dist <= deadzone) {
            // Inside ~12% screen radius deadzone: look directly at visitor
            hasAngleInitRef.current = false;
            frameToDraw = centerImg;
            poseLabel = 'center';
            fileLabel = '/frames/center.webp';
          } else {
            const targetAngle = Math.atan2(dy, dx);
            if (!hasAngleInitRef.current) {
              smoothedAngleRef.current = targetAngle;
              hasAngleInitRef.current = true;
            } else {
              // Frame-rate normalized circular interpolation anchored at 0.26 per 60Hz frame
              const alpha = 1 - Math.pow(1 - SMOOTHING_FACTOR, dt * 60);
              smoothedAngleRef.current = lerpAngle(
                smoothedAngleRef.current,
                targetAngle,
                alpha
              );
            }

            // Map smoothed angle to the single nearest verified pose frame
            let best = frames[0];
            let bestDist = angleDistance(smoothedAngleRef.current, best.angleRad);
            for (let i = 1; i < frames.length; i++) {
              const d = angleDistance(smoothedAngleRef.current, frames[i].angleRad);
              if (d < bestDist) {
                bestDist = d;
                best = frames[i];
              }
            }
            frameToDraw = best.img;
            poseLabel = best.pose;
            fileLabel = best.file;
          }
        }

        if (frameToDraw.src !== lastDrawnSrcRef.current) {
          drawSingleFrame(frameToDraw, poseLabel, fileLabel);
          lastDrawnSrcRef.current = frameToDraw.src;
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [centerReady, cursorRef, prefersReducedMotion]);

  return (
    <div className="w-full max-w-[360px] sm:max-w-[490px] lg:max-w-[520px] xl:max-w-[550px] mx-auto pt-2 sm:pt-3 select-none">
      <div ref={containerRef} className="relative w-full aspect-[16/9]">
        {/* Subtle studio rim glow behind character */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[#FF4D58]/20 blur-3xl"
        />

        <div className="relative w-full h-full character-stage-mask overflow-hidden">
          {!centerReady && (
            <img
              src="/frames/center.webp"
              alt="Harshani K — 3D creative designer portrait"
              className="w-full h-full object-contain object-center"
            />
          )}

          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D portrait of Harshani K that follows your cursor gaze"
            role="img"
            className={`w-full h-full block transition-opacity duration-300 ${
              centerReady ? 'opacity-100' : 'opacity-0 absolute inset-0'
            }`}
          />
        </div>
      </div>

      {/* Subtle studio caption */}
      <div className="pointer-events-none mt-3 flex items-center justify-center gap-2 text-center text-[10px] sm:text-[11px] font-mono-tag uppercase tracking-[0.14em] text-[#FAF7F2]/85">
        <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6DDF7] animate-pulse" />
        <span>
          {prefersReducedMotion
            ? 'Studio Portrait · Harshani K'
            : 'Move cursor to guide gaze · Center for direct eye contact'}
        </span>
      </div>
    </div>
  );
}
