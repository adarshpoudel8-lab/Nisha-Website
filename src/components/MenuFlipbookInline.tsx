import { useRef, useState } from "react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  alt?: string;
};

const SLIDE_MS = 520;

export function MenuFlipbookInline({ pages, alt = "Menu page" }: Props) {
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState<"next" | "prev" | null>(null);
  const lockRef = useRef(false);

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

  const current = pages[index];
  const nextPage = pages[index + 1];
  const prevPage = pages[index - 1];

  const isSpread = current.kind === "spread";
  const aspect = isSpread ? "1.45 / 1" : "0.72 / 1";

  return (
    <div className="w-full flex flex-col items-center">
      <div
        className="relative w-full select-none overflow-hidden"
        style={{ aspectRatio: aspect }}
      >
        <img
          src={current.src}
          alt={`${alt} ${index + 1}`}
          onClick={next}
          className="absolute inset-0 h-full w-full object-contain cursor-pointer"
          draggable={false}
          style={{
            animation: sliding
              ? `menuInlineSlide${sliding === "next" ? "OutLeft" : "OutRight"} ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`
              : undefined,
            willChange: "transform",
          }}
        />

        {sliding === "next" && nextPage && (
          <img
            src={nextPage.src}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
            style={{
              animation: `menuInlineSlideInRight ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`,
              willChange: "transform",
            }}
          />
        )}
        {sliding === "prev" && prevPage && (
          <img
            src={prevPage.src}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
            style={{
              animation: `menuInlineSlideInLeft ${SLIDE_MS}ms cubic-bezier(.4,.0,.2,1) forwards`,
              willChange: "transform",
            }}
          />
        )}
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm text-black/70">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0 || !!sliding}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30"
        >
          Prev
        </button>
        <span>{index + 1} / {pages.length}</span>
        <button
          type="button"
          onClick={next}
          disabled={index === pages.length - 1 || !!sliding}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30"
        >
          Next
        </button>
      </div>

      <style>{`
        @keyframes menuInlineSlideOutLeft {
          from { transform: translate3d(0,0,0); }
          to   { transform: translate3d(-100%,0,0); }
        }
        @keyframes menuInlineSlideInRight {
          from { transform: translate3d(100%,0,0); }
          to   { transform: translate3d(0,0,0); }
        }
        @keyframes menuInlineSlideOutRight {
          from { transform: translate3d(0,0,0); }
          to   { transform: translate3d(100%,0,0); }
        }
        @keyframes menuInlineSlideInLeft {
          from { transform: translate3d(-100%,0,0); }
          to   { transform: translate3d(0,0,0); }
        }
      `}</style>
    </div>
  );
}
