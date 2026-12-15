"use client";

import { useEffect, useRef } from "react";
import { drawSurf } from "./surf-drawing";
import { useWavesPaused } from "./WaveControl";

export function SurfScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useWavesPaused();
  const position = useRef(0);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, phase = position.current, start: number | null = null, visible = false;
    const draw = () => drawSurf(context, element.clientWidth, element.clientHeight, reduced.matches ? 0 : phase);
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(element.clientWidth * ratio);
      element.height = Math.round(element.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const animate = (time: number) => {
      start ??= time - phase * 4400;
      phase = ((time - start) % 4400) / 4400;
      draw();
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0; start = null;
      if (visible && !document.hidden && !reduced.matches && !paused) frame = requestAnimationFrame(animate);
      draw();
    };
    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    size.observe(element); visibility.observe(element); resize();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      position.current = phase;
      cancelAnimationFrame(frame); size.disconnect(); visibility.disconnect();
      reduced.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);
  return <div className="surf-scene"><canvas ref={canvas} role="img" aria-label="An illustrated chicken surfer riding a turquoise wave at sunset">An illustrated chicken surfer riding a turquoise wave at sunset.</canvas></div>;
}
