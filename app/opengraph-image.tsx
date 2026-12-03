import { site } from "./data/site";
import { ogImage, ogSize } from "./lib/og";

export const alt = "Brandan Pratt, software developer: I build fast, reliable software for the web.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Portfolio", title: site.tagline });
}
