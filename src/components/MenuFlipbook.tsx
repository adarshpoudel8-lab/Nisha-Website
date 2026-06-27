import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  open: boolean;
  onClose: () => void;
  alt?: string;
};

const FLIP_MS = 650;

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

  if (!open || pages.length === 0) return null;

  const current = pages[index];
  const nextPage = pages[index + 1];
  const prevPage = pages[index - 1];

  // Aspect ratio for the viewer frame: spreads are landscape ~2:1,
  // single pages are portrait. Match the current page so the image fits
  // without cropping or empty bars.
  const isSpread = current.kind === "spread";
  const aspect = isSpread ? "1.45 / 1" : "0.72 / 1";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Menu viewer"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(40,20,8,0.55) 0%, rgba(0,0,0,0.9) 80%)",
      }}
      onClick={handleClose}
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

      {/* Preload */}
      <div className="hidden">
        {pages.map((p) => <img key={p.src} src={p.src} alt="" />)}
      </div>

      <div
        className="relative select-none"
        onClick={(e) => e.stopPropagation()}
        style={{
          perspective: "2800px",
          height: "min(86vh, 820px)",
          aspectRatio: aspect,
          maxWidth: "94vw",
          transform: mounted ? "scale(1)" : "scale(0.94)",
          opacity: mounted ? 1 : 0,
          transition: "transform 320ms cubic-bezier(.2,.8,.2,1), opacity 280ms ease, aspect-ratio 0ms",
        }}
      >
        <img
          src={current.src}
          alt=""
          draggable={false}
          className="block h-full w-full object-contain"
          style={{ filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))" }}
        />

        {flipping === "next" && nextPage && (
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              animation: `bookFlipNext ${FLIP_MS}ms cubic-bezier(.45,.05,.25,1) forwards`,
              willChange: "transform",
            }}
          >
            <img
              src={current.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden", filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))" }}
            />
            <img
              src={nextPage.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))" }}
            />
          </div>
        )}

        {flipping === "prev" && prevPage && (
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              animation: `bookFlipPrev ${FLIP_MS}ms cubic-bezier(.45,.05,.25,1) forwards`,
              willChange: "transform",
            }}
          >
            <img
              src={prevPage.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden", filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))" }}
            />
            <img
              src={current.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))" }}
            />
          </div>
        )}

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes bookFlipNext {
          from { transform: rotateY(0deg); }
          to   { transform: rotateY(-180deg); }
        }
        @keyframes bookFlipPrev {
          from { transform: rotateY(-180deg); }
          to   { transform: rotateY(0deg); }
        }
      `}</style>
    </div>
  );
}
