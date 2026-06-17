import { createFileRoute } from "@tanstack/react-router";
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


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nisha — Portfolio 2025 | Visual & Brand Designer" },
      {
        name: "description",
        content:
          "Portfolio of Nisha, a visual designer conceptualizing brand, marketing, and digital experiences with bold typography and craft.",
      },
      { property: "og:title", content: "Nisha — Portfolio 2025" },
      {
        property: "og:description",
        content:
          "Brand, visual & experience design portfolio by Nisha. Strategy, graphic design, marketing, and brand development.",
      },
    ],
  }),
  component: Index,
});

const BLUE = "#1352ec";
const YELLOW = "#ffe600";
const INK = "#0a1f5c";

function Index() {
  return (
    <main className="min-h-screen bg-white px-4 py-4 md:px-8 md:py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
        {/* NAV */}
        <nav
          className="flex items-center justify-between rounded-full px-6 py-3 md:px-8"
          style={{ backgroundColor: YELLOW }}
        >
          <a href="#top" className="flex items-center" aria-label="Nisha — Home">
            <img src={logo.url} alt="Nisha logo" className="h-10 w-auto md:h-12" />
          </a>
          <ul
            className="flex items-center gap-4 text-base font-medium md:gap-10"
            style={{ color: "#111" }}
          >
            <li><a href="#about" className="px-2 py-1 hover:opacity-70">About</a></li>
            <li><a href="#work" className="px-2 py-1 hover:opacity-70">Work</a></li>
            <li>
              <a
                href="#contact"
                className="rounded-full px-6 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: BLUE }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* HERO — scroll-morphs from portfolio card into categories card */}
        <HeroMorph />




        {/* ABOUT — rebuilt as HTML so the grey keyword can animate */}
        <AboutSection />





        {/* SELECT WORK — interactive hover-expand pills */}
        <SelectWork />



        {/* THE PROCESS — pinned horizontal scroll */}
        <ProcessSection />


        {/* SERVICES — accordion with original frame layout */}
        <ServicesAccordion />


        {/* YELLOW QUOTE — hover ? to reveal "sense" */}
        <section
          aria-label="I design for the moment things start to make sense"
          className="flex min-h-[320px] items-center justify-center rounded-3xl border px-6 py-16 md:min-h-[480px]"
          style={{ backgroundColor: YELLOW, borderColor: BLUE }}
        >
          <p
            className="font-sans font-bold leading-[1.15] tracking-tight text-3xl md:text-5xl lg:text-6xl text-left"
            style={{ color: BLUE }}
          >
            I design for the moment<br />
            things start to make{" "}
            <span className="group relative inline-block cursor-default align-baseline">
              <span aria-hidden="true" className="opacity-0">sense</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center transition-opacity duration-150 group-hover:opacity-0"
                style={{ color: "#ffffff" }}
              >
                ?
              </span>
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-100"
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
          className="rounded-3xl px-8 py-10 md:px-14 md:py-12 lg:px-16 lg:py-14"
          style={{ backgroundColor: BLUE }}
        >
          <h2 className="font-sans text-5xl font-black leading-[0.9] tracking-tight text-white md:text-6xl lg:text-7xl">
            LET'S WORK<br />
            <span style={{ color: YELLOW }}>TOGETHER!</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
            Ready to bring your creative vision to life? Let's collaborate and create something amazing.
          </p>
          <div className="mt-6 h-px w-full bg-white/40" />
          <a
            href="mailto:hello@nisha.design"
            className="mt-5 inline-block rounded-full px-8 py-3.5 text-base font-semibold"
            style={{ backgroundColor: YELLOW, color: "#000" }}
          >
            Get in Touch
          </a>
        </section>
      </div>
    </main>
  );
}

