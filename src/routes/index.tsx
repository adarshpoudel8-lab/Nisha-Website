import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import character from "@/assets/nisha-character-local.png";
import photo from "@/assets/nisha-photo.jpg";
import logo from "@/assets/nisha-logo.png.asset.json";
import portfolioText from "@/assets/portfolio-text-local.png";
import categoryCharacter from "@/assets/side-profile-art-2-local.png";
import categoryFloor from "@/assets/category-gradient-floor-local.png";
import categoryYear from "@/assets/category-year-2025-local.png";
import categoryMenu from "@/assets/category-menu-local.png";
import categoryBrand from "@/assets/category-brand-local.png";
import categorySocial from "@/assets/category-social-local.png";
import categoryPhotography from "@/assets/category-photography-local.png";
import aboutFrame from "@/assets/about-frame-local.png";
import selectWorkFrame from "@/assets/select-work-frame.svg";
import workOichii from "@/assets/oichii-menu.png.asset.json";
import workVanijya from "@/assets/work-vanijya.svg.asset.json";
import workArista from "@/assets/work-arista-clean.svg.asset.json";
import workMaavatar from "@/assets/work-maavatar-clean.svg.asset.json";
import servicesFrame from "@/assets/services-frame.svg";
import { MenuFlipbook } from "@/components/MenuFlipbook";
import { BrandGuidePopup } from "@/components/BrandGuidePopup";
import { oichiiMenuPages } from "@/lib/oichiiMenuPages";
import { maavatarBrandGuidePages } from "@/lib/maavatarBrandGuidePages";
import { oichiiSocialMediaPages, oichiiSocialMediaStaticPage } from "@/lib/oichiiSocialMediaPages";
import { aristaPhotographyPages } from "@/lib/aristaPhotographyPages";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nisha — Visual & Brand Designer | Portfolio 2025" },
      {
        name: "description",
        content:
          "Portfolio of Nisha, a visual designer conceptualizing brand identities, digital experiences, and marketing design. Selected work for Oichii, Vanijya, Arista Vault and more.",
      },
      { property: "og:title", content: "Nisha — Visual & Brand Designer | Portfolio 2025" },
      {
        property: "og:description",
        content:
          "Brand, visual & experience design portfolio by Nisha. Strategy, graphic design, marketing, and brand development.",
      },
      { property: "og:url", content: "https://pixel-to-page-express.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-to-page-express.lovable.app/" },
    ],
  }),
  component: Index,
});

const BLUE = "#1352ec";
const YELLOW = "#ffe600";
const INK = "#0a1f5c";

