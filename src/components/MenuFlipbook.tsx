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
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lockRef = useRef(false);

  useEffect(() => {
    if (open) {
      setIndex(0);
      setClosing(false);
      setMounted(true);
      // small delay so opening transition runs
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
    if (closing) return;
    // Rapid reverse flips back to cover before close
    if (index === 0) {
      onClose();
      return;
    }
    setClosing(true);
    let i = index;
    const step = () => {
      if (i <= 0) {
        setClosing(false);
        onClose();
        return;
      }
      setFlipping("prev");
      window.setTimeout(() => {
        i -= 1;
        setIndex(i);
        setFlipping(null);
        window.setTimeout(step, 30);
      }, 260);
    };
    step();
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
  }, [open, index, flipping, closing]);

  if (!open) return null;

  const current = pages[index];
  const nextPage = pages[index + 1] ?? pages[index];
  const prevPage = pages[index - 1] ?? pages[index];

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
      {/* wood plank streaks overlay */}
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

      {index > 0 && !closing && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous page"
          className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < pages.length - 1 && !closing && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next page"
          className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      {/* Booklet stage */}
      <div
        className="relative select-none"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: "2800px",
          width: "min(90vw, 1000px)",
          height: "min(70vh, 680px)",
          transform: mounted ? "scale(1) rotateX(0deg)" : "scale(0.92) rotateX(8deg)",
          opacity: mounted ? 1 : 0,
          transition: "transform 500ms cubic-bezier(.2,.8,.2,1), opacity 400ms ease",
        }}
      >
        {/* Soft ground shadow under booklet */}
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

        {/* Booklet body */}
        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Current page (base) */}
          <PageFace src={current} alt={`${alt} ${index + 1}`} />

          {/* Center spine shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[5]"
            style={{
              width: "60px",
              background:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          {/* Flip overlay: right page turning left (next) */}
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
              {/* Front of flipping page = right half of current */}
              <HalfFace src={current} side="right" alt="" />
              {/* Back of flipping page = left half of next */}
              <HalfFace
                src={nextPage}
                side="left"
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
              />
              {/* Moving shadow over the flipping page */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.35), rgba(0,0,0,0) 60%)",
                  animation: `flipShadeNext ${FLIP_MS}ms ease-in-out forwards`,
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          )}

          {/* Flip overlay: left page turning right (prev) */}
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
              <HalfFace src={current} side="left" alt="" />
              <HalfFace
                src={prevPage}
                side="right"
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "rotateY(-180deg)",
                  backfaceVisibility: "hidden",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.35), rgba(0,0,0,0) 60%)",
                  animation: `flipShadePrev ${FLIP_MS}ms ease-in-out forwards`,
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          )}

          {/* Click zones for page turning */}
          <button
            type="button"
            aria-label="Previous page"
            onClick={prev}
            className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize bg-transparent"
            style={{ zIndex: 4 }}
          />
          <button
            type="button"
            aria-label="Next page"
            onClick={next}
            className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize bg-transparent"
            style={{ zIndex: 4 }}
          />
        </div>

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes bookFlipNext {
          0%   { transform: rotateY(0deg);    box-shadow: 0 0 0 rgba(0,0,0,0); }
          50%  { transform: rotateY(-95deg);  box-shadow: -30px 20px 40px rgba(0,0,0,0.45); }
          100% { transform: rotateY(-180deg); box-shadow: 0 0 0 rgba(0,0,0,0); }
        }
        @keyframes bookFlipPrev {
          0%   { transform: rotateY(0deg);    box-shadow: 0 0 0 rgba(0,0,0,0); }
          50%  { transform: rotateY(95deg);   box-shadow: 30px 20px 40px rgba(0,0,0,0.45); }
          100% { transform: rotateY(180deg);  box-shadow: 0 0 0 rgba(0,0,0,0); }
        }
        @keyframes flipShadeNext {
          0%   { opacity: 0; }
          40%  { opacity: 0.9; }
          100% { opacity: 0; }
        }
        @keyframes flipShadePrev {
          0%   { opacity: 0; }
          40%  { opacity: 0.9; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function PageFace({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className="absolute inset-0 h-full w-full rounded-sm object-contain"
      style={{
        boxShadow:
          "0 20px 50px rgba(0,0,0,0.55), 0 6px 16px rgba(0,0,0,0.35)",
        background: "#fff",
      }}
    />
  );
}

function HalfFace({
  src,
  side,
  alt,
  style,
}: {
  src: string;
  side: "left" | "right";
  alt: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="overflow-hidden bg-white"
      style={{
        position: "absolute",
        inset: 0,
        backfaceVisibility: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="block h-full"
        style={{
          width: "200%",
          objectFit: "contain",
          transform: side === "left" ? "translateX(0)" : "translateX(-50%)",
        }}
      />
    </div>
  );
}
