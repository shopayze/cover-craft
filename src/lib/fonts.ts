import { CoverData, FontChoice, ThemeColors, TextSlot, ImageSlot } from "./types";
import { FONT_CHOICES } from "./types";

// Google Fonts CSS URL for a set of families (with common weights).
export function googleFontsUrl(fonts: FontChoice[]): string {
  const families = Array.from(new Set(fonts)).map(
    (f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700;800`
  );
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}

// Inject Google Fonts <link> into <head> (client side) so previews use them.
export function ensureFonts(fonts: FontChoice[]) {
  if (typeof document === "undefined") return;
  const url = googleFontsUrl(fonts);
  let link = document.getElementById("covercraft-fonts") as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = "covercraft-fonts";
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  } else if (link.href !== url) {
    link.href = url;
  }
}

export function fontStack(f: FontChoice): string {
  return `'${f}', ui-sans-serif, system-ui, sans-serif`;
}

// Map a FontChoice to a CSS font-family string usable inline.
export function cssFont(f: FontChoice): string {
  return `'${f}', sans-serif`;
}

export const DEFAULT_TEXTS: CoverData["texts"] = {
  eyebrow: "NEW COURSE",
  heading: "Build Modern Web Apps",
  subheading: "From zero to production with Next.js, Tailwind & shadcn/ui",
  feature1: "⚡ 40+ lessons",
  feature2: "🛠️ Real projects",
  feature3: "🎁 Lifetime access",
  badge: "LAUNCH WEEK",
  footer: "yourbrand.com",
};

export const DEFAULT_THEME: ThemeColors = {
  bgFrom: "#0f172a",
  bgTo: "#1e293b",
  accent: "#6366f1",
  accent2: "#ec4899",
  text: "#f8fafc",
  muted: "#cbd5e1",
};

export const DEFAULT_FONTS = { heading: "Poppins" as FontChoice, body: "Inter" as FontChoice };

export function makeDefaultData(
  texts: TextSlot[],
  images: ImageSlot[],
  theme: ThemeColors,
  fonts: { heading: FontChoice; body: FontChoice }
): CoverData {
  const t: CoverData["texts"] = {
    eyebrow: "",
    heading: "",
    subheading: "",
    feature1: "",
    feature2: "",
    feature3: "",
    badge: "",
    footer: "",
  };
  for (const slot of texts) {
    t[slot] = DEFAULT_TEXTS[slot];
  }
  const imgs: CoverData["images"] = { main: null, logo: null, secondary: null };
  for (const slot of images) imgs[slot] = null;
  return { texts: t, images: imgs, theme, fonts };
}

export { FONT_CHOICES };
