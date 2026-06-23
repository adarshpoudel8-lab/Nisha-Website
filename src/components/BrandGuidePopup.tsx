import { useEffect, useState } from "react";
import { X } from "lucide-react";

type Props = {
  pages: string[];
  open: boolean;
  onClose: () => void;
  alt?: string;
  staticPage?: string;
  staticAlt?: string;
};

export function BrandGuidePopup({
  pages,
  open,
  onClose,
  alt = "Brand guide",
  staticPage,
  staticAlt = "Static panel",
}: Props) {
  const [slide, setSlide] = useState(0);
  const total = pages.length;

  useEffect(() => {
    if (open) setSlide(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setSlide((s) => (s + 1) % total);
      if (e.key === "ArrowLeft") setSlide((s) => (s - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, total, onClose]);

  if (!open) return null;

  const current = pages[slide];
  const hasStaticPanel = Boolean(staticPage);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Brand guide viewer"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close brand guide"
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative w-full max-w-[1280px] rounded-[28px] md:rounded-[40px] px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8"
        style={{ backgroundColor: "#1a1a1a" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={hasStaticPanel ? "grid gap-4 md:grid-cols-2 md:items-stretch" : "block"}
        >
          {hasStaticPanel ? (
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl aspect-square md:aspect-auto">
              <img
                src={current}
                alt={`${alt} ${slide + 1}`}
                className="absolute inset-0 block h-full w-full rounded-2xl object-cover md:rounded-3xl transition-opacity duration-300 ease-out"
                draggable={false}
              />
            </div>
          ) : null}

          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl aspect-square md:aspect-auto">
            {hasStaticPanel ? (
              <img
                src={staticPage}
                alt={staticAlt}
                className="absolute inset-0 block h-full w-full rounded-2xl object-cover md:rounded-3xl"
                draggable={false}
              />
            ) : (
              <img
                src={current}
                alt={`${alt} ${slide + 1}`}
                className="block w-full h-auto rounded-2xl md:rounded-3xl transition-opacity duration-300 ease-out"
                draggable={false}
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSlide((s) => (s - 1 + total) % total);
          }}
          aria-label="Previous brand guide slide"
          className="absolute left-3 sm:left-5 md:left-8 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white text-base backdrop-blur transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSlide((s) => (s + 1) % total);
          }}
          aria-label="Next brand guide slide"
          className="absolute right-3 sm:right-5 md:right-8 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white text-base backdrop-blur transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs sm:text-sm text-white/80 backdrop-blur">
          {slide + 1} / {total}
        </div>
      </div>
    </div>
  );
}
