import { useEffect, useRef, useState } from "react";
import type { MenuPage } from "@/lib/oichiiMenuPages";

type Props = {
  pages: MenuPage[];
  alt?: string;
};

const FLIP_MS = 750;
const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";

type Side = "left" | "right";

function Half({
  page,
  side,
  position,
  className,
  style,
}: {
  page: MenuPage | null;
  side: Side;
  position: "cover" | "back" | "middle";
  className?: string;
  style?: React.CSSProperties;
}) {
  if (!page) {
    return <div className={`relative h-full w-full bg-[#1a1208] ${className ?? ""}`} style={style} />;
  }
  if (page.kind === "spread") {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#1a1208] ${className ?? ""}`} style={style}>
        <img
          src={page.src}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-y-0 h-full max-w-none select-none"
          style={{
            width: "200%",
            objectFit: "contain",
            objectPosition: "center center",
            left: side === "left" ? 0 : "-100%",
          }}
        />
      </div>
    );
  }
  const shouldShow =
    (position === "cover" && side === "right") ||
    (position === "back" && side === "left");
  if (!shouldShow) {
    return <div className={`relative h-full w-full bg-[#1a1208] ${className ?? ""}`} style={style} />;
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#1a1208] ${className ?? ""}`} style={style}>
      <img
        src={page.src}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
        style={{ objectFit: "contain" }}
      />
    </div>
  );
}

function positionOf(pages: MenuPage[], idx: number): "cover" | "back" | "middle" {
  if (idx === 0) return "cover";
  if (idx === pages.length - 1) return "back";
  return "middle";
}

export function MenuFlipbookInline({ pages }: Props) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);
  const lockRef = useRef(false);

  useEffect(() => {
    pages.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, [pages]);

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

  if (pages.length === 0) return null;

  const current = pages[index];
  const nextPage = pages[Math.min(index + 1, pages.length - 1)];
  const prevPage = pages[Math.max(index - 1, 0)];
  const curPos = positionOf(pages, index);
  const nextPos = positionOf(pages, Math.min(index + 1, pages.length - 1));
  const prevPos = positionOf(pages, Math.max(index - 1, 0));

  const baseLeft = flipping === "prev" ? prevPage : current;
  const baseLeftPos = flipping === "prev" ? prevPos : curPos;
  const baseRight = flipping === "next" ? nextPage : current;
  const baseRightPos = flipping === "next" ? nextPos : curPos;

  return (
    <div className="w-full flex flex-col items-center">
      <div
        className="relative w-full"
        style={{
          perspective: "1600px",
          aspectRatio: "1.45 / 1",
        }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          <Half page={baseLeft} side="left" position={baseLeftPos}
            className="absolute inset-y-0 left-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }} />
          <Half page={baseRight} side="right" position={baseRightPos}
            className="absolute inset-y-0 right-0 w-1/2"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }} />

          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-[5]"
            style={{
              width: "44px",
              background:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.28) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          {flipping === "next" && (
            <div className="absolute inset-y-0 right-0"
              style={{
                width: "50%", transformStyle: "preserve-3d", transformOrigin: "left center",
                animation: `menuInlineFlipNext ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10, willChange: "transform", backfaceVisibility: "visible",
              }}>
              <Half page={current} side="right" position={curPos} className="absolute inset-0"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "translateZ(0.5px)" }} />
              <div className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.6px)",
                  background: "linear-gradient(to right, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)",
                  animation: `menuInlineShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }} />
              <Half page={nextPage} side="left" position={nextPos} className="absolute inset-0"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(0.5px)" }} />
              <div className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(0.6px)",
                  background: "linear-gradient(to left, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)",
                  animation: `menuInlineShadeBack ${FLIP_MS}ms ease-in-out forwards`,
                }} />
            </div>
          )}

          {flipping === "prev" && (
            <div className="absolute inset-y-0 left-0"
              style={{
                width: "50%", transformStyle: "preserve-3d", transformOrigin: "right center",
                animation: `menuInlineFlipPrev ${FLIP_MS}ms ${EASE} forwards`,
                zIndex: 10, willChange: "transform", backfaceVisibility: "visible",
              }}>
              <Half page={current} side="left" position={curPos} className="absolute inset-0"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "translateZ(0.5px)" }} />
              <div className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
                  transform: "translateZ(0.6px)",
                  background: "linear-gradient(to left, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)",
                  animation: `menuInlineShadeFront ${FLIP_MS}ms ease-in-out forwards`,
                }} />
              <Half page={prevPage} side="right" position={prevPos} className="absolute inset-0"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(-180deg) translateZ(0.5px)" }} />
              <div className="pointer-events-none absolute inset-0"
                style={{
                  backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(-180deg) translateZ(0.6px)",
                  background: "linear-gradient(to right, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)",
                  animation: `menuInlineShadeBack ${FLIP_MS}ms ease-in-out forwards`,
                }} />
            </div>
          )}

          <button type="button" aria-label="Previous page" onClick={prev} disabled={index === 0}
            className="absolute inset-y-0 left-0 w-1/2 bg-transparent disabled:cursor-default"
            style={{ zIndex: 4, cursor: index === 0 ? "default" : "w-resize" }} />
          <button type="button" aria-label="Next page" onClick={next} disabled={index === pages.length - 1}
            className="absolute inset-y-0 right-0 w-1/2 bg-transparent disabled:cursor-default"
            style={{ zIndex: 4, cursor: index === pages.length - 1 ? "default" : "e-resize" }} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm text-black/70">
        <button type="button" onClick={prev} disabled={index === 0 || !!flipping}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30">
          Prev
        </button>
        <span>{index + 1} / {pages.length}</span>
        <button type="button" onClick={next} disabled={index === pages.length - 1 || !!flipping}
          className="rounded-full border border-black/20 px-4 py-1.5 disabled:opacity-30">
          Next
        </button>
      </div>

      <style>{`
        @keyframes menuInlineFlipNext {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes menuInlineFlipPrev {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes menuInlineShadeFront {
          0%   { opacity: 0; }
          45%  { opacity: 0.85; }
          50%  { opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes menuInlineShadeBack {
          0%, 50% { opacity: 0; }
          75%     { opacity: 0.65; }
          100%    { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
