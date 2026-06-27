import cover from "@/assets/arista-album-cover.jpeg.asset.json";
import s2 from "@/assets/arista-album-2.png.asset.json";
import s3 from "@/assets/arista-album-3.png.asset.json";
import s4 from "@/assets/arista-album-4.png.asset.json";
import s5 from "@/assets/arista-album-5.png.asset.json";
import s6 from "@/assets/arista-album-6.png.asset.json";
import s7 from "@/assets/arista-album-7.png.asset.json";
import s8 from "@/assets/arista-album-8.png.asset.json";
import s9 from "@/assets/arista-album-9.png.asset.json";
import s10 from "@/assets/arista-album-10.png.asset.json";

// Each entry is one open spread (a single image covering both pages).
// The cover spread shows the cover on the right page only.
export type AlbumSpread = { src: string; coverOnly?: boolean };

export const aristaAlbumSpreads: AlbumSpread[] = [
  { src: cover.url, coverOnly: true },
  { src: s2.url },
  { src: s3.url },
  { src: s4.url },
  { src: s5.url },
  { src: s6.url },
  { src: s7.url },
  { src: s8.url },
  { src: s9.url },
  { src: s10.url },
];
