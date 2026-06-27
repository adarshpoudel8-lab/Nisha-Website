import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { AlbumSpread } from "@/lib/aristaAlbumSpreads";

type Props = {
  spreads: AlbumSpread[];
  open: boolean;
  onClose: () => void;
};

const FLIP_MS = 750;
const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";

/**
 * Half = one page (left or right) sliced from a spread image.
 * Each spread image is treated as 200% wide; we shift the background to
 * show only the requested half.
 */
function Half({
  src,
  side,
  hideIfCoverLeft,
  className,
  style,
}: {
  src: string | null;
  side: "left" | "right";
  hideIfCoverLeft?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const empty = !src || hideIfCoverLeft;
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#f3ede1] ${className ?? ""}`}
      style={style}
    >
      {!empty && (
        <img
          src={src!}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-y-0 h-full max-w-none select-none"
          style={{
            width: "200%",
            objectFit: "contain",
            objectPosition: "center center",
            left: side === "left" ? 0 : "-100%",
          }}
        />
      )}
    </div>
  );
}


export function PhotoAlbumFlipbook({ spreads, open, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);
  const [mounted, setMounted] = useState(false);
  const lockRef = useRef(false);

  useEffect(() => {
    if (open) {
      setIndex(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    } else {
      setMounted(false);
    }
  }, [open]);

  // Preload all spreads
  useEffect(() => {
    if (!open) return;
    spreads.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, [open, spreads]);

  const next = () => {
    if (lockRef.current || index >= spreads.length - 1) return;
    lockRef.current = true;
    setFlipping("next");
    window.setTimeout(() => {
      setIndex((i) => i + 1);
      setFlipping(null);
      lockRef.current = false;
    }, FLIP_MS);
  };
  const prev = () => {
    if (lockRef.current || index <= 0) return;
    lockRef.current = true;
    setFlipping("prev");
    window.setTimeout(() => {
      setIndex((i) => i - 1);
      setFlipping(null);
      lockRef.current = false;
    }, FLIP_MS);
  };

  const handleClose = () => {
    setMounted(false);
    window.setTimeout(() => onClose(), 260);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, flipping]);

  if (!open || spreads.length === 0) return null;

  const current = spreads[index];
  const nextSpread = spreads[Math.min(index + 1, spreads.length - 1)];
  const prevSpread = spreads[Math.max(index - 1, 0)];

  // Base layers visible beneath the flipping page
  const baseLeftSrc = flipping === "prev" ? prevSpread.src : current.src;
  const baseLeftHideCover = flipping === "prev" ? !!prevSpread.coverOnly : !!current.coverOnly;
  const baseRightSrc = flipping === "next" ? nextSpread.src : current.src;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Photo album"
      onClick={handleClose}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(20,16,12,0.85) 0%, rgba(0,0,0,0.95) 80%)",
      }}
    >
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); handleClose(); }}
        aria-label="Close album"
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
      >
        <X className="h-5 w-5" />
      </button>

      {index > 0 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous"
          className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < spreads.length - 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next"
          className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div
        className="relative"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: "1500px",
          width: "min(86vw, 920px)",
          aspectRatio: "2 / 1",
          maxHeight: "72vh",
          transform: mounted ? "scale(1)" : "scale(0.94)",
          opacity: mounted ? 1 : 0,
          transition: "transform 320ms cubic-bezier(.2,.8,.2,1), opacity 260ms ease",
          willChange: "transform, opacity",
        }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {/* Base halves */}
          <Half
            src={baseLeftSrc}
            side="left"
            hideIfCoverLeft={baseLeftHideCover}
            className="absolute inset-y-0 left-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.55)" }}
          />
          <Half
            src={baseRightSrc}
            side="right"
            className="absolute inset-y-0 right-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.55)" }}
          />

          {/* Permanent spine crease shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[5]"
            style={{
              width: "44px",
              background:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.28) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          {/* Flipping page: NEXT — right half rotates around the spine */}
          {flipping === "next" && (
            <div
              className="absolute inset-y-0 right-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "left center",
                animation: `albumFlipNext ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10,
                willChange: "transform",
                backfaceVisibility: "visible",
              }}
            >
              {/* Front: current right page */}
              <Half
                src={current.src}
                side="right"
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.5px)",
                }}
              />
              {/* Front-side shading (only visible while front is showing) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.6px)",
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)",
                  animation: `albumShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
              {/* Back: next spread's left page */}
              <Half
                src={nextSpread.src}
                side="left"
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(0.5px)",
                }}
              />
              {/* Back-side shading */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(0.6px)",
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)",
                  animation: `albumShadeBack ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
            </div>
          )}

          {/* Flipping page: PREV — left half rotates back */}
          {flipping === "prev" && (
            <div
              className="absolute inset-y-0 left-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "right center",
                animation: `albumFlipPrev ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10,
                willChange: "transform",
                backfaceVisibility: "visible",
              }}
            >
              <Half
                src={current.src}
                side="left"
                hideIfCoverLeft={!!current.coverOnly}
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.5px)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.6px)",
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)",
                  animation: `albumShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
              <Half
                src={prevSpread.src}
                side="right"
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(-180deg) translateZ(0.5px)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(-180deg) translateZ(0.6px)",
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)",
                  animation: `albumShadeBack ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
            </div>
          )}

          {/* Click zones */}
          <button
            type="button"
            aria-label="Previous page"
            onClick={prev}
            disabled={index === 0}
            className="absolute inset-y-0 left-0 w-1/2 bg-transparent disabled:cursor-default"
            style={{ zIndex: 4, cursor: index === 0 ? "default" : "w-resize" }}
          />
          <button
            type="button"
            aria-label="Next page"
            onClick={next}
            disabled={index === spreads.length - 1}
            className="absolute inset-y-0 right-0 w-1/2 bg-transparent disabled:cursor-default"
            style={{ zIndex: 4, cursor: index === spreads.length - 1 ? "default" : "e-resize" }}
          />
        </div>

        <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {spreads.length}
        </div>
      </div>

      <style>{`
        @keyframes albumFlipNext {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes albumFlipPrev {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes albumShadeFront {
          0%   { opacity: 0; }
          45%  { opacity: 0.85; }
          50%  { opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes albumShadeBack {
          0%, 50% { opacity: 0; }
          75%     { opacity: 0.65; }
          100%    { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
