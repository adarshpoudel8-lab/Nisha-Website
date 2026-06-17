import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nisha-logo.png.asset.json";
import heroImg from "@/assets/arista-hero.png.asset.json";
import walletBotImg from "@/assets/arista-wallet-bot.png.asset.json";
import detailsImg from "@/assets/arista-details.png.asset.json";
import socialImg from "@/assets/arista-social-media.png.asset.json";
import photographyBookImg from "@/assets/arista-photography-book.png.asset.json";
import manipulationImg from "@/assets/arista-manipulation.png.asset.json";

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

        {/* PHOTOGRAPHY */}
        <section aria-label="Photography" className="w-full overflow-hidden rounded-2xl bg-[#1a1a1a] px-6 py-12 md:px-16 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
            <div className="text-center text-white md:text-left">
              <h2 className="mb-6 text-6xl font-extrabold md:text-7xl lg:text-8xl">Photography</h2>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90 md:mx-0 md:text-lg lg:text-xl">
                This section includes my photography projects, where I showcase the versatility and beauty of smart products in various themes. From the ruggedness of adventure to the sophistication of fashion, this project showcases the timeless appeal of the product through the camera lens. Each image captures the uniqueness and character of leather, showcasing product versatility.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <img
                src={photographyBookImg.url}
                alt="Arista Vault Photography book cover featuring black and white product photography on a beach"
                className="w-full max-w-md object-contain shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* IMAGE MANIPULATION */}
        <section aria-label="Image Manipulation" className="w-full overflow-hidden rounded-2xl bg-[#1a1a1a] px-6 pt-12 md:px-16 md:pt-20">
          <div className="max-w-4xl">
            <h2 className="text-6xl font-extrabold text-white md:text-7xl lg:text-8xl">
              Image<br />Manipulation
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/80 md:text-lg lg:text-xl">
              This section includes my photography projects, where I showcase the versatility and beauty of smart products in various themes. From the ruggedness of adventure to the sophistication of fashion, this project showcases the timeless appeal of the product through the camera lens. Each image captures the uniqueness and character of leather, showcasing product versatility.
            </p>
          </div>
          <div className="mt-12 -mx-6 md:-mx-16">
            <img
              src={manipulationImg.url}
              alt="Close-up photo manipulation of the Arista Vault wallet revealing a glowing circuit board interior"
              className="w-full object-cover"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
