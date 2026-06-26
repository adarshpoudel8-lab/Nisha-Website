import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import logo from "@/assets/nisha-logo.png.asset.json";
import heroImg from "@/assets/vanijya-hero.png.asset.json";
import g20Intro from "@/assets/vanijya-g20-intro.png.asset.json";
import detailsImg from "@/assets/vanijya-details.png.asset.json";
import socialHeading from "@/assets/vanijya-social-heading.png.asset.json";
import newsletterHeading from "@/assets/vanijya-newsletter-heading.png.asset.json";
import newsletterMockup from "@/assets/vanijya-newsletter-mockup.png.asset.json";
import newsletterSpread from "@/assets/vanijya-newsletter-spread.png.asset.json";
import newsletterCoverContent from "@/assets/vanijya-newsletter-cover-content.png.asset.json";
import bookHeading from "@/assets/vanijya-book-heading.png.asset.json";
import bookCover from "@/assets/vanijya-book-cover.png.asset.json";
import bookSpreads from "@/assets/vanijya-book-spreads.png.asset.json";
import calendarHeading from "@/assets/vanijya-calendar-heading.png.asset.json";
import calendarJuly from "@/assets/vanijya-calendar-july.png.asset.json";
import calendarGrid from "@/assets/vanijya-calendar-grid.png.asset.json";
import socialJaipurDayOne from "@/assets/vanijya-social-jaipur-day-1.png.asset.json";
import socialJaipurDayTwo from "@/assets/vanijya-social-jaipur-day-2.png.asset.json";
import socialJaipurCulture from "@/assets/vanijya-social-jaipur-culture.png.asset.json";
import socialSessionOne from "@/assets/vanijya-social-session-1.png.asset.json";
import socialJaipurMeeting from "@/assets/vanijya-social-jaipur-meeting.png.asset.json";

const BLUE = "#1352ec";
const YELLOW = "#ffe600";

const socialPosts = [
  {
    src: socialJaipurDayOne.url,
    alt: "Trade and Investment Ministerial Meeting Jaipur one day to go social media post",
  },
  {
    src: socialJaipurDayTwo.url,
    alt: "Trade and Investment Ministerial Meeting Jaipur two days to go social media post",
  },
  {
    src: socialJaipurCulture.url,
    alt: "Jaipur culture themed social media post for the Trade and Investment Ministerial Meeting",
  },
  {
    src: socialSessionOne.url,
    alt: "Session 1 social media creative for the Ministry of Commerce and Industry event",
  },
  {
    src: socialJaipurMeeting.url,
    alt: "Jaipur trade and investment working group meeting social media post",
  },
];

