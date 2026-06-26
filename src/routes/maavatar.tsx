import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import walletBot from "@/assets/maavatar-wallet-bot.png.asset.json";
import brandGuide02 from "@/assets/maavatar-bg-02-logo.png.asset.json";
import brandGuide03 from "@/assets/maavatar-bg-03-name.png.asset.json";
import brandGuide04 from "@/assets/maavatar-bg-04-logo-usage.png.asset.json";
import brandGuide05 from "@/assets/maavatar-bg-05-color.png.asset.json";
import brandGuide05b from "@/assets/maavatar-bg-05b-color.png.asset.json";
import brandGuide06 from "@/assets/maavatar-bg-06-ddt.png.asset.json";
import brandGuide07 from "@/assets/maavatar-bg-07-montserrat.png.asset.json";
import brandGuide08 from "@/assets/maavatar-bg-08-typeface-combo.png.asset.json";
import brandGuide09 from "@/assets/maavatar-bg-09-sizes.png.asset.json";
import brandGuide10 from "@/assets/maavatar-bg-10-mood.png.asset.json";
import brandGuide from "@/assets/maavatar-bg-01-cover.png.asset.json";
import socialMedia from "@/assets/maavatar-social-media.png.asset.json";
import memeMatch from "@/assets/maavatar-meme-match.png.asset.json";
import dateNight from "@/assets/maavatar-date-night.png.asset.json";
import express from "@/assets/maavatar-express.png.asset.json";
import operationWhitelist from "@/assets/maavatar-operation-whitelist.png.asset.json";
import blurredFaces from "@/assets/maavatar-blurred-faces.png.asset.json";
import airdrop from "@/assets/maavatar-airdrop.png.asset.json";
import partnershipAnnouncement from "@/assets/maavatar-partnership-announcement.png.asset.json";
import liquidityMeetsLove from "@/assets/maavatar-liquidity-meets-love.png.asset.json";
import ringsFadeTokensMoon from "@/assets/maavatar-rings-fade-tokens-moon.png.asset.json";
import loveCult from "@/assets/maavatar-love-cult.png.asset.json";
import megaGiveaway from "@/assets/maavatar-mega-giveaway.png.asset.json";
import maaviThreadContest from "@/assets/maavatar-maavi-thread-contest.png.asset.json";
import maavatarHeroBeach from "@/assets/maavatar-maavatar-hero-beach.png.asset.json";
import amaLive from "@/assets/maavatar-ama-live.png.asset.json";
import ambassadorProgram from "@/assets/maavatar-ambassador-program.png.asset.json";
import carousels from "@/assets/maavatar-carousels.png.asset.json";
import datingPods from "@/assets/maavatar-dating-pods.png.asset.json";
import top5 from "@/assets/maavatar-top-5.png.asset.json";
import floatingRocks from "@/assets/maavatar-floating-rocks.png.asset.json";
import parachuteRides from "@/assets/maavatar-parachute-rides.png.asset.json";
import maavatarGateway from "@/assets/maavatar-gateway.png.asset.json";
import avatarStyles from "@/assets/maavatar-avatar-styles.png.asset.json";
import hiddenSecrets from "@/assets/maavatar-hidden-secrets.png.asset.json";
import maaviToken from "@/assets/maavatar-maavi-token.png.asset.json";
import lgbtqFace from "@/assets/maavatar-lgbtq-face.png.asset.json";
import tiredOfHiding from "@/assets/maavatar-tired-of-hiding.png.asset.json";
import fakeProfilesCatfishing from "@/assets/maavatar-fake-profiles-catfishing.png.asset.json";
import firstMessageStruggle from "@/assets/maavatar-first-message-struggle.png.asset.json";
import matchesThatDontClick from "@/assets/maavatar-matches-that-dont-click.png.asset.json";
import strugglingWithDating from "@/assets/maavatar-struggling-with-dating.png.asset.json";
import safeSpace from "@/assets/maavatar-safe-space.png.asset.json";
import howItWorks from "@/assets/maavatar-how-it-works.png.asset.json";
import characterDesign from "@/assets/maavatar-character-design.png.asset.json";
import sketch1 from "@/assets/maavatar-sketch-1.png.asset.json";
import sketch1b from "@/assets/maavatar-sketch-1-1.png.asset.json";
import sketch2 from "@/assets/maavatar-sketch-2.png.asset.json";
import sketch3 from "@/assets/maavatar-sketch-3.png.asset.json";
import merchandiseDesign from "@/assets/maavatar-merchandise-design.png.asset.json";
import merchHoodieGrid from "@/assets/maavatar-merch-hoodie-grid.png.asset.json";
import merchPortrait from "@/assets/maavatar-merch-portrait.png.asset.json";
import merchVirtualLove from "@/assets/maavatar-merch-virtual-love.png.asset.json";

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
  const brandGuideSlides = [
    { src: brandGuide.url, alt: "MaAvatar Brand Guide 2024 — Redefining Companionship Virtually" },
    { src: brandGuide02.url, alt: "MaAvatar Logo — modern stylized MA with purple-blue gradient" },
    { src: brandGuide03.url, alt: "MaAvatar Name — capitalization guidelines" },
    { src: brandGuide04.url, alt: "MaAvatar Logo Usage — full logo and icon-only variants" },
    { src: brandGuide05.url, alt: "MaAvatar Color Palette — neon primary and secondary colors" },
    { src: brandGuide05b.url, alt: "MaAvatar Color Palette — auxiliary colors detail" },
    { src: brandGuide06.url, alt: "MaAvatar Typeface — DDT primary typeface" },
    { src: brandGuide07.url, alt: "MaAvatar Typeface — Montserrat secondary typeface" },
    { src: brandGuide08.url, alt: "MaAvatar Typeface — DDT + Montserrat usage" },
    { src: brandGuide09.url, alt: "MaAvatar Sizes — type scale and hierarchy" },
    { src: brandGuide10.url, alt: "MaAvatar Brand Mood — passion, young, futuristic, love, romance, blockchain" },
  ];
  const [slide, setSlide] = useState(0);
  const total = brandGuideSlides.length;
  const next = () => setSlide((s) => (s + 1) % total);
  const prev = () => setSlide((s) => (s - 1 + total) % total);
  const current = brandGuideSlides[slide];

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
            className="block mx-auto h-auto w-auto max-w-full max-h-[calc(100dvh-120px)]"
          />
        </section>

        {/* Brand Guide carousel card */}
        <section aria-label="MaAvatar Brand Guide" className="w-full pb-12 md:pb-20">
          <div
            className="relative w-full rounded-[28px] md:rounded-[40px] px-6 py-10 sm:px-10 sm:py-14 md:px-20 md:py-24"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            {/* Brand Guide carousel slide */}
            <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl">
              <img
                src={current.src}
                alt={current.alt}
                className="block w-full h-auto rounded-2xl md:rounded-3xl transition-opacity duration-300 ease-out"
              />
            </div>

            {/* Prev arrow */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous brand guide slide"
              className="absolute left-3 sm:left-5 md:left-8 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white text-base backdrop-blur transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Next arrow */}
            <button
              type="button"
              onClick={next}
              aria-label="Next brand guide slide"
              className="absolute right-3 sm:right-5 md:right-8 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white text-base backdrop-blur transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Slide indicator */}
            <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs sm:text-sm text-white/80 backdrop-blur">
              {slide + 1} / {total}
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section aria-label="Social Media" className="w-full pb-8 md:pb-12">
          <img
            src={socialMedia.url}
            alt="Social Media — Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected."
            className="block mx-auto h-auto w-auto max-w-full max-h-[calc(100dvh-120px)]"
          />
        </section>

        {/* Social Media posts row */}
        <section aria-label="MaAvatar social posts" className="w-full pb-8 md:pb-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6">
            <img src={memeMatch.url} alt="Meme. Match. Maavi — The Love-Farming Airdrop, 20,000,000 $MAAVI airdrop pool" className="block w-full h-full aspect-square object-cover rounded-xl md:rounded-2xl" />
            <img src={dateNight.url} alt="Date Night Done Right — Ditch the outfit stress and impress in MaAvatar" className="block w-full h-full aspect-square object-cover rounded-xl md:rounded-2xl" />
            <img src={express.url} alt="Express yourself like never before — MaAvatar outfit try-on" className="block w-full h-full aspect-square object-cover rounded-xl md:rounded-2xl" />
          </div>
        </section>

        {/* Extended social media grid */}
        <section aria-label="More MaAvatar social campaigns" className="w-full pb-10 md:pb-16">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-6">
            {[
              { src: operationWhitelist.url, alt: "Operation Whitelist campaign artwork" },
              { src: blurredFaces.url, alt: "Blurred Faces, Real Stakes campaign artwork" },
              { src: airdrop.url, alt: "40 M $MAAVI Airdrop campaign artwork" },
              { src: partnershipAnnouncement.url, alt: "Partnership Announcement between MaAvatar and AngelPoop" },
              { src: liquidityMeetsLove.url, alt: "Liquidity meets love campaign artwork" },
              { src: ringsFadeTokensMoon.url, alt: "Rings fade, tokens moon campaign artwork" },
              { src: loveCult.url, alt: "Love Cult roles campaign artwork" },
              { src: megaGiveaway.url, alt: "Mega Giveaway campaign artwork" },
              { src: maaviThreadContest.url, alt: "Maavi Thread Contest campaign artwork" },
              { src: maavatarHeroBeach.url, alt: "MaAvatar beach hero artwork" },
              { src: amaLive.url, alt: "MaAvatar AMA is Live announcement artwork" },
              { src: ambassadorProgram.url, alt: "MaAvatar Ambassador Program Season 4 — $100K worth of $MAAV" },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="block w-full h-auto rounded-[22px] md:rounded-[28px] transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
              />
            ))}
          </div>
        </section>

        {/* Carousels heading */}
        <section aria-label="Carousels" className="w-full pt-8 pb-8 md:pt-12 md:pb-12">
          <img
            src={carousels.url}
            alt="Carousels — Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected."
            className="block mx-auto h-auto w-auto max-w-full max-h-[calc(100dvh-120px)]"
          />
        </section>

        {/* Carousels grid */}
        <section aria-label="MaAvatar carousel posts" className="w-full pb-10 md:pb-16">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:gap-6">
            {[
              { src: datingPods.url, alt: "5 Dating Pods — A private, transparent dome by the sea" },
              { src: top5.url, alt: "Top 5 Places to Chill in MaAvatar" },
              { src: floatingRocks.url, alt: "1 Floating Rocks — Feel like you're in a fantasy realm" },
              { src: parachuteRides.url, alt: "2 Parachute Rides — Adrenaline + altitude = bonding goals" },
              { src: maaviToken.url, alt: "$MAAVI Token — your metaverse bag" },
              { src: hiddenSecrets.url, alt: "Use it to unlock hidden secrets" },
              { src: avatarStyles.url, alt: "Exclusive Avatar Styles" },
              { src: maavatarGateway.url, alt: "MaAvatar Gateway portal artwork" },
              { src: strugglingWithDating.url, alt: "Struggling with Dating? AI has answers" },
              { src: matchesThatDontClick.url, alt: "Matches That Don't Click — smart matchmaking based on interests, values and communication style" },
              { src: firstMessageStruggle.url, alt: "First Message Struggle — AI-generated icebreakers that actually work" },
              { src: fakeProfilesCatfishing.url, alt: "Fake Profiles and Catfishing — AI-powered verification to keep dating real" },
              { src: tiredOfHiding.url, alt: "Tired of Hiding who you really are? In this metaverse you're safe to be yourself" },
              { src: lgbtqFace.url, alt: "LGBTQ+ face — authenticity shouldn't feel dangerous" },
              { src: safeSpace.url, alt: "MaAvatar is your safe space — be you, no masks, no judgment. Here you're free to be yourself." },
              { src: howItWorks.url, alt: "How It Works — Anonymous Avatars, Safety Tools, Inclusive Communities." },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="block w-full h-full aspect-[4/5] object-cover rounded-[18px] md:rounded-[22px] transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
              />
            ))}
          </div>
        </section>

        {/* Character Design heading */}
        <section aria-label="Character Design" className="w-full pt-8 pb-8 md:pt-12 md:pb-12">
          <img
            src={characterDesign.url}
            alt="Character Design — Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected. It has two-way Smart connectivity with the mobile phone and wallet."
            className="block mx-auto h-auto w-auto max-w-full max-h-[calc(100dvh-120px)]"
          />
        </section>

        {/* Character Design sketches */}
        <section aria-label="MaAvatar character sketches" className="w-full pb-10 md:pb-16">
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-6">
            <img
              src={sketch1.url}
              alt="MaAvatar character design sheet — full body poses, faces, hairstyles, armor and boot details"
              className="block w-full h-auto rounded-[18px] md:rounded-[22px] transition-transform duration-300 ease-out hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
            />
            <img
              src={sketch1b.url}
              alt="MaAvatar character — side, back and front turnaround poses"
              className="block w-full h-auto rounded-[18px] md:rounded-[22px] transition-transform duration-300 ease-out hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-6">
              <img
                src={sketch2.url}
                alt="MaAvatar character — detailed pencil rendering of armored bodysuit"
                className="block w-full h-auto rounded-[18px] md:rounded-[22px] transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
              />
              <img
                src={sketch3.url}
                alt="MaAvatar character — final color illustration with iridescent skirt"
                className="block w-full h-auto rounded-[18px] md:rounded-[22px] transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
              />
            </div>
          </div>
        </section>

        {/* Merchandise Design heading */}
        <section aria-label="Merchandise Design" className="w-full pt-8 pb-8 md:pt-12 md:pb-12">
          <img
            src={merchandiseDesign.url}
            alt="Merchandise Design — Wallet-bot is a new age wallet with tech enabled features like anti lost/anti-theft, inbuilt 3000 Mah power charging, separation alarm, selfie button and it is RFID protected."
            className="block mx-auto h-auto w-auto max-w-full max-h-[calc(100dvh-120px)]"
          />
        </section>

        {/* Merchandise mockups */}
        <section aria-label="MaAvatar merchandise mockups" className="w-full pb-10 md:pb-16">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6">
            {[
              { src: merchHoodieGrid.url, alt: "Black hoodie with MaAvatar travel collage and Redefining Companionship Virtually artwork" },
              { src: merchPortrait.url, alt: "Black hoodie with MaAvatar portrait illustration and vertical typography" },
              { src: merchVirtualLove.url, alt: "Black hoodie with Virtual Love grayscale artwork print" },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="block w-full h-full rounded-[18px] md:rounded-[22px] object-cover transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 will-change-transform"
              />
            ))}
          </div>
        </section>

        {/* Credits / Footer */}
        <section aria-label="Credits" className="w-full mt-6 md:mt-16" style={{ backgroundColor: "#0060CE" }}>
          <div className="max-w-[1400px] mx-auto px-2 sm:px-4 md:px-8 pt-10 md:pt-20 pb-0">
            <h2 className="font-bold" style={{ color: "#FFE600", fontSize: "clamp(26px, 7vw, 44px)", lineHeight: 1, fontFamily: "'Manrope', sans-serif" }}>
              Credits
            </h2>
            <p
              className="mt-6 md:mt-10 max-w-[760px] font-normal"
              style={{ color: "#ffffff", fontSize: "clamp(14px, 3.7vw, 20px)", lineHeight: 1.55, fontFamily: "'Manrope', sans-serif" }}
            >
              For MaAvatar, I led the brand, marketing, and visual design across social media campaigns, character design, carousel content, and merchandise. The work included designing the brand guide, crafting engaging social posts and airdrop campaigns, illustrating the MaAvatar character from sketch to final render, and creating mockups for apparel and product drops. Every piece was built to tell a cohesive story of virtual companionship, authenticity, and playful innovation in the metaverse.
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
              { name: "Arista Vault", to: "/arista-vault", hover: "Social Media & Brand Communication Design" },
              { name: "Vanijya", to: "/vanijya", hover: "Editorial & Marketing Design" },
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
    </main>
  );
}
