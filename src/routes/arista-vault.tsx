import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import heroImg from "@/assets/arista-hero.png.asset.json";
import walletBotImg from "@/assets/arista-wallet-bot.png.asset.json";
import detailsImg from "@/assets/arista-details.png.asset.json";
import socialImg from "@/assets/arista-social-media.png.asset.json";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";

export const Route = createFileRoute("/arista-vault")({
  head: () => ({
    meta: [
      { title: "Arista Vault — Nisha | Portfolio 2025" },
      { name: "description", content: "Social media and communication design for Arista Vault." },
      { property: "og:title", content: "Arista Vault — Nisha | Portfolio 2025" },
      { property: "og:description", content: "Social media and communication design for Arista Vault." },
    ],
  }),
  component: AristaVaultPage,
});

function AristaVaultPage() {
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

        {/* HERO */}
        <section aria-label="Arista Vault hero" className="w-full">
          <img
            src={heroImg.url}
            alt="Arista Vault — leather wallet on Arduino board surrounded by electronic components"
            className="w-full rounded-2xl object-cover"
          />
        </section>

        {/* WHAT IS WALLET BOT */}
        <section aria-label="What is Wallet Bot" className="w-full py-8 md:py-12">
          <img
            src={walletBotImg.url}
            alt="What is Wallet Bot? Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected."
            className="w-full object-contain"
          />
        </section>

        {/* DETAILS — Challenge / Outcome / Delivered / Year */}
        <section aria-label="Project details" className="w-full pb-8">
          <img
            src={detailsImg.url}
            alt="The Challenge, The Outcome, Delivered, Year — 2021"
            className="w-full object-contain"
          />
        </section>

        {/* SOCIAL MEDIA */}
        <section aria-label="Social Media" className="w-full">
          <img
            src={socialImg.url}
            alt="Social Media — Instagram profile @aristavault: 54 posts, 20.1k followers, India's first smart luggage brand, as seen on Shark Tank India, with a 3x3 feed grid of product photography"
            className="w-full rounded-2xl object-cover"
          />
        </section>
      </div>
    </main>
  );
}
