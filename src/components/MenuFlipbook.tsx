import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  pages: string[];
  open: boolean;
  onClose: () => void;
  alt?: string;
};

const FLIP_MS = 650;

export function MenuFlipbook({ pages, open, onClose, alt = "Menu page" }: Props) {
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
    window.setTimeout(() => onClose(), 280);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, flipping]);

  if (!open) return null;

  const current = pages[index];
  const nextPage = pages[Math.min(index + 1, pages.length - 1)];
  const prevPage = pages[Math.max(index - 1, 0)];

  // What base layer shows on each half while flipping.
  // - "next" flip: left stays current; right reveals next.
  // - "prev" flip: right stays current; left reveals prev.
  const leftBaseSrc = flipping === "prev" ? prevPage : current;
  const rightBaseSrc = flipping === "next" ? nextPage : current;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Menu viewer"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(40,20,8,0.55) 0%, rgba(0,0,0,0.85) 80%), url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 0.35  0 0 0 0 0.20  0 0 0 0 0.08  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' fill='%235a3216'/><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        backgroundSize: "cover, 600px 600px",
      }}
      onClick={handleClose}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 180px, rgba(0,0,0,0.22) 182px)",
        }}
      />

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

      {/* Preload neighbors to avoid flash */}
      <div className="hidden">
        {pages.map((p) => <img key={p} src={p} alt="" />)}
      </div>

      <div
        className="relative select-none"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: "2800px",
          width: "min(90vw, 1000px)",
          height: "min(70vh, 680px)",
          transform: mounted ? "scale(1)" : "scale(0.94)",
          opacity: mounted ? 1 : 0,
          transition: "transform 320ms cubic-bezier(.2,.8,.2,1), opacity 280ms ease",
        }}
      >
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            bottom: "-32px",
            width: "82%",
            height: "40px",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(6px)",
          }}
        />

        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Base: two halves (so revealed page sits beneath flipping page) */}
          <Half src={leftBaseSrc} side="left" className="absolute inset-y-0 left-0 w-1/2" />
          <Half src={rightBaseSrc} side="right" className="absolute inset-y-0 right-0 w-1/2" />

          {/* Spine shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[5]"
            style={{
              width: "60px",
              background:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.32) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          {/* Next flip: right half rotates to left */}
          {flipping === "next" && (
            <div
              className="absolute inset-y-0 right-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "left center",
                animation: `bookFlipNext ${FLIP_MS}ms cubic-bezier(.45,.05,.25,1) forwards`,
                zIndex: 10,
              }}
            >
              <Half src={current} side="right" className="absolute inset-0" backface />
              <Half
                src={nextPage}
                side="left"
                className="absolute inset-0"
                backface
                style={{ transform: "rotateY(180deg)" }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.4), rgba(0,0,0,0) 65%)",
                  animation: `flipShade ${FLIP_MS}ms ease-in-out forwards`,
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          )}

          {/* Prev flip: left half rotates to right */}
          {flipping === "prev" && (
            <div
              className="absolute inset-y-0 left-0"
              style={{
                width: "50%",
                transformStyle: "preserve-3d",
                transformOrigin: "right center",
                animation: `bookFlipPrev ${FLIP_MS}ms cubic-bezier(.45,.05,.25,1) forwards`,
                zIndex: 10,
              }}
            >
              <Half src={current} side="left" className="absolute inset-0" backface />
              <Half
                src={prevPage}
                side="right"
                className="absolute inset-0"
                backface
                style={{ transform: "rotateY(-180deg)" }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.4), rgba(0,0,0,0) 65%)",
                  animation: `flipShade ${FLIP_MS}ms ease-in-out forwards`,
                  mixBlendMode: "multiply",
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

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes bookFlipNext {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes bookFlipPrev {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes flipShade {
          0%   { opacity: 0; }
          45%  { opacity: 0.85; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function Half({
  src,
  side,
  className,
  style,
  backface,
}: {
  src: string;
  side: "left" | "right";
  className?: string;
  style?: React.CSSProperties;
  backface?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden bg-white ${className ?? ""}`}
      style={{
        boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
        backfaceVisibility: backface ? "hidden" : undefined,
        ...style,
      }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="block h-full select-none"
        style={{
          width: "200%",
          objectFit: "cover",
          transform: side === "left" ? "translateX(0)" : "translateX(-50%)",
        }}
      />
    </div>
  );
}
