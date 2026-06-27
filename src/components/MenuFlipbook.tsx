import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  open: boolean;
  onClose: () => void;
  alt?: string;
};

const FLIP_MS = 750;
const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";

type Side = "left" | "right";

/**
 * Renders one half (left or right page) for a given MenuPage.
 * - spread: the image is treated as 200% wide and shifted to show the requested half.
 * - single: the image fills the half on the side it belongs to; the other side is empty.
 *   First single = cover → shows on RIGHT. Last single = back → shows on LEFT.
 */
function Half({
  page,
  side,
  position,
  className,
  style,
}: {
  page: MenuPage | null;
  side: Side;
  /** Is this the first page (cover) or last page (back)? Used for singles. */
  position: "cover" | "back" | "middle";
  className?: string;
  style?: React.CSSProperties;
}) {
  if (!page) {
    return <div className={`relative h-full w-full bg-[#1a1208] ${className ?? ""}`} style={style} />;
  }

  if (page.kind === "spread") {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#1a1208] ${className ?? ""}`} style={style}>
        <img
          src={page.src}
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
      </div>
    );
  }

  // single — only render on the matching side
  const shouldShow =
    (position === "cover" && side === "right") ||
    (position === "back" && side === "left");

  if (!shouldShow) {
    return <div className={`relative h-full w-full bg-[#1a1208] ${className ?? ""}`} style={style} />;
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#1a1208] ${className ?? ""}`} style={style}>
      <img
        src={page.src}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
        style={{ objectFit: "contain" }}
      />
    </div>
  );
}

function positionOf(pages: MenuPage[], idx: number): "cover" | "back" | "middle" {
  if (idx === 0) return "cover";
  if (idx === pages.length - 1) return "back";
  return "middle";
}

export function MenuFlipbook({ pages, open, onClose }: Props) {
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

  useEffect(() => {
    if (!open) return;
    pages.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, [open, pages]);

  const next = () => {
    if (lockRef.current || index >= pages.length - 1) return;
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

  if (!open || pages.length === 0) return null;

  const current = pages[index];
  const nextPage = pages[Math.min(index + 1, pages.length - 1)];
  const prevPage = pages[Math.max(index - 1, 0)];
  const curPos = positionOf(pages, index);
  const nextPos = positionOf(pages, Math.min(index + 1, pages.length - 1));
  const prevPos = positionOf(pages, Math.max(index - 1, 0));

  const baseLeft = flipping === "prev" ? prevPage : current;
  const baseLeftPos = flipping === "prev" ? prevPos : curPos;
  const baseRight = flipping === "next" ? nextPage : current;
  const baseRightPos = flipping === "next" ? nextPos : curPos;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Menu viewer"
      onClick={handleClose}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(40,20,8,0.55) 0%, rgba(0,0,0,0.9) 80%)",
      }}
    >
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); handleClose(); }}
        aria-label="Close menu"
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
      >
        <X className="h-5 w-5" />
      </button>

      {index > 0 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous page"
          className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < pages.length - 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next page"
          className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div
        className="relative"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: "1600px",
          width: "min(92vw, 1100px)",
          aspectRatio: "1.45 / 1",
          maxHeight: "80vh",
          transform: mounted ? "scale(1)" : "scale(0.94)",
          opacity: mounted ? 1 : 0,
          transition: "transform 320ms cubic-bezier(.2,.8,.2,1), opacity 260ms ease",
          willChange: "transform, opacity",
        }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          <Half
            page={baseLeft}
            side="left"
            position={baseLeftPos}
            className="absolute inset-y-0 left-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.55)" }}
          />
          <Half
            page={baseRight}
            side="right"
            position={baseRightPos}
            className="absolute inset-y-0 right-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.55)" }}
          />

          {/* Spine */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[5]"
            style={{
              width: "44px",
              background:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.28) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          {/* Flipping right page → next */}
          {flipping === "next" && (
            <div
              className="absolute inset-y-0 right-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "left center",
                animation: `menuFlipNext ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10,
                willChange: "transform",
                backfaceVisibility: "visible",
              }}
            >
              <Half
                page={current}
                side="right"
                position={curPos}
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
                    "linear-gradient(to right, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)",
                  animation: `menuShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
              <Half
                page={nextPage}
                side="left"
                position={nextPos}
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(0.5px)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(0.6px)",
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)",
                  animation: `menuShadeBack ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
            </div>
          )}

          {/* Flipping left page → prev */}
          {flipping === "prev" && (
            <div
              className="absolute inset-y-0 left-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "right center",
                animation: `menuFlipPrev ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10,
                willChange: "transform",
                backfaceVisibility: "visible",
              }}
            >
              <Half
                page={current}
                side="left"
                position={curPos}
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
                  animation: `menuShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }}
              />
              <Half
                page={prevPage}
                side="right"
                position={prevPos}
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
                  animation: `menuShadeBack ${FLIP_MS}ms ease-in-out forwards`,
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
            disabled={index === pages.length - 1}
            className="absolute inset-y-0 right-0 w-1/2 bg-transparent disabled:cursor-default"
            style={{ zIndex: 4, cursor: index === pages.length - 1 ? "default" : "e-resize" }}
          />
        </div>

        <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes menuFlipNext {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes menuFlipPrev {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes menuShadeFront {
          0%   { opacity: 0; }
          45%  { opacity: 0.85; }
          50%  { opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes menuShadeBack {
          0%, 50% { opacity: 0; }
          75%     { opacity: 0.65; }
          100%    { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