export const Route = createFileRoute("/vanijya")({
  head: () => ({
    meta: [
      { title: "Vanijya — Ministry of Commerce & Industry | Editorial Design by Nisha" },
      { name: "description", content: "Editorial and marketing design for the Ministry of Commerce and Industry, India. Newsletter, achievement booklet, calendar, and G20 social media creatives by Nisha." },
      { property: "og:title", content: "Vanijya — Ministry of Commerce & Industry | Editorial Design by Nisha" },
      { property: "og:description", content: "Editorial design for the Ministry of Commerce and Industry. Newsletter, achievement booklet, calendar, and G20 social media creatives by Nisha." },
      { property: "og:url", content: "https://pixel-to-page-express.lovable.app/vanijya" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-to-page-express.lovable.app/vanijya" },
    ],
  }),
  component: VanijyaPage,
});

function VanijyaPage() {
  return (
    <main className="min-h-screen bg-white px-2 py-2 sm:px-4 sm:py-4 md:px-8 md:py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 sm:gap-6">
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

        <section className="w-full">
          <div className="overflow-hidden rounded-2xl bg-[#ededed]">
            <img
              src={heroImg.url}
              alt="Vanijya newsletter — International Trade News, Edition 1"
              className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
            />
          </div>
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={g20Intro.url}
            alt="G20 India 2023 — role description at the Ministry of Commerce and Industry"
            className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
          />
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={detailsImg.url}
            alt="The Challenge, The Outcome, Delivered, Year"
            className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
          />
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={socialHeading.url}
            alt="Social Media"
            className="block h-auto w-auto max-w-[260px] md:max-w-[340px]"
          />
        </section>

        <section className="w-full pb-6 md:pb-10">
          <div className="mx-auto max-w-[1400px]">
            <Carousel
              opts={{ align: "start", loop: false }}
              className="w-full"
              aria-label="Vanijya social media posts"
            >
              <CarouselContent className="-ml-4 md:-ml-6">
                {socialPosts.map((post) => (
                  <CarouselItem
                    key={post.src}
                    className="basis-[78%] pl-4 sm:basis-[46%] md:basis-[32%] md:pl-6 lg:basis-[24%]"
                  >
                    <div className="overflow-hidden rounded-[8px] bg-[#f4f4f4]">
                      <img
                        src={post.src}
                        alt={post.alt}
                        loading="lazy"
                        className="block aspect-[3/4] w-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={newsletterHeading.url}
            alt="Newsletter — designed for weekly news updates published on the website and for internal circulation, covering international commerce news"
            className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
          />
          <div className="mt-8 md:mt-12">
            <img
              src={newsletterMockup.url}
              alt="Vanijya newsletter Edition 1 print mockup held over a wooden cafe table with laptop and phone"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
          <div className="mt-8 md:mt-12">
            <img
              src={newsletterSpread.url}
              alt="Vanijya newsletter India-centric News inner spread showing trade and economy articles"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
          <div className="mt-8 md:mt-12">
            <img
              src={newsletterCoverContent.url}
              alt="Vanijya newsletter cover and contents page spread — Edition 2, Week of Jan 29"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={bookHeading.url}
            alt="Book — 58-page, 9-year achievement booklet designed for the Department of Commerce showcasing milestones, statistical data and export metrics"
            className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
          />
          <div className="mt-8 md:mt-12">
            <img
              src={bookCover.url}
              alt="9 Years of Achievements — Trade for Growth and Prosperity book cover mockup for the Ministry of Commerce and Industry"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
          <div className="mt-8 md:mt-12">
            <img
              src={bookSpreads.url}
              alt="9 Years of Achievements book inner spreads — Table of Contents, Trade Policy, Export Promotion Schemes, Ease of Doing Trade, Engineering and Brand India sections"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
        </section>

        <section className="w-full pt-8 md:pt-12">
          <img
            src={calendarHeading.url}
            alt="Calendar — 2024 calendar curated for the Government of India showcasing various departments of commerce through captivating photographs"
            className="mx-auto block h-auto w-auto max-w-full max-h-[80dvh]"
          />
          <div className="mt-8 md:mt-12">
            <img
              src={calendarJuly.url}
              alt="Aatmanirbhar Bharat, Badhta Vyapar July 2024 wall calendar mockup for the Department of Commerce, Ministry of Commerce and Industry, Government of India"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>
          <div className="mt-8 md:mt-12">
            <img
              src={calendarGrid.url}
              alt="Full 2024 Aatmanirbhar Bharat Badhta Vyapar calendar — all twelve monthly pages showcasing Department of Commerce milestones including Bharat Mandapam, India-UAE CEPA, Export Performance, Foreign Trade Policy 2023, IndAus-ECTA, WTO, Mobile Exports, GeM, Vasudhaiva Kutumbakam, SEZ, IPEF and Marine Exports"
              loading="lazy"
              className="block h-auto w-full rounded-[8px]"
            />
          </div>

        </section>

        {/* Credits section */}
        <section aria-label="Credits" className="w-full mt-6 md:mt-16" style={{ backgroundColor: "#0060CE" }}>
          <div className="max-w-[1400px] mx-auto px-2 sm:px-4 md:px-8 pt-10 md:pt-20 pb-0">
            <h2 className="font-bold" style={{ color: "#FFE600", fontSize: "clamp(26px, 7vw, 44px)", lineHeight: 1, fontFamily: "'Manrope', sans-serif" }}>
              Credits
            </h2>
            <p
              className="mt-6 md:mt-10 max-w-[760px] font-normal"
              style={{ color: "#ffffff", fontSize: "clamp(14px, 3.7vw, 20px)", lineHeight: 1.55, fontFamily: "'Manrope', sans-serif" }}
            >
              For Vanijya, I designed editorial and marketing materials for the Ministry of Commerce and Industry. The work included a weekly international trade newsletter, a 58-page achievements booklet, a 2024 wall calendar, and social media creatives for the G20 Trade and Investment Ministerial Meeting in Jaipur. Each piece was crafted to communicate complex trade information with clarity, while maintaining a consistent visual language that reflected the dignity and scale of the Government of India.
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
    </main>
  );
}
