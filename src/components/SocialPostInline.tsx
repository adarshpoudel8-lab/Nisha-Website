import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

export function SocialPostInline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    SLIDES.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, []);

  const next = () => setIndex((i) => (i + 1) % SLIDES.length);
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div
      className="mx-auto flex w-full max-w-[1100px] overflow-hidden rounded-xl bg-black shadow-2xl select-none"
      style={{ aspectRatio: "7 / 4" }}
    >
      {/* LEFT: rotating slide with smooth crossfade */}
      <div
        className="relative h-full shrink-0 cursor-pointer bg-black"
        onClick={next}
        style={{ aspectRatio: "3 / 4" }}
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
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* RIGHT: static caption panel */}
      <img
        src={caption.url}
        alt="Instagram caption from reetikarajpaswan about Oichii"
        className="block h-full w-auto min-w-0 flex-1 object-cover pointer-events-none"
        draggable={false}
      />
    </div>
  );
}
