import { createFileRoute, Link } from "@tanstack/react-router";
import oichiiCaseStudy from "@/assets/oichii-brand-case-study.png.asset.json";
import workOichii from "@/assets/oichii-menu.png.asset.json";
import workVanijya from "@/assets/work-vanijya.svg.asset.json";
import workArista from "@/assets/work-arista-clean.svg.asset.json";
import workMaavatar from "@/assets/work-maavatar-clean.svg.asset.json";
import logo from "@/assets/nisha-logo.png.asset.json";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";
const INK = "#0a1f5c";

const PROJECTS = [
  { id: "oichii", name: "OICHII", desc: "Brand & Visual Experience Design", img: workOichii.url, bg: "#3a1a14" },
  { id: "vanijya", name: "VANIJYA", desc: "Editorial & Marketing Design", img: workVanijya.url, bg: "#1e3a5f" },
  { id: "arista", name: "ARISTA VAULT", desc: "Social Media & Communication Design", img: workArista.url, bg: "#0f2a4a" },
  { id: "maavatar", name: "MAAVATAR", desc: "Brand, Marketing & Visual Design", img: workMaavatar.url, bg: "#0a1530" },
];

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Nisha | Portfolio 2025" },
      { name: "description", content: "Selected brand, visual, and experience design work by Nisha." },
      { property: "og:title", content: "Work — Nisha | Portfolio 2025" },
      { property: "og:description", content: "Selected brand, visual, and experience design work by Nisha." },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* NAV */}
      <div className="px-4 pt-4 md:px-8 md:pt-6">
        <div className="mx-auto max-w-[1400px]">
          <nav
            className="flex items-center justify-between rounded-full px-6 py-3 md:px-8"
            style={{ backgroundColor: YELLOW }}
          >
            <Link to="/" className="flex items-center" aria-label="Nisha — Home">
              <img src={logo.url} alt="Nisha logo" className="h-10 w-auto md:h-12" />
            </Link>
            <ul
              className="flex items-center gap-4 text-base font-medium md:gap-10"
              style={{ color: "#111" }}
            >
              <li>
                <Link to="/" className="px-2 py-1 hover:opacity-70">About</Link>
              </li>
              <li>
                <span className="px-2 py-1" style={{ fontWeight: 700 }}>Work</span>
              </li>
              <li>
                <Link
                  to="/"
                  hash="contact"
                  className="rounded-full px-6 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: BLUE }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* PAGE HEADER */}
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="mt-10 md:mt-14">
          <h1
            className="text-5xl font-black leading-[0.9] tracking-tight md:text-7xl lg:text-8xl"
            style={{ color: BLUE, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}
          >
            SELECT<br />WORK
          </h1>
        </div>
      </div>

      {/* OICHII CASE STUDY — full case study image */}
      <section className="mx-auto mt-10 max-w-[1400px] px-4 pb-16 md:mt-14 md:px-8 md:pb-24">
        <div
          className="overflow-hidden rounded-[28px] border-2 md:rounded-[44px]"
          style={{ borderColor: BLUE }}
        >
          <img
            src={oichiiCaseStudy.url}
            alt="Oichii Brand Case Study — Logo, strategy, sketches, color palette, menu design, pamphlet, social media, flag design, loyalty card, and packaging sticker"
            className="block w-full h-auto"
            loading="lazy"
          />
        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="mx-auto max-w-[1400px] px-4 pb-20 md:px-8 md:pb-28">
        <h2
          className="mb-8 text-2xl font-bold md:mb-12 md:text-3xl"
          style={{ color: BLUE, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif", fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          More Projects
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border-2 transition-transform hover:-translate-y-1"
              style={{ borderColor: BLUE }}
            >
              <div
                className="flex items-center justify-center p-8 md:p-10"
                style={{ backgroundColor: project.bg }}
              >
                <img
                  src={project.img}
                  alt={project.name}
                  className="max-h-40 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3
                  className="text-lg font-bold md:text-xl"
                  style={{ color: BLUE, fontFamily: "'Manrope', 'Helvetica Neue', Arial, sans-serif", fontWeight: 700 }}
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium leading-snug" style={{ color: INK, opacity: 0.7 }}>
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
