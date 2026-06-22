import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import walletBot from "@/assets/maavatar-wallet-bot.png.asset.json";
import brandGuide from "@/assets/maavatar-brand-guide.png.asset.json";
import arrowLeft from "@/assets/maavatar-arrow-left.png.asset.json";
import arrowRight from "@/assets/maavatar-arrow-right.png.asset.json";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";

export const Route = createFileRoute("/maavatar")({
  head: () => ({
    meta: [
      { title: "MaAvatar — AI Avatar & Wallet Bot | Visual Design by Nisha" },
      { name: "description", content: "Brand, marketing, and visual design for MaAvatar. Social media, character design, carousels, and merchandise design by Nisha." },
      { property: "og:title", content: "MaAvatar — AI Avatar & Wallet Bot | Visual Design by Nisha" },
      { property: "og:description", content: "Brand, marketing, and visual design for MaAvatar. Social media, character design, carousels, and merchandise design by Nisha." },
      { property: "og:url", content: "https://pixel-to-page-express.lovable.app/maavatar" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-to-page-express.lovable.app/maavatar" },
    ],
  }),
  component: MaAvatarPage,
});

function MaAvatarPage() {
  return (
    <main className="min-h-screen bg-black px-2 py-2 sm:px-4 sm:py-4 md:px-8 md:py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 sm:gap-6">
        {/* NAV */}
        <nav
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-full px-3 py-2 sm:flex sm:justify-between sm:px-6 sm:py-3 md:px-8"
          style={{ backgroundColor: YELLOW, border: `2px solid ${BLUE}` }}
        >
          <Link to="/" className="flex min-w-0 items-center" aria-label="Nisha — Home">
            <img src={logo.url} alt="Nisha logo" className="h-7 w-auto shrink-0 sm:h-10 md:h-12" />
          </Link>
          <ul
            className="flex min-w-0 items-center justify-end gap-1 text-[13px] font-medium sm:gap-4 sm:text-base md:gap-10"
            style={{ color: "#111" }}
          >
            <li>
              <Link to="/" className="px-1 py-1 hover:opacity-70 hover:text-[#1352ec] sm:px-2">About</Link>
            </li>
            <li>
              <Link to="/work" className="px-1 py-1 hover:opacity-70 hover:text-[#1352ec] sm:px-2">Work</Link>
            </li>
            <li>
              <Link
                to="/"
                hash="contact"
                className="rounded-full px-3 py-1.5 font-medium text-white transition-opacity hover:opacity-90 hover:text-black sm:px-6 sm:py-2.5"
                style={{ backgroundColor: BLUE }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* What is Wallet Bot? */}
        <section aria-label="What is Wallet Bot" className="w-full pt-24 pb-8 md:pt-40 md:pb-12">
          <img
            src={walletBot.url}
            alt="What is Wallet Bot? Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected."
            className="block w-full h-auto"
          />
        </section>

        {/* Brand Guide carousel card */}
        <section aria-label="MaAvatar Brand Guide" className="w-full pb-12 md:pb-20">
          <div
            className="relative w-full rounded-[28px] md:rounded-[40px] px-6 py-10 sm:px-10 sm:py-14 md:px-20 md:py-24"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            {/* Left arrow */}
            <button
              type="button"
              aria-label="Previous"
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-10"
            >
              <img src={arrowLeft.url} alt="" className="block h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
            </button>

            {/* Brand Guide card */}
            <img
              src={brandGuide.url}
              alt="MaAvatar Brand Guide 2024 — Redefining Companionship Virtually"
              className="block w-full h-auto rounded-2xl md:rounded-3xl"
            />

            {/* Right arrow */}
            <button
              type="button"
              aria-label="Next"
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-10"
            >
              <img src={arrowRight.url} alt="" className="block h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
            </button>
          </div>
        </section>

      </div>
    </main>
  );
}
