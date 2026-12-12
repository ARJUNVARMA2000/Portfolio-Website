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

    // Reuse a soft-edged dot instead of rasterizing thousands of paths per frame.
    const dot = document.createElement("canvas");
    dot.width = dot.height = 16;
    const brush = dot.getContext("2d")!;
    brush.fillStyle = "#144fff";
    brush.arc(8, 8, 8, 0, Math.PI * 2);
    brush.fill();

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      sampleSurface(shape, clock.current, tilt.current, (x, y, radius, intensity) => {
        if (intensity < 0.02) return;
        const r = radius * width / 885;
        ctx.globalAlpha = intensity;
        ctx.drawImage(dot, x * width - r, y * height - r, r * 2, r * 2);
      });
    };

    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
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
      const scale = Math.min(2, window.devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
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
