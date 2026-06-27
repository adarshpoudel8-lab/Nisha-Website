import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import heroImg from "@/assets/arista-hero.png.asset.json";
import walletBotImg from "@/assets/arista-wallet-bot.png.asset.json";
import detailsImg from "@/assets/arista-details.png.asset.json";
import socialImg from "@/assets/arista-social-media.png.asset.json";
import photographyBookImg from "@/assets/arista-photography.png.asset.json";
import manipulationImg from "@/assets/arista-manipulation.png.asset.json";
import { useState } from "react";
import { PhotoAlbumFlipbook } from "@/components/PhotoAlbumFlipbook";
import { aristaAlbumSpreads } from "@/lib/aristaAlbumSpreads";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";

export const Route = createFileRoute("/arista-vault")({
  head: () => ({
    meta: [
      { title: "Arista Vault — Smart Wallet Branding | Visual Design by Nisha" },
      { name: "description", content: "Social media campaigns, product photography, and visual branding for Arista Vault, India's first smart luggage brand. Creative direction by Nisha." },
      { property: "og:title", content: "Arista Vault — Smart Wallet Branding | Visual Design by Nisha" },
      { property: "og:description", content: "Social media, product photography, and visual branding for Arista Vault. Creative direction and image manipulation by Nisha." },
      { property: "og:url", content: "https://pixel-to-page-express.lovable.app/arista-vault" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-to-page-express.lovable.app/arista-vault" },
    ],
  }),
  component: AristaVaultPage,
});

function AristaVaultPage() {
  const [albumOpen, setAlbumOpen] = useState(false);
  return (
    <main className="min-h-screen bg-white px-2 py-2 sm:px-4 sm:py-4 md:px-8 md:py-6">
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

        {/* PHOTOGRAPHY */}
        <section aria-label="Photography" className="w-full overflow-hidden rounded-2xl bg-[#1a1a1a] px-4 py-9 sm:px-8 sm:py-12 md:px-16 md:py-20">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-12">
            <div className="text-center text-white md:text-left">
              <h2 className="mb-4 text-[clamp(1.75rem,8vw,3.75rem)] font-bold leading-tight sm:mb-6 md:text-5xl lg:text-6xl">Photography</h2>
              <p className="mx-auto max-w-md text-[13px] leading-[1.6] text-white/90 sm:text-sm md:mx-0 md:text-base">
                This section includes my photography projects, where I showcase the versatility and beauty of smart products in various themes. From the ruggedness of adventure to the sophistication of fashion, this project showcases the timeless appeal of the product through the camera lens. Each image captures the uniqueness and character of leather, showcasing product versatility.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <button
                type="button"
                onClick={() => setAlbumOpen(true)}
                aria-label="Open Arista Vault photography album"
                className="group max-w-md transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <img
                  src={photographyBookImg.url}
                  alt="Arista Vault lifestyle product photography on a beach with models showcasing leather bags and briefcases"
                  className="w-full object-contain shadow-2xl"
                />
              </button>
            </div>
          </div>
        </section>

        {/* IMAGE MANIPULATION */}
        <section aria-label="Image Manipulation" className="w-full overflow-hidden rounded-2xl bg-[#1a1a1a] px-4 pt-9 sm:px-8 sm:pt-12 md:px-16 md:pt-20">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(1.75rem,8vw,3.75rem)] font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Image<br />Manipulation
            </h2>
            <p className="mt-5 text-[13px] leading-[1.6] text-white/80 sm:mt-8 sm:text-sm md:text-base">
              This section includes my photography projects, where I showcase the versatility and beauty of smart products in various themes. From the ruggedness of adventure to the sophistication of fashion, this project showcases the timeless appeal of the product through the camera lens. Each image captures the uniqueness and character of leather, showcasing product versatility.
            </p>
          </div>
          <div className="mt-10 -mx-5 sm:mt-12 sm:-mx-8 md:-mx-16">
            <img
              src={manipulationImg.url}
              alt="Close-up photo manipulation of the Arista Vault wallet revealing a glowing circuit board interior"
              className="w-full object-cover"
            />
          </div>
        </section>

        {/* Credits / Footer */}
        <section aria-label="Credits" className="w-full mt-6" style={{ backgroundColor: "#0060CE" }}>
          <div className="max-w-[1400px] mx-auto px-2 sm:px-4 md:px-8 pt-10 md:pt-20 pb-0">
            <h2 className="font-bold" style={{ color: "#FFE600", fontSize: "clamp(26px, 7vw, 44px)", lineHeight: 1, fontFamily: "'Manrope', sans-serif" }}>
              Credits
            </h2>
            <p
              className="mt-6 md:mt-10 max-w-[760px] font-normal"
              style={{ color: "#ffffff", fontSize: "clamp(14px, 3.7vw, 20px)", lineHeight: 1.55, fontFamily: "'Manrope', sans-serif" }}
            >
              For Arista Vault, I led the creative direction across social media, product photography, and visual branding. The work included designing Instagram campaigns, lifestyle and product shoots, and digital assets that positioned India's first smart luggage brand with a modern, confident identity. From conceptualising the Wallet Bot campaign to crafting image manipulations that merged tech with craft, every piece was built to tell a cohesive story of innovation and heritage.
            </p>
            <p
              className="mt-8 md:mt-12 font-bold tracking-wide"
              style={{ color: "#FFE600", fontSize: "clamp(14px, 2.5vw, 18px)", letterSpacing: "0.05em", fontFamily: "'Manrope', sans-serif" }}
            >
              VIEW ANOTHER PROJECT
            </p>
          </div>

          <div className="max-w-[1400px] mx-auto px-2 sm:px-4 md:px-8 mt-6 md:mt-10 pb-10 md:pb-20">
            {[
              { name: "Oichii-The Ramen Bar", to: "/work", hover: "Brand Identity & Visual Experience Design" },
              { name: "Ministry of Commerce and Industry", to: "/vanijya", hover: "Editorial & Marketing Design" },
              { name: "MaAvatar", to: "/maavatar", hover: "Brand, Marketing & Visual Design" },
            ].map((p) => (
              <Link
                key={p.name}
                to={p.to}
                className="group block border-t border-white/30 py-5 font-bold md:py-10"
                style={{ color: "#ffffff", fontSize: "clamp(23px, 6.2vw, 56px)", lineHeight: 1.12, fontFamily: "'Manrope', sans-serif", overflowWrap: "anywhere" }}
              >
                <span className="inline-block origin-left transition-transform duration-200 group-hover:scale-[0.92]">
                  <span className="group-hover:hidden">{p.name}</span>
                  <span className="hidden group-hover:inline">{p.hover}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <PhotoAlbumFlipbook
        spreads={aristaAlbumSpreads}
        open={albumOpen}
        onClose={() => setAlbumOpen(false)}
      />
    </main>
  );
}
