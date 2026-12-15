"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { createGarden } from "./garden-scene";

export function NeuralGarden() {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createGarden> | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  const hoverOffset = (clientX: number, clientY: number): [number, number] | null => {
    if (!container.current) return null;
    const box = container.current.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight || !box.width || !box.height) return null;
    const x = (clientX - box.left - box.width / 2) / Math.max(window.innerWidth * .38, box.width / 2);
    const y = (clientY - box.top - box.height / 2) / Math.max(window.innerHeight * .4, box.height / 2);
    return [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))];
  };
  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (event: PointerEvent) => {
      if (reduced.matches || drag.current || event.pointerType === "touch") return;
      const offset = hoverOffset(event.clientX, event.clientY);
      if (offset) scene.current?.hover(offset[0], offset[1]);
    };
    const reset = () => scene.current?.hover(0, 0);
    import("./garden-scene").then(({ createGarden }) => {
      if (cancelled || !container.current) return;
      scene.current = createGarden(container.current); setReady(true);
    }).catch(() => { if (!cancelled) setReady(false); });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    reduced.addEventListener("change", reset);
    return () => { cancelled = true; scene.current?.dispose(); scene.current = null; window.removeEventListener("pointermove", move); window.removeEventListener("blur", reset); reduced.removeEventListener("change", reset); };
  }, []);
  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    if (event.pointerType !== "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const offset = hoverOffset(event.clientX, event.clientY);
      if (offset) scene.current?.syncHover(offset[0], offset[1]);
    }
  };
  return <div className="garden" role="group" aria-label="Interactive neural garden" aria-describedby="garden-help" tabIndex={ready ? 0 : -1}
    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
    onKeyDown={event => {
      const direction: Record<string, [number, number]> = { ArrowLeft: [-.18, 0], ArrowRight: [.18, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] };
      if (direction[event.key]) { event.preventDefault(); scene.current?.turn(...direction[event.key]); }
      if (event.key === "Home") { event.preventDefault(); scene.current?.reset(); }
    }}
    onPointerDown={event => { if (!ready) return; drag.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
    onPointerMove={event => { if (!drag.current) return; scene.current?.turn((event.clientX - drag.current.x) * .008, (event.clientY - drag.current.y) * .003); drag.current = { x: event.clientX, y: event.clientY }; }}
    onPointerUp={endDrag} onPointerCancel={endDrag}>
    <div className="garden-canvas" ref={container} />
    {!ready && <svg className="garden-fallback" viewBox="0 0 500 300" role="img" aria-label="A plant formed from connected ideas"><path d="M250 250V125M250 196L171 140M250 170L329 105M250 140L215 80M250 125L273 52" fill="none" stroke="#f4e3bc" strokeWidth="7" strokeLinecap="round" />{[[171, 140], [329, 105], [215, 80], [273, 52]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="30" ry="17" fill={i % 2 ? "#ef927e" : "#6f8c83"} />)}<ellipse cx="250" cy="257" rx="100" ry="18" fill="#f4e3bc" /></svg>}
    <span id="garden-help" className="sr-only">Drag to rotate, or use the arrow keys. Press Home to reset.</span>
  </div>;
}