function HeroMorph() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setP(total > 0 ? scrolled / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
      ref={wrapperRef}
      id="top"
      aria-label="Portfolio"
      style={{ height: "300vh" }}
      className="relative"
    >
      <div className="sticky top-4 md:top-6">
        <div
          className="relative overflow-hidden rounded-[28px] border-2 bg-white md:rounded-[44px]"
          style={{ borderColor: BLUE }}
        >
          <div className="relative w-full" style={{ aspectRatio: "1920 / 898" }}>
            {/* Floor gradient — fades in */}
            <img
              src={categoryFloor}
              alt=""
              aria-hidden
              className="absolute inset-x-0 bottom-0 z-0 w-full select-none"
              style={{ opacity: m }}
              draggable={false}
            />

            {/* PORTFOLIO text — fades from bold to faded */}
            <img
              src={portfolioText}
              alt="Portfolio"
              className="absolute z-10 select-none object-contain"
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
                width: "10.8%",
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
              className="absolute z-10 select-none object-contain"
              style={{
                left: "31.1%",
                top: "28.3%",
                width: "10.9%",
                height: "auto",
                opacity: m * 0.22,
              }}
              draggable={false}
            />

            {/* Yellow shoulder block — shifts position & fades down */}
            <span
              aria-hidden
              className="absolute z-10"
              style={{
                backgroundColor: YELLOW,
                left: `${53 + (58.8 - 53) * m}%`,
                top: `${62 + (60.1 - 62) * m}%`,
                width: `${22.7 + (16.9 - 22.7) * m}%`,
                height: `${22 + (21.5 - 22) * m}%`,
                opacity: 1 - m * 0.72,
              }}
            />

            {/* Character 1 — fades out */}
            <img
              src={character}
              alt="Illustration of Nisha"
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "90%", width: "auto", opacity: 1 - m }}
            />
            {/* Character 2 — fades in */}
            <img
              src={categoryCharacter}
              alt=""
              aria-hidden
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "97.6%", width: "auto", opacity: m }}
            />

            {/* Four category buttons — staggered reveal */}
            {buttons.map((item, i) => {
              const bp = btnProgress(i);
              return (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="absolute z-30 block transition-transform hover:-translate-y-1 hover:drop-shadow-xl"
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
      style={{ height: `calc(min(72vh, 560px) + ${extra}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex items-start" style={{ height: "min(72vh, 560px)" }}>
        <div
          ref={boxRef}
          className="relative w-full overflow-hidden rounded-[44px] border-2 bg-white"
          style={{ borderColor: BLUE, height: "min(72vh, 560px)" }}
        >
          <div
            ref={trackRef}
            className="flex h-full items-center gap-16 px-12 will-change-transform md:gap-24 md:px-20"
            style={{
              width: "max-content",
              transform: `translate3d(${translateX}px, 0, 0)`,
            }}
          >
            <h2
              className="shrink-0 text-[12vw] font-black leading-[0.85] tracking-tight md:text-[8vw]"
              style={{ color: BLUE }}
            >
              THE<br />PROCESS
            </h2>
            {PROCESS_STEPS.map((s) => (
              <article key={s.n} className="shrink-0" style={{ width: "min(360px, 26vw)" }}>
                <p className="text-base font-bold" style={{ color: BLUE }}>{s.n}</p>
                <h3 className="mt-3 text-3xl font-black leading-[1.05] md:text-4xl" style={{ color: BLUE }}>
                  {s.t}
                </h3>
                <p className="mt-5 text-[13px] font-semibold leading-relaxed" style={{ color: BLUE }}>
                  {s.b}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WORK_ITEMS = [
  { n: "01", name: "OICHII", desc: "Brand  & Visual\nExperience Design", img: workOichii.url, hasBakedText: false, bg: "#3a1a14" },
  { n: "02", name: "VANIJYA", desc: "Editorial &\nMarketing Design", img: workVanijya.url, hasBakedText: false, bg: "#1e3a5f" },
  { n: "03", name: "ARISTA VAULT", desc: "Social Media &\nCommunication Design", img: workArista.url, hasBakedText: false, bg: "#0f2a4a" },
  { n: "04", name: "MAAVATAR", desc: "Brand, Marketing &\nVisual Design", img: workMaavatar.url, hasBakedText: false, bg: "#0a1530" },
];

function SelectWork() {
  const [active, setActive] = useState(0);
  return (
    <section id="work" aria-label="Select Work" className="w-full">
      <div className="overflow-hidden rounded-2xl border-2" style={{ borderColor: BLUE, backgroundColor: "#ffffff" }}>
        <div className="flex items-center justify-center py-5 md:py-6" style={{ backgroundColor: BLUE }}>
          <h2 className="text-3xl font-bold tracking-tight md:text-[44px]" style={{ color: "#ffffff", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", fontWeight: 700, letterSpacing: "-0.01em" }}>
            Select Work
          </h2>
        </div>
        <div className="flex w-full gap-4 px-6 py-10 md:gap-5 md:px-10 md:py-14" style={{ height: "min(62vh, 560px)" }}>

        {WORK_ITEMS.map((item, i) => {
          const isActive = active === i;
          return (
            <button
              key={item.n}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={`${item.n} ${item.name}`}
              className="group relative overflow-hidden rounded-full border-2 transition-[flex-grow,border-radius] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] focus:outline-none"
              style={{
                borderColor: BLUE,
                flexGrow: isActive ? 6 : 1,
                flexBasis: 0,
                borderRadius: isActive ? 40 : 9999,
                backgroundColor: isActive ? item.bg : "#ffffff",
              }}
            >
              {/* Image background — only where the artwork already belongs */}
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

              {/* Inactive content (pill) — hidden when active */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center transition-opacity duration-500"
                style={{ opacity: isActive ? 0 : 1, color: BLUE, pointerEvents: isActive ? "none" : "auto", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
              >
                <span style={{ fontSize: "clamp(2rem, 3.4vw, 2.75rem)", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}>{item.n}</span>
                <span className="mt-5 whitespace-pre-line" style={{ fontSize: "clamp(0.8rem, 0.95vw, 0.95rem)", fontWeight: 700, lineHeight: 1.25, letterSpacing: "0.005em" }}>
                  {item.desc}
                </span>
              </div>


              {/* Active content — only when artwork doesn't have baked text */}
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
                    className="mt-3 font-black"
                    style={{
                      color: "#FFEF28",
                      fontSize: "clamp(1.5rem, 3.2vw, 2.25rem)",
                      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                      fontWeight: 900,
                      letterSpacing: "0.02em",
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
          style={{ width: "clamp(100px, 18vw, 260px)", borderRight: "2px solid rgba(255,255,255,0.85)" }}
        >
          <span
            className="whitespace-nowrap text-[clamp(3rem,7vw,7rem)]"
            style={{
              color: "#ffffff",
              fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif",
              fontWeight: 800,
              letterSpacing: "-0.03em",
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
                  className="flex w-full items-baseline gap-3 md:gap-5 px-6 md:px-12 py-7 md:py-10 text-left"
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
                    style={{ fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1, fontSize: "clamp(1.75rem, 3.4vw, 3rem)" }}
                  >
                    {s.t}
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-6 md:px-12 pb-8 md:pb-10 -mt-2">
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

function AboutSection() {
  const words = ["Conceptualize", "Illustrate", "Direct", "Visualize", "Retouch"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      aria-label="About Nisha"
      className="w-full rounded-3xl border border-gray-200 bg-white px-6 py-8 md:px-12 md:py-12 lg:px-16 lg:py-14"
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        {/* LEFT COLUMN */}
        <div className="flex-1">
          <h2
            className="text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.5rem]"
            style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
          >
            Hi, I'm Nisha.
          </h2>

          <p
            className="mt-4 text-2xl font-bold leading-[1.1] tracking-tight md:text-3xl lg:text-4xl"
            style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
          >
            I{" "}
            <span
              className="inline-block min-w-[160px] md:min-w-[200px]"
              style={{ color: "#9ca3af" }}
            >
              {words[wordIndex]}
            </span>
          </p>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
          >
            A passionate visual designer specializing in brand identity, marketing materials, and digital experiences.
            With a keen eye for detail and a love for bold typography, I craft visuals that tell stories and leave lasting impressions.
          </p>

          <div className="mt-10">
            <h3
              className="text-xl font-bold tracking-tight md:text-2xl"
              style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
            >
              Experience
            </h3>
            <div className="mt-5 space-y-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-semibold" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Publicis Sapient</span>
                  <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Jan 2026 – Feb 2026</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-gray-600" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                  Managed website product listings and fashion merchandising visuals, producing content aligned with brand positioning and conversion goals.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-semibold" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>MaAvatar</span>
                  <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Apr 2023 – Dec 2025</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-gray-600" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                  Managed website product listings and fashion merchandising visuals, producing content aligned with brand positioning and conversion goals.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-semibold" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Aakhya India</span>
                  <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Mar 2023 – Oct 2024</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-gray-600" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                  Designed graphics and communication materials for government organizations (G20, WAPCOS, MSME, NSDC, Department of Commerce & Industry).
                </p>
              </div>
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-semibold" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Arista Vault</span>
                    <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Nov 2021 – Feb 2023</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                    Led design team to deliver branding and marketing assets and brand manuals; designed high-impact visuals for social media, brochures and collateral.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-semibold" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Andaaz Fashion</span>
                    <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>Feb 2021 – Oct 2021</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                    Led creative team for branding, marketing campaigns, and community content; created vectors, infographics, social media publications, and community posts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:w-[380px] xl:w-[420px]">
          <h3
            className="text-xl font-bold tracking-tight md:text-2xl"
            style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
          >
            About Me
          </h3>
          <p
            className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base"
            style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
          >
            I'm Nisha, a visual designer driven by curiosity and creativity. I thrive on transforming ideas into compelling visuals that resonate with audiences. Whether it's building a brand from scratch or refining an existing identity, I bring dedication and fresh perspective to every project.
          </p>

          <div className="mt-10">
            <h3
              className="text-xl font-bold tracking-tight md:text-2xl"
              style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}
            >
              Skills
            </h3>
            <div className="mt-5 space-y-3">
              {[
                { label: "Branding & Visual Design", pct: 95 },
                { label: "UX / UI Design", pct: 90 },
                { label: "Illustration & Infographics", pct: 88 },
                { label: "Social Media & Motion", pct: 85 },
                { label: "Photography & Retouching", pct: 82 },
              ].map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium" style={{ color: INK, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                      {skill.label}
                    </span>
                    <span className="text-xs font-semibold text-gray-500" style={{ fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif" }}>
                      {skill.pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-gray-100">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${skill.pct}%`, backgroundColor: BLUE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