function Index() {
  return (
    <main className="min-h-screen bg-white px-2 py-2 sm:px-4 sm:py-4 md:px-8 md:py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 sm:gap-6">
        {/* NAV — normal flow, scrolls with page */}
        <nav
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-full px-3 py-2 sm:flex sm:justify-between sm:px-6 sm:py-3 md:px-8"
          style={{ backgroundColor: YELLOW }}
        >
          <a href="#top" className="flex min-w-0 items-center transition-transform duration-200 hover:scale-[1.03] cursor-pointer" aria-label="Nisha — Home">
            <img src={logo.url} alt="Nisha logo" className="h-7 w-auto shrink-0 sm:h-10 md:h-12" />
          </a>
          <ul
            className="flex min-w-0 items-center justify-end gap-1 text-[13px] font-medium sm:gap-4 sm:text-base md:gap-10"
            style={{ color: "#111" }}
          >
            <li><a href="#about" className="px-1 py-1 transition-opacity duration-200 hover:opacity-70 hover:text-[#1352ec] cursor-pointer sm:px-2">About</a></li>
            <li>
              <Link to="/work" className="px-1 py-1 transition-opacity duration-200 hover:opacity-70 hover:text-[#1352ec] cursor-pointer sm:px-2">Work</Link>
            </li>
            <li>
              <a
                href="#contact"
                className="rounded-full px-3 py-1.5 font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.03] hover:text-black cursor-pointer sm:px-6 sm:py-2.5"
                style={{ backgroundColor: BLUE }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* HERO — auto-plays morph animation while scroll is locked */}
        <HeroMorph />





        {/* ABOUT — exact frame with real headline text overlay */}
        <section
          id="about"
          aria-label="About Nisha"
          className="relative w-full"
          style={{ containerType: "inline-size" }}
        >
          <img
            src={aboutFrame}
            alt=""
            aria-hidden="true"
            className="block w-full h-auto"
          />
          {/* White mask to cover the headline baked into the image */}
          <div
            aria-hidden="true"
            className="absolute bg-white"
            style={{
              left: "2.6%",
              top: "3.2%",
              width: "56%",
              height: "33%",
            }}
          />
          {/* Real text — same font/size/position as the original */}
          <div
            className="absolute"
            style={{
              left: "4.17%",
              top: "4.6%",
              fontFamily: "Inter, sans-serif",
              fontWeight: 900,
              fontSize: "6cqw",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            <h1 style={{ color: "#1652F0", margin: 0 }}>Hi, I&rsquo;m Nisha.</h1>
            <div style={{ margin: 0, marginTop: "0.1em" }}>
              <span style={{ color: "#1652F0" }}>I </span>
              <RotatingWord
                words={["Conceptualize", "Illustrate", "Direct", "Visualise", "Retouch"]}
                intervalMs={1000}
              />
            </div>
          </div>
        </section>




        {/* SELECT WORK — interactive hover-expand pills */}
        <SelectWork />



        {/* THE PROCESS — pinned horizontal scroll */}
        <ProcessSection />


        {/* SERVICES — accordion with original frame layout */}
        <ServicesAccordion />


        {/* YELLOW QUOTE — hover ? to reveal "sense" */}
        <section
          aria-label="I design for the moment things start to make sense"
          className="flex min-h-[260px] items-center justify-center rounded-2xl border px-4 py-12 sm:rounded-3xl sm:px-6 sm:py-16 md:min-h-[480px]"
          style={{ backgroundColor: YELLOW, borderColor: BLUE }}
        >
          <p
            className="font-sans text-[clamp(1.75rem,8vw,3rem)] font-bold leading-[1.12] tracking-normal md:text-5xl lg:text-6xl text-left"
            style={{ color: BLUE }}
          >
            I design for the moment<br />
            things start to make{" "}
            <span className="group relative inline-block cursor-pointer align-baseline">
              <span className="transition-opacity duration-150 group-hover:opacity-0" style={{ color: "#ffffff" }}>
                ?
              </span>
              <span
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                style={{ color: BLUE }}
              >
                sense
              </span>
            </span>
          </p>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="rounded-2xl px-5 py-8 sm:rounded-3xl sm:px-8 sm:py-10 md:px-14 md:py-12 lg:px-16 lg:py-14"
          style={{ backgroundColor: BLUE }}
        >
          <h2 className="font-sans text-[clamp(2.5rem,12vw,3.75rem)] font-black leading-[0.95] tracking-normal text-white md:text-6xl lg:text-7xl">
            LET'S WORK<br />
            <span style={{ color: YELLOW }}>TOGETHER!</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
            Ready to bring your creative vision to life? Let's collaborate and create something amazing.
          </p>
          <div className="mt-6 h-px w-full bg-white/40" />
          <a
            href="mailto:hello@nisha.design"
            className="mt-5 inline-block rounded-full px-8 py-3.5 text-base font-semibold transition-all duration-200 hover:scale-[1.04] hover:shadow-lg cursor-pointer"
            style={{ backgroundColor: YELLOW, color: "#000" }}
          >
            Get in Touch
          </a>
        </section>
      </div>
    </main>
  );
}

function RotatingWord({ words, intervalMs }: { words: string[]; intervalMs: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span style={{ color: "#D9D9D9" }}>
      {words[index]}
    </span>
  );
}

function HeroMorph() {
  const [p, setP] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [brandBookOpen, setBrandBookOpen] = useState(false);
  const [socialMediaOpen, setSocialMediaOpen] = useState(false);
  const [photographyOpen, setPhotographyOpen] = useState(false);




  useEffect(() => {
    // Phase A: auto-play morph (0 → AUTO_END) without scroll input.
    // Phase B: scroll/wheel input drives progress from AUTO_END → TOTAL
    //          (staggered button reveal). Reverse scroll at top rewinds B only.
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;

    const lock = () => {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    };
    const unlock = () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };

    lock();
    window.scrollTo(0, 0);

    const TOTAL = 2400;
    const AUTO_END = TOTAL * 0.30; // matches end of morph phase
    const AUTO_DURATION = 1600; // ms
    let progress = 0;
    let locked = true;
    let autoDone = false;
    let touchY: number | null = null;

    const setProgress = (next: number) => {
      progress = Math.max(autoDone ? AUTO_END : 0, Math.min(TOTAL, next));
      const np = progress / TOTAL;
      setP(np);
      if (np >= 1 && locked) {
        locked = false;
        unlock();
      }
    };

    // Auto-play phase A
    const startTs = performance.now();
    let rafId = 0;
    const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTs) / AUTO_DURATION);
      progress = easeOut(t) * AUTO_END;
      setP(progress / TOTAL);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        progress = AUTO_END;
        autoDone = true;
      }
    };
    rafId = requestAnimationFrame(tick);

    const advance = (delta: number) => {
      if (!autoDone) return;
      if (!locked) {
        if (delta < 0 && window.scrollY <= 0) {
          locked = true;
          lock();
          window.scrollTo(0, 0);
          setProgress(TOTAL + delta);
        }
        return;
      }
      setProgress(progress + delta);
    };

    const onWheel = (e: WheelEvent) => {
      if (!autoDone) { e.preventDefault(); return; }
      if (locked) {
        e.preventDefault();
        advance(e.deltaY);
      } else if (e.deltaY < 0 && window.scrollY <= 0) {
        e.preventDefault();
        advance(e.deltaY);
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const y = e.touches[0]?.clientY ?? touchY;
      const dy = (touchY - y) * 1.5;
      touchY = y;
      if (!autoDone) { e.preventDefault(); return; }
      if (locked) {
        e.preventDefault();
        advance(dy);
      } else if (dy < 0 && window.scrollY <= 0) {
        e.preventDefault();
        advance(dy);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const down = ["ArrowDown", "PageDown", " ", "Spacebar"].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      if (!autoDone) { e.preventDefault(); return; }
      if (locked) {
        e.preventDefault();
        advance(down ? 120 : -120);
      } else if (up && window.scrollY <= 0) {
        e.preventDefault();
        advance(-120);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      unlock();
    };
  }, []);





  const ease = (x: number) => 1 - Math.pow(1 - x, 3);

  // Phase 1 (0.00-0.30): morph card 1 into card 2 background/character/text
  const morphRaw = Math.min(1, Math.max(0, p / 0.30));
  const m = ease(morphRaw);

  // Phase 2-5 (0.30-0.85): staggered button reveal, each gets 0.13 scroll window
  const buttons = [
    { label: "Menu", src: categoryMenu, left: "5.8%" },
    { label: "Brand Book", src: categoryBrand, left: "29.4%" },
    { label: "Social Media", src: categorySocial, left: "53%" },
    { label: "Photography", src: categoryPhotography, left: "76.6%" },
  ];

  const btnProgress = (i: number) => {
    const start = 0.30 + i * 0.13;
    const end = start + 0.12;
    return ease(Math.min(1, Math.max(0, (p - start) / (end - start))));
  };

  return (
    <section
      id="top"
      aria-label="Portfolio"
      className="relative"
    >
      <div>

        <div
          className="relative overflow-hidden rounded-[20px] border-2 bg-white sm:rounded-[28px] md:rounded-[44px]"
          style={{ borderColor: BLUE }}
        >
          <div className="relative w-full" style={{ aspectRatio: "1920 / 898" }}>
            {/* Floor gradient — fades in */}
            <img
              src={categoryFloor}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full select-none"
              style={{ opacity: m }}
              draggable={false}
            />

            {/* PORTFOLIO text — fades from bold to faded */}
            <img
              src={portfolioText}
              alt="Portfolio"
              className="pointer-events-none absolute z-10 select-none object-contain"
              style={{
                left: "14.9%",
                top: "38.5%",
                width: "76.5%",
                height: "auto",
                opacity: 1 - m * 0.86,
              }}
              draggable={false}
            />

            {/* 2025 tag — solid yellow fades to faded image */}
            <span
              aria-hidden
              className="absolute z-10 flex items-center justify-center font-extrabold leading-none"
              style={{
                backgroundColor: YELLOW,
                color: BLUE,
                left: "31.1%",
                top: "28.7%",
                width: "13.2%",
                height: "7%",
                fontSize: "clamp(18px, 2.4vw, 34px)",
                opacity: 1 - m,
              }}
            >

              2025
            </span>
            <img
              src={categoryYear}
              alt=""
              aria-hidden
              className="pointer-events-none absolute z-10 select-none object-contain"
              style={{
                left: "31.1%",
                top: "28.3%",
                width: "13.2%",
                height: "auto",
                opacity: m * 0.22,
              }}
              draggable={false}
            />

            {/* Yellow shoulder block — fades out immediately as morph starts */}
            <span
              aria-hidden
              className="absolute z-10"
              style={{
                backgroundColor: YELLOW,
                left: `${53 + (58.8 - 53) * m}%`,
                top: `${62 + (60.1 - 62) * m}%`,
                width: `${22.7 + (16.9 - 22.7) * m}%`,
                height: `${22 + (21.5 - 22) * m}%`,
                opacity: 1 - Math.min(1, m / 0.15),
              }}
            />

            {/* Character 1 — fades out */}
            <img
              src={character}
              alt="Illustration of Nisha"
              className="pointer-events-none absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "90%", width: "auto", opacity: 1 - m }}
            />
            {/* Character 2 — fades in */}
            <img
              src={categoryCharacter}
              alt=""
              aria-hidden
              className="pointer-events-none absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "90%", width: "auto", opacity: m }}
            />

            {/* Four category buttons — staggered reveal */}
            {buttons.map((item, i) => {
              const bp = btnProgress(i);
              const isMenu = item.label === "Menu";
              const isBrandBook = item.label === "Brand Book";
              const isSocialMedia = item.label === "Social Media";
              const isPhotography = item.label === "Photography";
              return (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  onClick={(e) => {
                    if (isMenu) {
                      e.preventDefault();
                      setMenuOpen(true);
                    } else if (isBrandBook) {
                      e.preventDefault();
                      setBrandBookOpen(true);
                    } else if (isSocialMedia) {
                      e.preventDefault();
                      setSocialMediaOpen(true);
                    } else if (isPhotography) {
                      e.preventDefault();
                      setPhotographyOpen(true);
                    }
                  }}
                  className="absolute z-30 block transition-all duration-200 hover:-translate-y-1 hover:drop-shadow-xl cursor-pointer"
                  style={{
                    left: item.left,
                    top: "59.5%",
                    width: "17.45%",
                    opacity: bp,
                    transform: `translateY(${(1 - bp) * 24}px)`,
                    pointerEvents: bp > 0.9 ? "auto" : "none",
                  }}
                >
                  <img src={item.src} alt="" aria-hidden className="w-full select-none" draggable={false} />
                </a>
              );
            })}

          </div>
        </div>
      </div>

      <MenuFlipbook
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pages={oichiiMenuPages}
        alt="OICHII menu"
      />

      <BrandGuidePopup
        open={brandBookOpen}
        onClose={() => setBrandBookOpen(false)}
        pages={maavatarBrandGuidePages}
        alt="MaAvatar brand guide"
      />

      <BrandGuidePopup
        open={socialMediaOpen}
        onClose={() => setSocialMediaOpen(false)}
        pages={oichiiSocialMediaPages}
        staticPage={oichiiSocialMediaStaticPage}
        staticAlt="Oichii Instagram caption"
        alt="Oichii social media"
      />

      <BrandGuidePopup
        open={photographyOpen}
        onClose={() => setPhotographyOpen(false)}
        pages={aristaPhotographyPages}
        alt="Arista photography"
      />

    </section>
  );
}



