"use client";

import { useEffect, useRef } from "react";

const CELL = 10;
const DRAW_SIZE = 9; // exact interior of a 10px cell with 1px grid lines
const IDLE_INTERVAL_MS = 1000 / 20;
const ACTIVE_INTERVAL_MS = 1000 / 32;

const LIGHT_PALETTE = [
  "#0A0A0A",
  "#4C1D95",
  "#8E4EC6",
  "#B17CE8",
  "#71B22E",
  "#A3E635",
];

const DARK_PALETTE = [
  "#26163A",
  "#6B34A0",
  "#A564E3",
  "#D0A6F9",
  "#83D136",
  "#BEF264",
];

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

export default function PixelWave() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({
    x: -1000,
    y: -1000,
    active: false,
    strength: 0,
    trail: [] as TrailPoint[],
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const darkMql = window.matchMedia("(prefers-color-scheme: dark)");

    let reducedMotion = motionMql.matches;
    let isDark = darkMql.matches;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let originX = 0;
    let originY = 0;
    let waveBandHeight = 560;
    let jitterGrid = new Float32Array(0);
    let colWave1 = new Float32Array(0);
    let colWave2 = new Float32Array(0);
    let buckets: number[][] = Array.from({ length: 6 }, () => []);

    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();

    const syncGeometry = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      // Match the wave band to the actual hero spacer height
      const spacer = container.parentElement?.querySelector("[data-wave-spacer]");
      waveBandHeight = spacer
        ? Math.max(240, Math.round(spacer.getBoundingClientRect().height))
        : width < 768
          ? 320
          : 520;

      // Match body's exact center-anchored 10px grid
      const centerLineX = Math.round(document.documentElement.clientWidth / 2);
      const docX = Math.round(rect.left + window.scrollX);
      const docY = Math.round(rect.top + window.scrollY);

      const phaseX = (((centerLineX - docX) % CELL) + CELL) % CELL;
      const phaseY = (((-docY) % CELL) + CELL) % CELL;

      originX = phaseX - CELL;
      originY = phaseY - CELL;

      const nextCols = Math.ceil((width - originX) / CELL) + 1;
      const nextRows = Math.ceil((height - originY) / CELL) + 1;

      if (nextCols !== cols || nextRows !== rows) {
        cols = nextCols;
        rows = nextRows;

        jitterGrid = new Float32Array(cols * rows);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const n = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
            jitterGrid[r * cols + c] = (n - Math.floor(n) - 0.5) * 0.12;
          }
        }
        colWave1 = new Float32Array(cols);
        colWave2 = new Float32Array(cols);
      }
    };

    const drawFrame = (now: number) => {
      const elapsed = now - startTime;
      const t = reducedMotion ? 2.4 : elapsed * 0.0005;
      const rawIntro = reducedMotion ? 1 : Math.min(1, elapsed / 900);
      const introEase = 1 - Math.pow(1 - rawIntro, 3);
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const invCols = 1 / Math.max(1, cols - 1);
      const invWaveH = 1 / Math.max(1, waveBandHeight);
      const invTotalH = 1 / Math.max(1, height);

      const ptr = pointerRef.current;
      const targetStrength = ptr.active ? 1 : 0;
      ptr.strength += (targetStrength - ptr.strength) * 0.2;
      if (ptr.strength < 0.01 && !ptr.active) ptr.strength = 0;

      for (let i = ptr.trail.length - 1; i >= 0; i--) {
        ptr.trail[i].life -= 0.055;
        if (ptr.trail[i].life <= 0) {
          ptr.trail.splice(i, 1);
        }
      }

      const hasHover = ptr.strength > 0.01 || ptr.trail.length > 0;
      const hoverRadius = 110;
      const hoverRadiusSq = hoverRadius * hoverRadius;
      const trailRadius = 68;
      const trailRadiusSq = trailRadius * trailRadius;

      for (let i = 0; i < 6; i++) buckets[i].length = 0;

      for (let c = 0; c < cols; c++) {
        const nx = c * invCols;
        colWave1[c] =
          Math.sin(nx * 3.8 - t * 1.1) * 0.2 +
          Math.cos(nx * 1.9 + t * 0.65) * 0.12 +
          0.34;
        colWave2[c] =
          Math.sin(nx * 5.2 + t * 0.85 + 1.9) * 0.16 +
          Math.cos((nx - 0.65) * 2.9 - t * 0.5) * 0.15 +
          0.66;
      }

      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        const py = originY + r * CELL + 1;
        const cy = py + 4.5;
        // Wave coordinates stay inside the upper hero band and dissolve naturally into the intro margin
        const waveY = cy * invWaveH;
        const totalY = cy * invTotalH;
        const containerFade = totalY > 0.88 ? ((totalY - 0.88) / 0.11) * 0.5 : 0;
        const waveFade = waveY > 0.92 ? ((waveY - 0.92) / 0.22) * 0.6 : 0;

        const dyPtr = cy - ptr.y;
        const dyPtrSq = dyPtr * dyPtr;
        const rowNearPtr = ptr.strength > 0.01 && dyPtrSq < hoverRadiusSq;
        const rowInWaveBand = waveY < 1.24;

        // Skip rows below the wave when hover isn't near them
        if (!rowInWaveBand && !hasHover) continue;

        for (let c = 0; c < cols; c++) {
          const nx = c * invCols;
          const jitter = jitterGrid[rowOffset + c];

          if (introEase < 1) {
            const threshold = nx * 0.85 + (jitter + 0.06) * 1.4;
            if (threshold > introEase) continue;
          }

          let waveField = 0;
          if (rowInWaveBand) {
            const d1 = Math.abs(waveY - colWave1[c]);
            const d2 = Math.abs(waveY - colWave2[c]) * 1.15;
            const dist = d1 < d2 ? d1 : d2;
            waveField = 0.37 - dist - waveFade + jitter;
          }

          let hoverBoost = 0;
          if (hasHover) {
            const px = originX + c * CELL + 1;
            const cx = px + 4.5;

            if (rowNearPtr) {
              const dx = cx - ptr.x;
              const dSq = dx * dx + dyPtrSq;
              if (dSq < hoverRadiusSq) {
                const falloff = 1 - dSq / hoverRadiusSq;
                hoverBoost = falloff * falloff * 0.15 * ptr.strength;
              }
            }

            for (let k = 0; k < ptr.trail.length; k++) {
              const tp = ptr.trail[k];
              const tdy = cy - tp.y;
              const tdySq = tdy * tdy;
              if (tdySq >= trailRadiusSq) continue;
              const tdx = cx - tp.x;
              const tdSq = tdx * tdx + tdySq;
              if (tdSq < trailRadiusSq) {
                const tf = (1 - tdSq / trailRadiusSq) * tp.life * 0.095;
                if (tf > hoverBoost) hoverBoost = tf;
              }
            }
          }

          // Combine wave + subtle hover spark across the entire expanded zone
          const hoverOnlyField = hoverBoost > 0 ? hoverBoost + jitter * 0.7 - containerFade : 0;
          const field = Math.max(waveField + hoverBoost, hoverOnlyField) - containerFade;

          if (field <= 0.055) continue;

          const v = field + (nx * 0.09 - Math.min(1, waveY) * 0.07) + hoverBoost * 0.25;

          let colorIdx = 0;
          if (v > 0.33) colorIdx = 5;
          else if (v > 0.26) colorIdx = 4;
          else if (v > 0.2) colorIdx = 3;
          else if (v > 0.14) colorIdx = 2;
          else if (v > 0.09) colorIdx = 1;

          buckets[colorIdx].push(originX + c * CELL + 1, py);
        }
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < 6; i++) {
        const coords = buckets[i];
        if (coords.length === 0) continue;
        ctx.fillStyle = palette[i];
        for (let k = 0; k < coords.length; k += 2) {
          ctx.fillRect(coords[k], coords[k + 1], DRAW_SIZE, DRAW_SIZE);
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || reducedMotion) {
        rafId = 0;
        return;
      }
      const ptr = pointerRef.current;
      const inIntro = now - startTime < 950;
      const interval =
        inIntro || ptr.active || ptr.strength > 0.01 || ptr.trail.length > 0
          ? ACTIVE_INTERVAL_MS
          : IDLE_INTERVAL_MS;

      if (now - lastDraw >= interval) {
        lastDraw = now;
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !reducedMotion) {
        lastDraw = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    syncGeometry();
    drawFrame(performance.now());
    startLoop();

    document.fonts?.ready.then(() => {
      syncGeometry();
      drawFrame(performance.now());
    });

    const ro = new ResizeObserver(() => {
      syncGeometry();
      drawFrame(performance.now());
    });
    ro.observe(container);
    if (container.parentElement) {
      ro.observe(container.parentElement);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );
    io.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ptr = pointerRef.current;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        const last = ptr.trail[ptr.trail.length - 1];
        if (!last || (x - last.x) ** 2 + (y - last.y) ** 2 > 484) {
          ptr.trail.push({ x, y, life: 1 });
          if (ptr.trail.length > 5) ptr.trail.shift();
        }
        ptr.x = x;
        ptr.y = y;
        ptr.active = true;
      } else {
        ptr.active = false;
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    const onDarkChange = (e: MediaQueryListEvent) => {
      isDark = e.matches;
      drawFrame(performance.now());
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        drawFrame(performance.now());
      } else {
        startLoop();
      }
    };
    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    const onResize = () => {
      syncGeometry();
      drawFrame(performance.now());
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    darkMql.addEventListener("change", onDarkChange);
    motionMql.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      darkMql.removeEventListener("change", onDarkChange);
      motionMql.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      buckets = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
