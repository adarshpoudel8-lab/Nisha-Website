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

        {/* HERO */}
        <section
          id="top"
          className="relative overflow-hidden rounded-[28px] border-2 bg-white"
          style={{ borderColor: BLUE }}
        >
          <div className="relative w-full" style={{ aspectRatio: "1376 / 625" }}>
            {/* Exact PORT FOLIO artwork — behind character */}
            <img
              src={portfolioText}
              alt="Portfolio"
              className="absolute z-0 select-none object-contain"
              style={{ left: "14.9%", top: "39%", width: "76.5%", height: "auto" }}
              draggable={false}
            />

            {/* Yellow rectangle behind character's right shoulder */}
            <span
              aria-hidden
              className="absolute z-10"
              style={{
                backgroundColor: YELLOW,
                left: "53%",
                top: "62%",
                width: "22.7%",
                height: "22%",
              }}
            />

            {/* 2025 yellow tag — left of face */}
            <span
              className="absolute z-10 flex items-center justify-center font-extrabold leading-none"
              style={{
                backgroundColor: YELLOW,
                color: BLUE,
                left: "31.1%",
                top: "29.1%",
                width: "10.7%",
                height: "7%",
                fontSize: "clamp(18px, 2.4vw, 34px)",
              }}
            >
              2025
            </span>

            {/* Character illustration on top */}
            <img
              src={character}
              alt="Illustration of Nisha"
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "90%", width: "auto" }}
            />
          </div>
        </section>

        {/* HERO 2 — categories card */}
        <section
          className="relative overflow-hidden rounded-[30px] border-2 bg-white md:rounded-[44px]"
          style={{ borderColor: BLUE }}
        >
          <div className="relative w-full" style={{ aspectRatio: "1920 / 898" }}>
            <img
              src={categoryFloor}
              alt=""
              aria-hidden
              className="absolute inset-x-0 bottom-0 z-0 w-full select-none"
              draggable={false}
            />

            {/* PORTFOLIO faded text */}
            <img
              src={portfolioText}
              alt=""
              aria-hidden
              className="absolute z-10 select-none object-contain"
              style={{ left: "14.9%", top: "38%", width: "76.5%", height: "auto", opacity: 0.14 }}
              draggable={false}
            />

            {/* 2025 tag */}
            <img
              src={categoryYear}
              alt=""
              aria-hidden
              className="absolute z-10 select-none object-contain"
              style={{ left: "31.1%", top: "28.3%", width: "10.9%", height: "auto", opacity: 0.22 }}
              draggable={false}
            />

            <span
              aria-hidden
              className="absolute z-10"
              style={{
                backgroundColor: YELLOW,
                left: "58.8%",
                top: "60.1%",
                width: "16.9%",
                height: "21.5%",
                opacity: 0.28,
              }}
            />

            {/* Character centered */}
            <img
              src={categoryCharacter}
              alt="Illustration of Nisha"
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "97.6%", width: "auto" }}
            />

            {/* Four category buttons */}
            {[
              { label: "Menu", src: categoryMenu, left: "5.8%" },
              { label: "Brand Book", src: categoryBrand, left: "29.4%" },
              { label: "Social Media", src: categorySocial, left: "53%" },
              { label: "Photography", src: categoryPhotography, left: "76.6%" },
            ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="absolute z-30 block transition hover:-translate-y-1 hover:drop-shadow-xl"
                  style={{ left: item.left, top: "59.5%", width: "17.45%" }}
                >
                  <img src={item.src} alt="" aria-hidden className="w-full select-none" draggable={false} />
                </a>
              ))}

          </div>
        </section>



        {/* ABOUT — exact frame */}
        <section id="about" aria-label="About Nisha" className="w-full">
          <img
            src={aboutFrame}
            alt="Hi, I'm Nisha — About, Experience and Skills"
            className="block w-full h-auto"
          />
        </section>




        {/* SELECT WORK — exact frame */}
        <section id="work" aria-label="Select Work" className="w-full">
          <img
            src={selectWorkFrame}
            alt="Select Work — Brand & Visual Experience, Editorial & Marketing, Social Media & Communication, Brand Marketing & Visual Design"
            className="block w-full h-auto"
          />
        </section>


        {/* THE PROCESS — pinned horizontal scroll */}
        <ProcessSection />


        {/* SERVICES — exact frame */}
        <section id="services" aria-label="Services" className="w-full">
          <img
            src={servicesFrame}
            alt="Services — Strategy, Graphic Designing, Marketing and Content, Brand Development"
            className="block w-full h-auto"
          />
        </section>

        {/* YELLOW QUOTE — hover ? to reveal "sense" */}
        <section
          aria-label="I design for the moment things start to make sense"
          className="flex min-h-[320px] items-center justify-center rounded-3xl px-6 py-16 text-center md:min-h-[480px]"
          style={{ backgroundColor: YELLOW }}
        >
          <p
            className="font-extrabold leading-tight text-3xl md:text-5xl lg:text-6xl"
            style={{ color: BLUE }}
          >
            I design for the moment<br />
            things start to make{" "}
            <span className="group relative inline-block cursor-default align-baseline">
              {/* Invisible width-setter so container always fits "sense" */}
              <span aria-hidden="true" className="opacity-0" style={{ color: BLUE }}>
                sense
              </span>
              {/* Visible ? centered in the same footprint */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center transition-opacity duration-150 group-hover:opacity-0"
                style={{ color: "#ffffff" }}
              >
                ?
              </span>
              {/* Visible sense on hover */}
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
          className="rounded-3xl px-8 py-12 md:px-12 md:py-16"
          style={{ backgroundColor: BLUE }}
        >
          <h2 className="text-5xl font-black leading-none text-white md:text-7xl">
            LET'S WORK<br />
            <span style={{ color: YELLOW }}>TOGETHER!</span>
          </h2>
          <p className="mt-6 max-w-md text-sm text-white/80">
            Ready to bring your creative vision to life? Let's collaborate and create something amazing.
          </p>
          <a
            href="mailto:hello@nisha.design"
            className="mt-8 inline-block rounded-full px-6 py-2 text-sm font-extrabold"
            style={{ backgroundColor: YELLOW, color: BLUE }}
          >
            Get in Touch
          </a>
        </section>
      </div>
    </main>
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
