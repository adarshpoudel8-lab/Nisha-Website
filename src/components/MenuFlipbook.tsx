import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  open: boolean;
  onClose: () => void;
  alt?: string;
};

const SLIDE_MS = 520;

export function MenuFlipbook({ pages, open, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState<"next" | "prev" | null>(null);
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
    setSliding("next");
    window.setTimeout(() => {
      setIndex((i) => i + 1);
      setSliding(null);
      lockRef.current = false;
    }, SLIDE_MS);
  };

  const prev = () => {
    if (lockRef.current || index <= 0) return;
    lockRef.current = true;
    setSliding("prev");
    window.setTimeout(() => {
      setIndex((i) => i - 1);
      setSliding(null);
      lockRef.current = false;
    }, SLIDE_MS);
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
  }, [open, index, sliding]);

  if (!open || pages.length === 0) return null;

  const current = pages[index];
  const nextPage = pages[index + 1];
  const prevPage = pages[index - 1];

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
        className="relative select-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          height: "min(86vh, 820px)",
          aspectRatio: aspect,
          maxWidth: "94vw",
          transform: mounted ? "scale(1)" : "scale(0.94)",
          opacity: mounted ? 1 : 0,
          transition: "transform 320ms cubic-bezier(.2,.8,.2,1), opacity 280ms ease",
          filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.5))",
        }}
      >
        {/* Current page sliding out */}
        <img
          src={current.src}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
          style={{
            animation: sliding
              ? `menuSlide${sliding === "next" ? "OutLeft" : "OutRight"} ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`
              : undefined,
            willChange: "transform",
          }}
        />

        {/* Incoming page sliding in */}
        {sliding === "next" && nextPage && (
          <img
            src={nextPage.src}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              animation: `menuSlideInRight ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`,
              willChange: "transform",
            }}
          />
        )}
        {sliding === "prev" && prevPage && (
          <img
            src={prevPage.src}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain"
            style={{
              animation: `menuSlideInLeft ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`,
              willChange: "transform",
            }}
          />
        )}

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {index + 1} / {pages.length}
        </div>
      </div>

      <style>{`
        @keyframes menuSlideOutLeft {
          from { transform: translate3d(0,0,0); }
          to   { transform: translate3d(-100%,0,0); }
        }
        @keyframes menuSlideInRight {
          from { transform: translate3d(100%,0,0); }
          to   { transform: translate3d(0,0,0); }
        }
        @keyframes menuSlideOutRight {
          from { transform: translate3d(0,0,0); }
          to   { transform: translate3d(100%,0,0); }
        }
        @keyframes menuSlideInLeft {
          from { transform: translate3d(-100%,0,0); }
          to   { transform: translate3d(0,0,0); }
        }
      `}</style>
    </div>
  );
}