const PROCESS_STEPS = [
  { n: "01", t: "Immersion & Intent", b: "Before I design anything, I immerse myself in your world. I study the brand beyond the visuals — the ambition behind it, the people it speaks to, the feeling it should leave behind. Every decision starts with understanding the deeper intent, because great design is never decoration; it's clarity with purpose. I ask difficult questions, challenge assumptions, and uncover the details others usually miss. That foundation is what allows the work to feel inevitable, not accidental." },
  { n: "02", t: "Narrative & Direction", b: "Strong visuals mean nothing without a strong point of view. Once I understand the core of the project, I shape a clear creative direction that gives the brand its voice, attitude, and emotional weight. This is where strategy and aesthetics become inseparable. Every reference, composition, type choice, interaction, and motion language is crafted to build a distinct identity — something memorable, not trend-driven. The goal is to create work that feels timeless, intentional, and unmistakably yours." },
  { n: "03", t: "Design & Refinement", b: "This is where precision matters most. I design obsessively — refining spacing, rhythm, typography, hierarchy, contrast, and interaction until everything feels effortless. The smallest details often create the strongest impression, so nothing is left unresolved. I believe exceptional design should feel simple, even when the thinking behind it is complex. Every screen, transition, and visual element is built to create an experience that feels polished, immersive, and emotionally resonant." },
  { n: "04", t: "Craftsmanship & Longevity", b: "I don't believe in handing over work that only looks good in a presentation. The final outcome should perform beautifully in the real world — across screens, users, and future growth. I stay deeply involved through refinement, feedback, and implementation to ensure the original vision remains intact. The standard is simple: the work should still feel world-class years from now, not just impressive today." },
];

function ProcessSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState(0);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    let distance = 0;
    const measure = () => {
      const track = trackRef.current;
      const box = boxRef.current;
      if (!track || !box) return;
      distance = Math.max(0, track.scrollWidth - box.clientWidth);
      setExtra(distance);
    };

    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setTranslateX(-p * distance);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-label="The process"
      className="relative"
    >
      <div className="rounded-2xl border-2 bg-white px-4 py-8 md:hidden" style={{ borderColor: BLUE }}>
        <h2 className="text-4xl font-black leading-[0.9] tracking-normal" style={{ color: BLUE }}>
          THE<br />PROCESS
        </h2>
        <div className="mt-6 space-y-6">
          {PROCESS_STEPS.map((s) => (
            <article key={s.n} className="border-t pt-5" style={{ borderColor: BLUE }}>
              <p className="text-sm font-bold" style={{ color: BLUE }}>{s.n}</p>
              <h3 className="mt-2 text-2xl font-black leading-[1.08] tracking-normal" style={{ color: BLUE }}>
                {s.t}
              </h3>
              <p className="mt-3 text-[13px] font-semibold leading-[1.6]" style={{ color: BLUE }}>
                {s.b}
              </p>
            </article>
          ))}
        </div>
      </div>
      <div className="relative hidden md:block" style={{ height: `calc(min(78vh, 600px) + ${extra}px)` }}>
      <div className="sticky top-0 flex items-start" style={{ height: "min(78vh, 600px)" }}>
        <div
          ref={boxRef}
          className="relative w-full overflow-hidden rounded-[24px] border-2 bg-white sm:rounded-[44px]"
          style={{ borderColor: BLUE, height: "min(78vh, 600px)" }}
        >
          <div
            ref={trackRef}
            className="flex h-full items-center gap-8 px-4 will-change-transform sm:gap-16 sm:px-12 md:gap-24 md:px-20"
            style={{
              width: "max-content",
              transform: `translate3d(${translateX}px, 0, 0)`,
            }}
          >
            <h2
              className="shrink-0 text-[13vw] font-black leading-[0.9] tracking-normal md:text-[8vw]"
              style={{ color: BLUE }}
            >
              THE<br />PROCESS
            </h2>
            {PROCESS_STEPS.map((s) => (
              <article key={s.n} className="shrink-0" style={{ width: "clamp(250px, 76vw, 360px)" }}>
                <p className="text-sm font-bold sm:text-base" style={{ color: BLUE }}>{s.n}</p>
                <h3 className="mt-2 text-[clamp(1.35rem,6vw,2rem)] font-black leading-[1.08] tracking-normal sm:mt-3 md:text-4xl" style={{ color: BLUE }}>
                  {s.t}
                </h3>
                <p className="mt-4 text-[12px] font-semibold leading-[1.55] sm:mt-5 sm:text-[13px]" style={{ color: BLUE }}>
                  {s.b}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

const WORK_ITEMS = [
  { n: "01", name: "OICHII", desc: "Brand  & Visual\nExperience Design", img: workOichii.url, hasBakedText: false, bg: "#3a1a14", to: "/work" as const },
  { n: "02", name: "VANIJYA", desc: "Editorial &\nMarketing Design", img: workVanijya.url, hasBakedText: false, bg: "#1e3a5f", to: "/vanijya" as const },
  { n: "03", name: "ARISTA VAULT", desc: "Social Media &\nCommunication Design", img: workArista.url, hasBakedText: false, bg: "#0f2a4a", to: "/arista-vault" as const },
  { n: "04", name: "MAAVATAR", desc: "Brand, Marketing &\nVisual Design", img: workMaavatar.url, hasBakedText: false, bg: "#0a1530", to: "/maavatar" as const },
];

function SelectWork() {
  const [active, setActive] = useState<number | null>(null);
  const navigate = useNavigate();
  return (
    <section id="work" aria-label="Select Work" className="w-full">
      <div className="overflow-hidden rounded-2xl border-2" style={{ borderColor: BLUE, backgroundColor: "#ffffff" }}>
        <div className="flex items-center justify-center py-4 md:py-6" style={{ backgroundColor: BLUE }}>
          <h2 className="text-[clamp(1.75rem,8vw,2.75rem)] font-bold tracking-normal" style={{ color: "#ffffff", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", fontWeight: 700 }}>
            Select Work
          </h2>
        </div>
        <div
          className="flex w-full flex-col items-center justify-center gap-3 px-3 py-10 sm:px-6 sm:py-14 md:flex-row md:gap-6 md:px-10 md:py-20 md:h-[min(70vh,620px)]"
          onMouseLeave={() => setActive(null)}
        >
        {WORK_ITEMS.map((item, i) => {
          const isActive = active === i;
          return (
            <button
              key={item.n}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => {
                if (active === i) {
                  navigate({ to: item.to });
                } else {
                  setActive(i);
                }
              }}
              aria-label={`${item.n} ${item.name}`}
              className={[
                "group relative overflow-hidden border-2 transition-[width,background-color] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] focus:outline-none md:h-full cursor-pointer hover:shadow-lg",
                isActive ? "md:w-[535px] rounded-[1.35rem]" : "md:w-[185px] rounded-full hover:scale-[1.02]",
              ].join(" ")}
              style={{
                borderColor: BLUE,
                backgroundColor: isActive ? item.bg : "#ffffff",
                minHeight: 340,
              }}
            >
              {/* Image background */}
              {item.img ? (
                <img
                  src={item.img}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                  style={{ opacity: isActive ? 1 : 0 }}
                />
              ) : null}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)",
                  opacity: isActive ? 1 : 0,
                }}
              />

              {/* Default content — visible when inactive */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center transition-opacity duration-500"
                style={{ opacity: isActive ? 0 : 1, color: BLUE, pointerEvents: isActive ? "none" : "auto", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
              >
                <span style={{ fontSize: "clamp(1.55rem, 7vw, 2.75rem)", fontWeight: 700, lineHeight: 1 }}>{item.n}</span>
                <span className="mt-3 whitespace-pre-line sm:mt-5" style={{ fontSize: "clamp(0.82rem, 3.4vw, 0.95rem)", fontWeight: 700, lineHeight: 1.25 }}>
                  {item.desc}
                </span>
              </div>

              {/* Active content — visible when active */}
              {!item.hasBakedText ? (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500"
                  style={{ opacity: isActive ? 1 : 0, pointerEvents: isActive ? "auto" : "none" }}
                >
                  <span
                    className="font-black leading-none"
                    style={{
                      color: "#ffffff",
                      fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                      fontWeight: 900,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {item.n}
                  </span>
                  <span
                    className="mt-2 font-black sm:mt-3"
                    style={{
                      color: "#FFEF28",
                      fontSize: "clamp(1.25rem, 7vw, 2.25rem)",
                      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                      fontWeight: 900,
                      lineHeight: 1.05,
                    }}
                  >
                    {item.name}
                  </span>
                </div>
              ) : null}
            </button>
          );
        })}
        </div>
      </div>
    </section>
  );
}

const SERVICES: { n: string; t: string; items: string[] }[] = [
  {
    n: "01",
    t: "Strategy",
    items: [
      "Research & Discovery",
      "Competitor Analysis",
      "Art Direction",
      "Content Strategy",
      "Brainstorming",
      "Content Strategy",
    ],
  },
  {
    n: "02",
    t: "Graphic Designing",
    items: [
      "Logo Design",
      "Typography",
      "Publication Design",
      "Image Manipulation",
      "Illustrations/Sketching",
      "Merchandise Design",
      "Brand Guidelines",
    ],
  },
  {
    n: "03",
    t: "Marketing and Content",
    items: [
      "Social Media Design",
      "Campaigns Design",
      "Copywriting",
      "Mood Boarding",
      "Video Editing",
      "Consumer Research and Analysis",
      "Visual Tone",
    ],
  },
  {
    n: "04",
    t: "Brand Development",
    items: [
      "Brand Positioning",
      "Logo system creation",
      "Audience Segmentation",
      "Brand storytelling",
      "Tone and mood direction",
      "Design system creation",
      "Icon system creation",
    ],
  },
];

function ServicesAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="services" aria-label="Services" className="w-full">
      <div
        className="flex w-full overflow-hidden rounded-2xl"
        style={{ backgroundColor: BLUE }}
      >
        {/* Left vertical "Services" */}
        <div
          className="flex shrink-0 items-center justify-center"
          style={{ width: "clamp(72px, 18vw, 260px)", borderRight: "2px solid rgba(255,255,255,0.85)" }}
        >
          <span
            className="whitespace-nowrap text-[clamp(2.2rem,7vw,7rem)]"
            style={{
              color: "#ffffff",
              fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif",
              fontWeight: 800,
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              lineHeight: 1,
            }}
          >
            Services
          </span>
        </div>

        {/* Right rows */}
        <div className="flex-1">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <div
                key={s.n}
                style={{
                  borderBottom: i < SERVICES.length - 1 ? "2px solid rgba(255,255,255,0.85)" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start gap-2 px-4 py-6 text-left sm:gap-3 sm:px-6 md:gap-5 md:px-12 md:py-10 cursor-pointer transition-opacity duration-200 hover:opacity-80"
                  aria-expanded={isOpen}
                  style={{
                    color: "#ffffff",
                    fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  <span
                    style={{ fontWeight: 500, fontSize: "clamp(0.9rem, 1.35vw, 1.25rem)", lineHeight: 1 }}
                  >
                    {s.n}
                  </span>
                  <span
                    className="min-w-0"
                    style={{ fontWeight: 800, lineHeight: 1.05, fontSize: "clamp(1.28rem, 5.8vw, 3rem)" }}
                  >
                    {s.t}
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-4 pb-8 sm:px-6 md:px-12 md:pb-10 -mt-2">
                    <ul
                      className="max-w-lg"
                      style={{
                        color: "#ffffff",
                        fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif",
                      }}
                    >
                      {s.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-2.5 text-sm md:text-base"
                          style={{
                            fontWeight: 500,
                            borderBottom: "1px solid rgba(255,255,255,0.35)",
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

