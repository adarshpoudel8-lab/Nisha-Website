import { createFileRoute } from "@tanstack/react-router";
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
import aboutNisha from "@/assets/hi-i-m-nisha.-i.png.asset.json";
import aboutConcept from "@/assets/conceptualize.png.asset.json";
import aboutMe from "@/assets/about-me.png.asset.json";
import aboutExp from "@/assets/exp.png.asset.json";
import aboutPhoto from "@/assets/photo.png.asset.json";
import aboutSkills from "@/assets/skills.png.asset.json";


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



        {/* ABOUT — image composition */}
        <section id="about" aria-label="About Nisha" className="w-full">
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: "1920 / 1024" }}
          >
            {/* Top-left: Hi I'm Nisha */}
            <img
              src={aboutNisha.url}
              alt="Hi, I'm Nisha. I"
              className="absolute"
              style={{ left: "3%", top: "6%", width: "48%" }}
            />
            {/* Conceptualize faded */}
            <img
              src={aboutConcept.url}
              alt="Conceptualize"
              className="absolute"
              style={{ left: "10.5%", top: "20%", width: "46%" }}
            />
            {/* Top-right: About me */}
            <img
              src={aboutMe.url}
              alt="About me — Innovative Visual Designer with 5+ years of experience"
              className="absolute"
              style={{ right: "2%", top: "4%", width: "44%" }}
            />
            {/* Bottom-left: Experience */}
            <img
              src={aboutExp.url}
              alt="Experience timeline"
              className="absolute"
              style={{ left: "2%", top: "42%", width: "56%" }}
            />
            {/* Bottom-center: Photo */}
            <img
              src={aboutPhoto.url}
              alt="Portrait of Nisha"
              className="absolute"
              style={{ left: "60%", top: "47%", width: "20%" }}
            />
            {/* Bottom-right: Skills */}
            <img
              src={aboutSkills.url}
              alt="Skills — Core and soft skills"
              className="absolute"
              style={{ right: "2%", top: "55%", width: "20%" }}
            />
          </div>
        </section>


        {/* SELECT WORK */}
        <section id="work" className="rounded-3xl border-2 p-6 md:p-10" style={{ borderColor: BLUE }}>
          <h2 className="mb-10 rounded-md py-3 text-center text-2xl font-extrabold text-white md:text-3xl" style={{ backgroundColor: BLUE }}>
            Select Work
          </h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              { n: "01", title: "Brand & Visual Experience Design" },
              { n: "02", title: "Editorial & Marketing Design" },
              { n: "03", title: "Social Media & Communication Design" },
              { n: "04", title: "Brand, Marketing & Visual Design" },
            ].map((w) => (
              <a
                key={w.n}
                href="#"
                className="group flex aspect-[1/2] flex-col items-center justify-between rounded-full border-2 px-3 py-8 transition hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: BLUE, color: BLUE }}
              >
                <span className="text-3xl font-black md:text-4xl">{w.n}</span>
                <span className="px-2 text-center text-[11px] font-extrabold leading-tight md:text-xs">{w.title}</span>
              </a>
            ))}
          </div>
        </section>

        {/* THE PROCESS */}
        <section className="rounded-3xl border-2 p-6 md:p-10" style={{ borderColor: BLUE }}>
          <div className="grid gap-8 md:grid-cols-[1fr_3fr]">
            <h2 className="text-4xl font-black leading-none md:text-6xl" style={{ color: BLUE }}>
              THE<br />PROCESS
            </h2>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { n: "01", t: "Immersion & Intent", b: "Before I dive in, I immerse myself in your world — listening, questioning, and understanding the people I'm designing for. Great design is never decoration; it's clarity with purpose. I sit with the problem and chase the details others miss." },
                { n: "02", t: "Narrative & Direction", b: "Strategy is a sharper kind of empathy. I shape a clear creative direction grounded in research, refining the words, tone, and visual language until every choice carries weight. The goal is honest, generous design — work that earns attention." },
                { n: "03", t: "Design & Refinement", b: "This is where craft shows up. I obsess over spacing, rhythm, typography, hierarchy and contrast, iterating until everything feels effortless. The best work often takes the longest to look easy, and I won't ship until surface matches intent." },
                { n: "04", t: "Craftsmanship & Longevity", b: "I don't believe in handing over work that only looks good in a presentation. The final cut is a kit you can hand off, ship across channels, and grow into. I sweat file structure, fidelity and naming so the work outlives the moment it shipped." },
              ].map((s) => (
                <div key={s.n}>
                  <p className="text-xs font-bold" style={{ color: BLUE }}>{s.n}</p>
                  <h3 className="mt-1 text-xl font-extrabold leading-tight" style={{ color: BLUE }}>{s.t}</h3>
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-600">{s.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="overflow-hidden rounded-3xl" style={{ backgroundColor: BLUE }}>
          <div className="grid grid-cols-[auto_1fr]">
            <div className="flex items-center justify-center px-3 py-8 md:px-6">
              <p
                className="text-3xl font-black italic text-white md:text-5xl"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontFamily: "Georgia, serif" }}
              >
                Services
              </p>
            </div>
            <ul className="divide-y-2 divide-white/70">
              {[
                { n: "01", t: "Strategy" },
                { n: "02", t: "Graphic Designing" },
                { n: "03", t: "Marketing and Content" },
                { n: "04", t: "Brand Development" },
              ].map((s) => (
                <li key={s.n} className="flex items-center gap-3 px-6 py-5 text-white">
                  <span className="text-xs font-bold opacity-80">{s.n}</span>
                  <span className="text-xl font-extrabold md:text-2xl">{s.t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* YELLOW QUOTE */}
        <section
          className="flex min-h-[220px] items-center justify-center rounded-3xl px-6 py-12 text-center md:min-h-[280px]"
          style={{ backgroundColor: YELLOW }}
        >
          <p className="text-2xl font-extrabold md:text-4xl" style={{ color: BLUE }}>
            I design for the moment things start to make
            <span className="ml-2 inline-block">?</span>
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
