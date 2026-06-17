import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import heroImg from "@/assets/vanijya-hero.png.asset.json";
import g20Intro from "@/assets/vanijya-g20-intro.png.asset.json";
import detailsImg from "@/assets/vanijya-details.png.asset.json";
import socialHeading from "@/assets/vanijya-social-heading.png.asset.json";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";

export const Route = createFileRoute("/vanijya")({
  head: () => ({
    meta: [
      { title: "Vanijya — Ministry of Commerce and Industry | Nisha" },
      { name: "description", content: "Editorial and marketing design for Vanijya, Ministry of Commerce and Industry." },
      { property: "og:title", content: "Vanijya — Ministry of Commerce and Industry | Nisha" },
      { property: "og:description", content: "Editorial and marketing design for Vanijya, Ministry of Commerce and Industry." },
    ],
  }),
  component: VanijyaPage,
});

function VanijyaPage() {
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

        {/* HERO IMAGE */}
        <section className="w-full">
          <div className="overflow-hidden rounded-2xl bg-[#ededed]">
            <img
              src={heroImg.url}
              alt="Vanijya newsletter — International Trade News, Edition 1"
              className="block h-auto w-full"
            />
          </div>
        </section>

        {/* G20 INTRO */}
        <section className="w-full pt-8 md:pt-12">
          <img
            src={g20Intro.url}
            alt="G20 India 2023 — role description at the Ministry of Commerce and Industry"
            className="block h-auto w-full"
          />
        </section>

        {/* PROJECT DETAILS */}
        <section className="w-full pt-8 md:pt-12">
          <img
            src={detailsImg.url}
            alt="The Challenge, The Outcome, Delivered, Year"
            className="block h-auto w-full"
          />
        </section>

        {/* SOCIAL MEDIA HEADING */}
        <section className="w-full pt-8 md:pt-12">
          <img
            src={socialHeading.url}
            alt="Social Media"
            className="block h-auto w-auto max-w-[260px] md:max-w-[340px]"
          />
        </section>
      </div>
    </main>
  );
}
