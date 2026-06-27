import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import slide1 from "@/assets/oichii-social-slide-1.png.asset.json";
import slide2 from "@/assets/oichii-social-slide-2.png.asset.json";
import slide3 from "@/assets/oichii-social-slide-3.png.asset.json";
import slide4 from "@/assets/oichii-social-slide-4.png.asset.json";
import slide5 from "@/assets/oichii-social-slide-5.png.asset.json";
import slide6 from "@/assets/oichii-social-slide-6.png.asset.json";
import slide7 from "@/assets/oichii-social-slide-7.png.asset.json";
import caption from "@/assets/oichii-social-caption.png.asset.json";

const SLIDES = [slide1, slide2, slide3, slide4, slide5, slide6, slide7].map(
  (s) => s.url,
);

type Props = {
  open: boolean;
  onClose: () => void;
  // legacy props kept for compatibility — ignored
  src?: string;
  alt?: string;
};

export function SocialPostPopup({ open, onClose }: Props) {
  const [index, setIndex] = useState(0);

  // Preload all slides once so crossfades never wait on network/decoding.
  useEffect(() => {
    SLIDES.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % SLIDES.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const next = () => setIndex((i) => (i + 1) % SLIDES.length);
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Social media post viewer"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close"
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-auto max-w-[96vw] overflow-hidden rounded-xl bg-black shadow-2xl select-none"
        style={{ WebkitUserSelect: "none", userSelect: "none" }}
      >
        {/* LEFT: rotating photo with crossfade */}
        <div
          className="relative shrink-0 cursor-pointer bg-black"
          onClick={next}
          style={{ height: "92vh", aspectRatio: "3 / 4" }}
        >
          {SLIDES.map((url, i) => (
            <img
              key={url}
              src={url}
              alt={`Oichii social slide ${i + 1}`}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-in-out"
              style={{ opacity: i === index ? 1 : 0 }}
              draggable={false}
            />
          ))}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {SLIDES.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: static caption panel */}
        <img
          src={caption.url}
          alt="Instagram caption from reetikarajpaswan about Oichii"
          className="block h-[92vh] w-auto shrink-0 object-contain pointer-events-none"
          draggable={false}
        />
      </div>
    </div>
  );
}
