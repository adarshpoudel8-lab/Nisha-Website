import { createFileRoute, Link } from "@tanstack/react-router";
import oichiiLightbox from "@/assets/oichii-lightbox.png.asset.json";
import oichiiIntro from "@/assets/oichii-intro.png.asset.json";
import oichiiDetails from "@/assets/oichii-details.png.asset.json";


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
    <main className="min-h-screen bg-white px-4 py-4 md:px-8 md:py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
        {/* NAV */}
        <nav
          className="flex items-center justify-between rounded-full px-6 py-3 md:px-8"
          style={{ backgroundColor: YELLOW, border: `2px solid ${BLUE}` }}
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
              <Link to="/work" className="px-2 py-1 hover:opacity-70">Work</Link>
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

        {/* OICHII Lightbox hero */}
        <section aria-label="Oichii — The Ramen Bar" className="w-full">
          <img
            src={oichiiLightbox.url}
            alt="OICHII — The Ramen Bar lightbox sign"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII intro — logo + process paragraph */}
        <section aria-label="Oichii process" className="w-full py-8 md:py-12">
          <img
            src={oichiiIntro.url}
            alt="OICHII logo with process description: For Oichii The Ramen Bar, I kept chasing one thought — how simple can this get while still feeling like ramen."
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII details — Challenge / Outcome / Delivered / Year */}
        <section
          aria-label="Oichii project details"
          className="w-full py-8 md:py-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 items-start"
          style={{ color: "#0a0a0a" }}
        >
          <div className="md:col-span-3 self-start">
            <h3 className="text-2xl font-bold mb-5">The Challenge</h3>
            <p className="text-base leading-relaxed">
              Creating a brand identity for Oichii that felt simple yet full of character. The goal was to capture the warmth and authenticity of a ramen bar while avoiding overused, cliché Japanese visuals. It needed to feel inviting, modern, and memorable across everything— from the logo to the in-store elements.
            </p>
          </div>
          <div className="md:col-span-3 self-start">
            <h3 className="text-2xl font-bold mb-5">The Outcome</h3>
            <p className="text-base leading-relaxed">
              A cohesive and distinctive brand system that brings Oichii to life. From a minimal yet expressive logo to playful, self-made illustrations, every element works together to create a warm and recognizable identity. The brand feels balanced—rooted in Japanese inspiration but interpreted in a fresh, contemporary way.
            </p>
          </div>
          <div className="md:col-span-4 self-start">
            <h3 className="text-2xl font-bold mb-5">Delivered</h3>
            <ul className="text-base leading-relaxed space-y-1">
              <li>Logo Design</li>
              <li>Menu Design</li>
              <li>Custom Illustrations</li>
              <li>“Make Your Own Ramen” Pamphlet</li>
              <li>Packaging Design</li>
              <li>Japanese Hanging Flag</li>
              <li>Loyalty Card</li>
              <li>Canvas &amp; In-store Graphics</li>
            </ul>
          </div>
          <div className="md:col-span-2 self-start">
            <h3 className="text-2xl font-bold mb-5">Year</h3>
            <p className="text-base leading-relaxed">2026</p>
          </div>
        </section>

      </div>
    </main>

  );
}
