import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MenuFlipbook } from "@/components/MenuFlipbook";
import oichiiLightbox from "@/assets/oichii-lightbox.png.asset.json";
import oichiiIntro from "@/assets/oichii-intro.png.asset.json";
import oichiiDetails from "@/assets/oichii-details.png.asset.json";
import oichiiSketches from "@/assets/oichii-sketches.png.asset.json";
import oichiiLogoBanner from "@/assets/oichii-logo-banner.png.asset.json";
import oichiiMenuHeading from "@/assets/oichii-menu-heading.png.asset.json";
import oichiiMenuPoster from "@/assets/oichii-menu-poster.png.asset.json";
import oichiiMenuP01 from "@/assets/oichii-menu-p01.jpeg.asset.json";
import oichiiMenuP02 from "@/assets/oichii-menu-p02.jpeg.asset.json";
import oichiiMenuP03 from "@/assets/oichii-menu-p03.jpeg.asset.json";
import oichiiMenuP04 from "@/assets/oichii-menu-p04.jpeg.asset.json";
import oichiiMenuP05 from "@/assets/oichii-menu-p05.jpeg.asset.json";
import oichiiMenuP06 from "@/assets/oichii-menu-p06.jpeg.asset.json";
import oichiiMenuP07 from "@/assets/oichii-menu-p07.jpeg.asset.json";
import oichiiMenuP08 from "@/assets/oichii-menu-p08.jpeg.asset.json";
import oichiiMenuP09 from "@/assets/oichii-menu-p09.jpeg.asset.json";
import oichiiMenuP10 from "@/assets/oichii-menu-p10.jpeg.asset.json";
import oichiiMenuMockup from "@/assets/oichii-menu-mockup.png.asset.json";
import oichiiPamphletHeading from "@/assets/oichii-pamphlet-heading.png.asset.json";
import oichiiPamphlet01 from "@/assets/oichii-pamphlet-01.png.asset.json";
import oichiiPamphlet02 from "@/assets/oichii-pamphlet-02.png.asset.json";
import oichiiPamphletMockup from "@/assets/oichii-pamphlet-mockup.png.asset.json";
import oichiiSocialHeading from "@/assets/oichii-social-heading.png.asset.json";
import oichiiSocialPost from "@/assets/oichii-social-post.png.asset.json";
import oichiiFlagHeading from "@/assets/oichii-flag-heading.png.asset.json";
import oichiiFlagPhoto from "@/assets/oichii-flag-photo.png.asset.json";
import oichiiLoyaltyCard from "@/assets/oichii-loyalty-card.png.asset.json";
import oichiiPackagingSticker from "@/assets/oichii-packaging-sticker.png.asset.json";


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
      { title: "Oichii — The Ramen Bar | Brand & Visual Design by Nisha" },
      { name: "description", content: "Complete brand identity and visual experience design for Oichii The Ramen Bar. Menu design, logo development, social media, packaging, and interior decor by Nisha." },
      { property: "og:title", content: "Oichii — The Ramen Bar | Brand & Visual Design by Nisha" },
      { property: "og:description", content: "Brand identity, menu design, packaging, and social media for Oichii The Ramen Bar. A full visual design case study by Nisha." },
      { property: "og:url", content: "https://pixel-to-page-express.lovable.app/work" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-to-page-express.lovable.app/work" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const [menuOpen, setMenuOpen] = useState(false);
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
        <section aria-label="Oichii project details" className="w-full py-8 md:py-12">
          <img
            src={oichiiDetails.url}
            alt="Oichii project details: The Challenge, The Outcome, Delivered, Year 2026"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII logo sketches */}
        <section aria-label="Oichii logo sketches" className="w-full">
          <img
            src={oichiiSketches.url}
            alt="OICHII logo exploration sketches on craft paper"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII color palette swatches */}
        <section aria-label="Oichii color palette" className="w-full py-8 md:py-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
            {[
              { color: "#D1EBE8", label: "Light Blue" },
              { color: "#EFE0D1", label: "Beige" },
              { color: "#E31E24", label: "Red" },
              { color: "#FBF7DC", label: "Cream" },
            ].map((s) => (
              <div
                key={s.label}
                aria-label={s.label}
                className="aspect-square w-full rounded-2xl"
                style={{ backgroundColor: s.color }}
              />
            ))}
          </div>
        </section>

        {/* OICHII logo banner */}
        <section aria-label="Oichii logo banner" className="w-full">
          <img
            src={oichiiLogoBanner.url}
            alt="OICHII — The Ramen Bar logo banner"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII menu heading + description */}
        <section aria-label="Oichii menu intro" className="w-full py-8 md:py-12">
          <img
            src={oichiiMenuHeading.url}
            alt="MENU — For Oichii Ramen Bar, I designed a self-illustrated menu that made the ordering experience feel warm, playful and visually inviting."
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII menu poster — click to open flipbook */}
        <section aria-label="Oichii menu poster" className="w-full">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="block w-full cursor-zoom-in transition-opacity hover:opacity-95"
            aria-label="Open menu"
          >
            <img
              src={oichiiMenuPoster.url}
              alt="OICHII menu poster with illustrated ramen bowl — click to open"
              className="block w-full h-auto"
            />
          </button>
        </section>

        <MenuFlipbook
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          pages={[
            oichiiMenuPoster.url,
            oichiiMenuP01.url,
            oichiiMenuP02.url,
            oichiiMenuP03.url,
            oichiiMenuP04.url,
            oichiiMenuP05.url,
            oichiiMenuP06.url,
            oichiiMenuP07.url,
            oichiiMenuP08.url,
            oichiiMenuP09.url,
            oichiiMenuP10.url,
          ]}
          alt="OICHII menu"
        />



        {/* OICHII menu mockup — open booklet on table */}
        <section aria-label="Oichii menu mockup" className="w-full">
          <img
            src={oichiiMenuMockup.url}
            alt="OICHII menu booklet open on a wooden table showing Shirunashi Tantanmen and Oichii Special Ramen pages"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII pamphlet heading + description */}
        <section aria-label="Oichii pamphlet intro" className="w-full py-8 md:py-12">
          <img
            src={oichiiPamphletHeading.url}
            alt="Pamphlet — This pamphlet was designed to make the process of customising ramen feel simple and enjoyable."
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII pamphlet spreads — two pages side by side */}
        <section aria-label="Oichii pamphlet pages" className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <img
              src={oichiiPamphlet01.url}
              alt="OICHII Build Your Own Ramen pamphlet page 1 — Circle Your Preference"
              className="block w-full h-auto"
            />
            <img
              src={oichiiPamphlet02.url}
              alt="OICHII Build Your Own Ramen pamphlet page 2 — Broth, Noodles, Add Ons and Toppings"
              className="block w-full h-auto"
            />
          </div>
        </section>

        {/* OICHII pamphlet mockup — printed pamphlet on stand with vase */}
        <section aria-label="Oichii pamphlet mockup" className="w-full">
          <img
            src={oichiiPamphletMockup.url}
            alt="OICHII Build Your Own Ramen pamphlet displayed on a stand beside a red vase with berry branches"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII Social Media heading + description */}
        <section aria-label="Oichii social media" className="w-full">
          <img
            src={oichiiSocialHeading.url}
            alt="Social Media — Oichii has an active presence on social media, where genuine customer feedback played an important role in building trust and relatability."
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII Social Media post — Instagram screenshot */}
        <section aria-label="Oichii social media post" className="w-full">
          <img
            src={oichiiSocialPost.url}
            alt="Instagram post from reetikarajpaswan tagging oichiitheramenbar with photo of the menu and customer testimonials"
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII Flag Design heading + description */}
        <section aria-label="Oichii flag design" className="w-full">
          <img
            src={oichiiFlagHeading.url}
            alt="Flag Design — A digitally illustrated flag design created for Oichii Ramen Bar's interior space, printed on canvas and used as hanging decor."
            className="block w-full h-auto"
          />
        </section>

        {/* OICHII Flag Design photo — printed noren curtain at the storefront */}
        <section aria-label="Oichii flag design photo" className="w-full">
          <img
            src={oichiiFlagPhoto.url}
            alt="OICHII The Ramen Bar storefront with the illustrated noren curtain hanging at the entrance"
            className="block w-full h-auto"
          />
        </section>

        {/* Loyalty Card + Packaging Sticker — two-column layout */}
        <section aria-label="Oichii loyalty card and packaging sticker" className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={oichiiLoyaltyCard.url}
            alt="Loyalty Card — Collect 9, 10th ramen free. Keep slurping."
            className="block w-full h-auto"
          />
          <img
            src={oichiiPackagingSticker.url}
            alt="Packaging Sticker — OICHII The Ramen Bar branded sticker on a takeaway ramen container"
            className="block w-full h-auto"
          />
        </section>

      </div>

      {/* Credits section */}
      <section aria-label="Credits" className="w-full mt-6 md:mt-16" style={{ backgroundColor: "#0060CE" }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 pt-10 md:pt-20 pb-0">
          <h2 className="font-bold" style={{ color: "#FFE600", fontSize: "clamp(26px, 7vw, 44px)", lineHeight: 1, fontFamily: "'Manrope', sans-serif" }}>
            Credits
          </h2>
          <p
            className="mt-6 md:mt-10 max-w-[760px] font-normal"
            style={{ color: "#ffffff", fontSize: "clamp(14px, 3.7vw, 20px)", lineHeight: 1.55, fontFamily: "'Manrope', sans-serif" }}
          >
            For Oichii The Ramen Bar, I kept chasing one thought how simple can this get while still feeling like ramen. I explored chopsticks, noodle lines, and different type styles, repeating the same idea in multiple ways to see what actually sticks. Most of these were part of the process, not the answer. Each version helped me remove the extra and get closer to something that felt natural. The final one worked because it felt effortless, clear, balanced, and still rooted in the idea without trying too hard.
          </p>
          <p
            className="mt-8 md:mt-12 font-bold tracking-wide"
            style={{ color: "#FFE600", fontSize: "clamp(14px, 2.5vw, 18px)", letterSpacing: "0.05em", fontFamily: "'Manrope', sans-serif" }}
          >
            VIEW ANOTHER PROJECT
          </p>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 mt-6 md:mt-10 pb-10 md:pb-20">
          {[
            { name: "Ministry of Commerce and Industry", to: "/vanijya" },
            { name: "Arista Vault", to: "/arista-vault" },
            { name: "MaAvatar", to: "/maavatar" },
          ].map((p) => (
            <Link
              key={p.name}
              to={p.to}
              className="block overflow-wrap-anywhere border-t border-white/30 py-5 font-bold transition-opacity hover:opacity-80 md:py-10"
              style={{ color: "#ffffff", fontSize: "clamp(23px, 6.2vw, 56px)", lineHeight: 1.12, fontFamily: "'Manrope', sans-serif", overflowWrap: "anywhere" }}
            >
              {p.name}
            </Link>
          ))}
        </div>
      </section>
    </main>


  );
}
