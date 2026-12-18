import { site } from "./data/site";
import { ogImage, ogSize } from "./lib/og";

export const alt = `${site.name}, ${site.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Portfolio", title: site.tagline });
}
