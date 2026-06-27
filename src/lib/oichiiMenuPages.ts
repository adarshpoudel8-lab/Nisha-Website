import cover from "@/assets/oichii-menu-v2-cover.jpeg.asset.json";
import back from "@/assets/oichii-menu-v2-back.jpeg.asset.json";
import spread2 from "@/assets/oichii-menu-v3-spread-2.png.asset.json";
import spread3 from "@/assets/oichii-menu-v3-spread-3.png.asset.json";
import spread4 from "@/assets/oichii-menu-v3-spread-4.png.asset.json";
import spread5 from "@/assets/oichii-menu-v3-spread-5.png.asset.json";
import spread6 from "@/assets/oichii-menu-v3-spread-6.png.asset.json";

export type MenuPage =
  | { kind: "single"; src: string }
  | { kind: "spread"; src: string };

export const oichiiMenuPages: MenuPage[] = [
  { kind: "single", src: cover.url },
  { kind: "spread", src: spread2.url },
  { kind: "spread", src: spread3.url },
  { kind: "spread", src: spread4.url },
  { kind: "spread", src: spread5.url },
  { kind: "spread", src: spread6.url },
  { kind: "single", src: back.url },
];

export const oichiiMenuPosterUrl = cover.url;
