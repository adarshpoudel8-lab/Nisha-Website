import { createFileRoute } from "@tanstack/react-router";
import character from "@/assets/nisha-character-local.png";
import photo from "@/assets/nisha-photo.jpg";
import logo from "@/assets/nisha-logo.png.asset.json";
import portfolioText from "@/assets/portfolio-text-local.png";
import categoryCharacter from "@/assets/side-profile-art-2.png.asset.json";
import categoryFloor from "@/assets/category-gradient-floor.png.asset.json";
import categoryYear from "@/assets/category-year-2025.png.asset.json";
import categoryMenu from "@/assets/category-menu.png.asset.json";
import categoryBrand from "@/assets/category-brand.png.asset.json";
import categorySocial from "@/assets/category-social.png.asset.json";
import categoryPhotography from "@/assets/category-photography.png.asset.json";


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
              src={categoryFloor.url}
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
              src={categoryYear.url}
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
              src={categoryCharacter.url}
              alt="Illustration of Nisha"
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 object-contain"
              style={{ height: "97.6%", width: "auto" }}
            />

            {/* Four category buttons */}
            {[
              { label: "Menu", src: categoryMenu.url, left: "5.8%" },
              { label: "Brand Book", src: categoryBrand.url, left: "29.4%" },
              { label: "Social Media", src: categorySocial.url, left: "53%" },
              { label: "Photography", src: categoryPhotography.url, left: "76.6%" },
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



        {/* ABOUT */}
        <section
          id="about"
          className="rounded-3xl border-2 p-6 md:p-10"
          style={{ borderColor: BLUE }}
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-black md:text-5xl" style={{ color: BLUE }}>
                Hi, I'm Nisha.
              </h2>
              <p className="mt-1 text-4xl font-black md:text-5xl">
                <span style={{ color: BLUE }}>|</span>{" "}
                <span style={{ color: "#cfd6e6" }}>Conceptualize</span>
              </p>
            </div>
            <div
              className="rounded-xl p-5 text-sm leading-relaxed"
              style={{ backgroundColor: YELLOW, color: INK }}
            >
              <h3 className="mb-2 text-base font-extrabold" style={{ color: BLUE }}>
                About me
              </h3>
              <p>
                I'm a visual designer with five years of experience in branding,
                digital communication, and user-centered design. Driven by a love
                of bold type, expressive color, and considered detail, I help
                small studios and ambitious teams turn ideas into identity
                systems that feel honest, useful, and unmistakably theirs.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_0.8fr_1fr]">
            <div className="rounded-xl border-2 p-5" style={{ borderColor: BLUE }}>
              <h3 className="mb-4 inline-block rounded px-3 py-1 text-sm font-extrabold text-white" style={{ backgroundColor: BLUE }}>
                EXPERIENCE
              </h3>
              <ol className="relative space-y-5 border-l-2 pl-5" style={{ borderColor: BLUE }}>
                {[
                  { date: "Sep 2023 — Present", role: "Visual Designer", org: "Portfolio", body: "Leading brand systems and campaign work for small studios." },
                  { date: "Apr 2022 — Aug 2023", role: "Senior Designer", org: "Makerise", body: "Owned visual identity, packaging, and editorial layouts." },
                  { date: "Jan 2021 — Mar 2022", role: "Design Consultant", org: "Indigo Media", body: "Shipped social systems and rebrands for early-stage clients." },
                  { date: "Jun 2019 — Dec 2020", role: "Asst. Creative Manager", org: "Adobe Studio", body: "Supported creative direction across print and digital." },
                  { date: "May 2018 — May 2019", role: "Creative Designer", org: "Indigo Medium", body: "Built marketing assets and first-pass identity work." },
                ].map((e) => (
                  <li key={e.role + e.date} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full" style={{ backgroundColor: BLUE }} />
                    <p className="text-xs font-bold" style={{ color: BLUE }}>{e.date}</p>
                    <p className="mt-1 inline-block rounded px-2 py-0.5 text-xs font-bold text-white" style={{ backgroundColor: BLUE }}>{e.role}</p>
                    <p className="mt-1 text-xs font-semibold">{e.org}</p>
                    <p className="text-xs leading-relaxed text-slate-600">{e.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="overflow-hidden rounded-xl">
              <img src={photo} alt="Photo of Nisha" width={640} height={640} loading="lazy" className="h-full w-full object-cover" />
            </div>

            <div className="rounded-xl border-2 p-5" style={{ borderColor: BLUE }}>
              <h3 className="mb-3 inline-block rounded px-3 py-1 text-sm font-extrabold text-white" style={{ backgroundColor: BLUE }}>
                SKILLS
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <p className="font-extrabold" style={{ color: BLUE }}>Core Skills</p>
                  <p className="leading-relaxed">Brand identity, visual systems, typography, editorial layout, art direction, packaging, motion basics, design systems.</p>
                </div>
                <div>
                  <p className="font-extrabold" style={{ color: BLUE }}>Tools</p>
                  <p className="leading-relaxed">Figma, Adobe CC (Ai, Ps, Id), After Effects, Webflow, Notion.</p>
                </div>
                <div>
                  <p className="font-extrabold" style={{ color: BLUE }}>Soft Skills</p>
                  <p className="leading-relaxed">Workshop facilitation, client communication, async writing, mentoring junior designers.</p>
                </div>
              </div>
            </div>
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
