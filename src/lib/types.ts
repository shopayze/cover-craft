// Core types for the CoverCraft cover generator.

export interface ThemeColors {
  // Background gradient endpoints
  bgFrom: string;
  bgTo: string;
  // Primary accent (headings, badges, shapes)
  accent: string;
  // Secondary accent
  accent2: string;
  // Main text color
  text: string;
  // Muted / subtitle text color
  muted: string;
}

export type TextSlot =
  | "eyebrow" // tiny label above heading
  | "heading"
  | "subheading"
  | "feature1"
  | "feature2"
  | "feature3"
  | "badge"
  | "footer";

export type ImageSlot =
  | "main" // primary photo
  | "logo" // brand / logo mark
  | "secondary"; // secondary photo

export interface CoverTexts {
  eyebrow: string;
  heading: string;
  subheading: string;
  feature1: string;
  feature2: string;
  feature3: string;
  badge: string;
  footer: string;
}

export interface CoverImages {
  main: string | null; // data URL
  logo: string | null;
  secondary: string | null;
}

export type FontChoice =
  | "Inter"
  | "Poppins"
  | "Montserrat"
  | "Playfair Display"
  | "Space Grotesk"
  | "Bebas Neue"
  | "Raleway"
  | "Oswald";

export interface CoverData {
  texts: CoverTexts;
  images: CoverImages;
  theme: ThemeColors;
  fonts: {
    heading: FontChoice;
    body: FontChoice;
  };
}

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  category: string;
  // which text slots this template uses (controls which inputs render)
  texts: TextSlot[];
  // which image slots this template uses
  images: ImageSlot[];
  // a nice default palette to seed the editor
  defaultTheme: ThemeColors;
  defaultFonts: { heading: FontChoice; body: FontChoice };
}

export const FONT_CHOICES: FontChoice[] = [
  "Inter",
  "Poppins",
  "Montserrat",
  "Playfair Display",
  "Space Grotesk",
  "Bebas Neue",
  "Raleway",
  "Oswald",
];
