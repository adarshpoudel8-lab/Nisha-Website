import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  pages: string[];
  open: boolean;
  onClose: () => void;
  alt?: string;
};

export function MenuFlipbook({ pages, open, onClose, alt = "Menu page" }: Props) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, flipping]);

  if (!open) return null;

  const next = () => {
    if (flipping || index >= pages.length - 1) return;
    setFlipping("next");
    window.setTimeout(() => {
      setIndex((i) => i + 1);
      setFlipping(null);
    }, 650);
  };

  const prev = () => {
    if (flipping || index <= 0) return;
    setFlipping("prev");
    window.setTimeout(() => {
      setIndex((i) => i - 1);
      setFlipping(null);
    }, 650);
  };

  const current = pages[index];
  const nextPage = pages[index + 1];
  const prevPage = pages[index - 1];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Menu viewer"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
      >
        <X className="h-5 w-5" />
      </button>

      {index > 0 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous page"
          className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:left-8"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < pages.length - 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next page"
          className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:right-8"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div
        className="relative cursor-pointer select-none"
        style={{
          perspective: "2400px",
          width: "min(85vw, 880px)",
          height: "min(60vh, 587px)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        title="Click to turn page"
      >
        {/* Base (current) page */}
        <img
          src={current}
          alt={`${alt} ${index + 1}`}
          className="absolute inset-0 h-full w-full rounded-md object-contain shadow-2xl pointer-events-none"
          draggable={false}
        />

        {/* Flip overlay */}
        {flipping === "next" && nextPage && (
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              animation: "menuFlipNext 650ms ease-in-out forwards",
            }}
          >
            <img
              src={current}
              alt=""
              className="absolute inset-0 h-full w-full rounded-md object-contain shadow-2xl"
              style={{ backfaceVisibility: "hidden" }}
              draggable={false}
            />
            <img
              src={nextPage}
              alt=""
              className="absolute inset-0 h-full w-full rounded-md object-contain shadow-2xl"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              draggable={false}
            />
          </div>
        )}

        {flipping === "prev" && prevPage && (
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              animation: "menuFlipPrev 650ms ease-in-out forwards",
            }}
          >
            <img
              src={prevPage}
              alt=""
              className="absolute inset-0 h-full w-full rounded-md object-contain shadow-2xl"
              style={{ backfaceVisibility: "hidden" }}
              draggable={false}
            />
            <img
              src={current}
              alt=""
              className="absolute inset-0 h-full w-full rounded-md object-contain shadow-2xl"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              draggable={false}
            />
          </div>
        )}

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes menuFlipNext {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(-180deg); }
        }
        @keyframes menuFlipPrev {
          from { transform: rotateY(-180deg); }
          to { transform: rotateY(0deg); }
        }
      `}</style>
    </div>
  );
}
