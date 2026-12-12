"use client";

import { useEffect, useRef, useState } from "react";
import { sampleSurface, shapes, type Shape } from "@/lib/point-field";
import { Icon } from "@/components/icons";

const symbols = {
  Terrain: <path d="m2 18 6-11 4 7 4-10 6 14H2Z" />,
  Wave: <path d="M1 12c5 0 5-12 10 0s6 0 12 0" />,
  Torus: <><ellipse cx="12" cy="12" rx="10" ry="6" transform="rotate(-36 12 12)" /><ellipse cx="12" cy="12" rx="5" ry="2" transform="rotate(-36 12 12)" /></>,
};

export function PointField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const tilt = useRef(0);
  const [shape, setShape] = useState<Shape>("Terrain");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    let frame = 0;
    let last = 0;
    let visible = false;
    let target = 0;

    // Composite the dots in one reusable frame. Thousands of canvas-to-canvas
    // copies per frame can keep WebKit from processing taps promptly.
    let frameBuffer: ImageData;

    const draw = () => {
      if (!frameBuffer) return;
      const { width, height, data } = frameBuffer;
      data.fill(0);
      sampleSurface(shape, clock.current, tilt.current, (x, y, radius, intensity) => {
        if (intensity < 0.02) return;
        const r = radius * width / 885;
        const cx = x * width - 0.5;
        const cy = y * height - 0.5;
        const edge = r + 0.5;
        const right = Math.min(width - 1, cx + edge);
        const bottom = Math.min(height - 1, cy + edge);
        const left = Math.max(0, Math.ceil(cx - edge));
        for (let py = Math.max(0, Math.ceil(cy - edge)); py <= bottom; py++) {
          const dy = py - cy;
          for (let px = left; px <= right; px++) {
            const dx = px - cx;
            const coverage = edge - Math.sqrt(dx * dx + dy * dy);
            if (coverage <= 0) continue;
            const i = (py * width + px) * 4;
            data[i] = 20;
            data[i + 1] = 79;
            data[i + 2] = 255;
            data[i + 3] += (255 - data[i + 3]) * intensity * Math.min(1, coverage);
          }
        }
      });
      ctx.putImageData(frameBuffer, 0, 0);
    };

    const tick = (now: number) => {
      if (now - last >= 1000 / 24 && !document.querySelector('[aria-modal="true"]')) {
        clock.current += Math.min(now - last, 64) * 0.00042;
        tilt.current += (target - tilt.current) * 0.1;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(() => {
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      const scale = Math.min(2, window.devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      frameBuffer = ctx.createImageData(canvas.width, canvas.height);
      draw();
      canvas.style.backgroundImage = "none";
    });
    const onMove = (event: PointerEvent) => {
      target = (event.offsetX / canvas.clientWidth - 0.5) * 0.36;
    };
    const onLeave = () => { target = 0; };
    resize.observe(canvas);
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [shape, playing]);

  return (
    <div className="point-field">
      <canvas
        ref={canvasRef}
        aria-hidden
        className="relative block h-full"
        style={{ background: "url(/images/terrain.png) center / 100% 100% no-repeat" }}
      />
      <div className="field-controls" role="group" aria-label="Point cloud">
        {shapes.map((name) => (
          <button key={name} type="button" aria-label={name} title={name} aria-pressed={shape === name} onClick={() => setShape(name)}>
            <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {symbols[name]}
            </svg>
          </button>
        ))}
        <span aria-hidden className="mx-1 h-4 w-px bg-slate-300" />
        <button type="button" aria-label={playing ? "Pause animation" : "Play animation"} title={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
          <Icon name={playing ? "pause" : "play"} size={16} />
        </button>
      </div>
    </div>
  );
}
