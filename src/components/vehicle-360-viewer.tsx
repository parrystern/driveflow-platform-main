import { useEffect, useRef, useState } from "react";
import { RotateCw, Move } from "lucide-react";

const FRAMES = 36;

/**
 * Interactive 360° viewer. Drag horizontally (or use the slider) to spin.
 * Since we only have a single hero image per vehicle, frames are simulated
 * with a 3D rotation + lighting sweep so customers can still feel the
 * interactivity of a real spin rig. Drop in real frame URLs via `frames`
 * prop when a photographer captures a turntable session.
 */
export function Vehicle360Viewer({
  image,
  alt,
  frames,
}: {
  image: string;
  alt: string;
  frames?: string[];
}) {
  const [frame, setFrame] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hint, setHint] = useState(true);
  const startX = useRef(0);
  const startFrame = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const total = frames?.length ?? FRAMES;
  const angle = (frame / total) * 360;

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    setHint(false);
    startX.current = e.clientX;
    startFrame.current = frame;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !containerRef.current) return;
    const w = containerRef.current.clientWidth;
    const dx = e.clientX - startX.current;
    const delta = Math.round((dx / w) * total);
    const next = ((startFrame.current + delta) % total + total) % total;
    setFrame(next);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    setDragging(false);
    try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch {}
  };

  // Simulated spin: rotate the car horizontally + slight perspective + lighting
  // sweep so each "frame" feels distinct even from a single source image.
  const tilt = Math.sin((angle * Math.PI) / 180) * 12; // -12° .. 12°
  const flip = angle > 90 && angle < 270 ? -1 : 1; // mirror back half
  const lightX = 50 + Math.cos((angle * Math.PI) / 180) * 35; // %
  const useRealFrames = frames && frames.length > 0;
  const currentSrc = useRealFrames ? frames![frame] : image;

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none touch-none overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-muted to-background shadow-elegant"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{ cursor: dragging ? "grabbing" : "grab" }}
    >
      {/* Stage / floor reflection */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 60% 18% at ${lightX}% 88%, hsl(var(--brand-red) / 0.18), transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-10 bottom-6 h-3 rounded-[50%] bg-black/40 blur-md"
      />

      {/* Car image (rotated to simulate turntable when no real frames) */}
      <img
        src={currentSrc}
        alt={alt}
        draggable={false}
        className="absolute inset-0 m-auto h-full w-full object-cover transition-transform duration-75 ease-out"
        style={
          useRealFrames
            ? undefined
            : {
                transform: `perspective(1200px) rotateY(${tilt}deg) scaleX(${flip})`,
                filter: `brightness(${0.92 + Math.cos((angle * Math.PI) / 180) * 0.08})`,
              }
        }
      />

      {/* Light sweep */}
      {!useRealFrames && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-overlay"
          style={{
            background: `linear-gradient(${angle}deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)`,
          }}
        />
      )}

      {/* Top-left badge */}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur">
        <RotateCw className="h-3.5 w-3.5 text-brand-red" /> 360° View
      </div>

      {/* Frame counter */}
      <div className="absolute right-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-mono backdrop-blur">
        {String(frame + 1).padStart(2, "0")} / {total}
      </div>

      {/* Drag hint */}
      {hint && !dragging && (
        <div className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center">
          <div className="flex animate-pulse items-center gap-2 rounded-full bg-foreground/85 px-4 py-2 text-xs font-semibold text-background">
            <Move className="h-3.5 w-3.5" /> Drag to rotate
          </div>
        </div>
      )}

      {/* Slider */}
      <div className="absolute inset-x-4 bottom-3 flex items-center gap-3 rounded-full bg-background/85 px-4 py-2 backdrop-blur">
        <RotateCw className="h-4 w-4 text-brand-red" />
        <input
          type="range"
          min={0}
          max={total - 1}
          value={frame}
          onChange={(e) => setFrame(Number(e.target.value))}
          className="h-1 w-full cursor-pointer accent-[hsl(var(--brand-red))]"
          aria-label="Rotate vehicle"
        />
        <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
          {Math.round(angle)}°
        </span>
      </div>
    </div>
  );
}