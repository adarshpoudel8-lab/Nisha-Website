import { useState } from "react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  alt?: string;
};

export function MenuFlipbookInline({ pages, alt = "Menu page" }: Props) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);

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
    <div className="w-full flex flex-col items-center">
      <div
        className="relative w-full select-none"
        style={{ perspective: "2400px" }}
      >
        <img
          src={current.src}
          alt={`${alt} ${index + 1}`}
          onClick={next}
          className="block w-full h-auto cursor-pointer"
          draggable={false}
        />

        {flipping === "next" && nextPage && (
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "left center",
              animation: "menuFlipNextInline 650ms ease-in-out forwards",
            }}
          >
            <img
              src={current.src}
              alt=""
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden" }}
              draggable={false}
            />
            <img
              src={nextPage.src}
              alt=""
              className="absolute inset-0 h-full w-full object-contain"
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
              animation: "menuFlipPrevInline 650ms ease-in-out forwards",
            }}
          >
            <img
              src={prevPage.src}
              alt=""
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden" }}
              draggable={false}
            />
            <img
              src={current.src}
              alt=""
              className="absolute inset-0 h-full w-full object-contain"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              draggable={false}
            />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm text-black/70">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0 || !!flipping}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30"
        >
          Prev
        </button>
        <span>{index + 1} / {pages.length}</span>
        <button
          type="button"
          onClick={next}
          disabled={index === pages.length - 1 || !!flipping}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30"
        >
          Next
        </button>
      </div>

      <style>{`
        @keyframes menuFlipNextInline {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(-180deg); }
        }
        @keyframes menuFlipPrevInline {
          from { transform: rotateY(-180deg); }
          to { transform: rotateY(0deg); }
        }
      `}</style>
    </div>
  );
}
