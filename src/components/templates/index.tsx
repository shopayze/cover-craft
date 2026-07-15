import React from "react";
import { CoverData } from "@/lib/types";
import {
  CoverSurface,
  Heading,
  Body,
  GradientBg,
  Photo,
  Logo,
  Pill,
} from "@/components/cover/primitives";

/* ============================================================
   TEMPLATE 01 — Minimal Centered
   ============================================================ */
export function T01_MinimalCentered({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-16 gap-5">
        {texts.eyebrow && (
          <Pill color={theme.accent} style={{ fontSize: 13 }}>
            {texts.eyebrow}
          </Pill>
        )}
        <Heading
          data={data}
          style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}
        >
          {texts.heading}
        </Heading>
        {texts.subheading && (
          <Body data={data} style={{ fontSize: 24, maxWidth: 760, lineHeight: 1.4 }}>
            {texts.subheading}
          </Body>
        )}
        {texts.footer && (
          <div style={{ marginTop: 16, fontSize: 18, opacity: 0.8 }}>{texts.footer}</div>
        )}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 02 — Left Split Photo
   ============================================================ */
export function T02_LeftSplit({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative h-full">
          <Photo src={data.images.main} placeholder="Main image" style={{ borderRadius: 0 }} />
        </div>
        <div className="flex flex-col justify-center px-12 gap-5">
          {texts.eyebrow && (
            <span style={{ color: theme.accent, fontWeight: 700, letterSpacing: 2, fontSize: 15 }}>
              {texts.eyebrow}
            </span>
          )}
          <Heading data={data} style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08 }}>
            {texts.heading}
          </Heading>
          {texts.subheading && (
            <Body data={data} style={{ fontSize: 20, lineHeight: 1.45 }}>
              {texts.subheading}
            </Body>
          )}
          <Logo src={data.images.logo} style={{ marginTop: 10 }} />
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 03 — Bold Top Bar
   ============================================================ */
export function T03_BoldTopBar({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div className="absolute top-0 left-0 right-0 h-3" style={{ background: theme.accent }} />
      <div
        className="absolute top-0 right-0 w-1/2 h-full"
        style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`, clipPath: "polygon(20% 0,100% 0,100% 100%,0 100%)", opacity: 0.9 }}
      />
      <div
        className="absolute inset-0 flex flex-col justify-center px-16 gap-5"
        style={{ maxWidth: 760 }}
      >
        {texts.badge && <Pill color={theme.accent2}>{texts.badge}</Pill>}
        <Heading data={data} style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.02 }}>
          {texts.heading}
        </Heading>
        {texts.subheading && (
          <Body data={data} style={{ fontSize: 22, lineHeight: 1.4 }}>
            {texts.subheading}
          </Body>
        )}
        {texts.footer && <div style={{ fontSize: 16, opacity: 0.7 }}>{texts.footer}</div>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 04 — Glass Card Center
   ============================================================ */
export function T04_GlassCard({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full"
        style={{ background: theme.accent, opacity: 0.35, filter: "blur(20px)" }}
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full"
        style={{ background: theme.accent2, opacity: 0.35, filter: "blur(20px)" }}
      />
      <div className="absolute inset-0 flex items-center justify-center px-10">
        <div
          className="rounded-3xl p-12 text-center flex flex-col items-center gap-5 backdrop-blur-md"
          style={{
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
            maxWidth: 820,
          }}
        >
          {texts.eyebrow && (
            <span style={{ color: theme.accent, fontWeight: 700, letterSpacing: 3, fontSize: 14 }}>
              {texts.eyebrow}
            </span>
          )}
          <Heading data={data} style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>
            {texts.heading}
          </Heading>
          {texts.subheading && (
            <Body data={data} style={{ fontSize: 22, lineHeight: 1.45 }}>
              {texts.subheading}
            </Body>
          )}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 05 — Diagonal Photo
   ============================================================ */
export function T05_DiagonalPhoto({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 0, 60% 0, 40% 100%, 0 100%)",
          background: `linear-gradient(160deg, ${theme.accent}, ${theme.accent2})`,
        }}
      />
      <div className="absolute top-0 right-0 w-3/5 h-full">
        <Photo src={data.images.main} placeholder="Main image" />
      </div>
      <div className="absolute inset-0 flex flex-col justify-center px-16 gap-4" style={{ maxWidth: 680 }}>
        {texts.badge && <Pill color={theme.accent2}>{texts.badge}</Pill>}
        <Heading data={data} style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.06 }}>
          {texts.heading}
        </Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 21, lineHeight: 1.4 }}>{texts.subheading}</Body>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 06 — Feature Trio
   ============================================================ */
export function T06_FeatureTrio({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 flex flex-col justify-between p-14">
        <div className="flex items-center justify-between">
          <Logo src={data.images.logo} />
          {texts.eyebrow && <Pill color={theme.accent}>{texts.eyebrow}</Pill>}
        </div>
        <div className="flex flex-col items-center text-center gap-4">
          <Heading data={data} style={{ fontSize: 64, fontWeight: 800 }}>{texts.heading}</Heading>
          {texts.subheading && <Body data={data} style={{ fontSize: 22 }}>{texts.subheading}</Body>}
        </div>
        <div className="grid grid-cols-3 gap-5">
          {[texts.feature1, texts.feature2, texts.feature3].map((f, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 text-center backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)" }}
            >
              <div style={{ fontSize: 18, fontWeight: 600 }}>{f}</div>
            </div>
          ))}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 07 — Editorial Serif
   ============================================================ */
export function T07_EditorialSerif({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: theme.accent }} />
      <div className="absolute inset-0 flex flex-col justify-center px-20 gap-6" style={{ maxWidth: 880 }}>
        {texts.eyebrow && (
          <span style={{ color: theme.muted, letterSpacing: 4, fontSize: 16, fontWeight: 600 }}>
            {texts.eyebrow}
          </span>
        )}
        <Heading
          data={{ ...data, fonts: { ...data.fonts, heading: "Playfair Display" as any } }}
          style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.0, fontStyle: "italic" }}
        >
          {texts.heading}
        </Heading>
        {texts.subheading && (
          <Body data={data} style={{ fontSize: 24, lineHeight: 1.5, fontStyle: "italic", maxWidth: 720 }}>
            {texts.subheading}
          </Body>
        )}
        {texts.footer && <div style={{ fontSize: 16, opacity: 0.6 }}>{texts.footer}</div>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 08 — Neon Dark
   ============================================================ */
export function T08_NeonDark({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: "#050510" }} />
      <div
        className="absolute -top-20 left-1/4 w-72 h-72 rounded-full"
        style={{ background: theme.accent, opacity: 0.4, filter: "blur(60px)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full"
        style={{ background: theme.accent2, opacity: 0.4, filter: "blur(60px)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-5 px-16">
        {texts.badge && <Pill color={theme.accent}>{texts.badge}</Pill>}
        <Heading
          data={data}
          style={{
            fontSize: 80,
            fontWeight: 800,
            textShadow: `0 0 24px ${theme.accent}`,
          }}
        >
          {texts.heading}
        </Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 24, maxWidth: 720 }}>{texts.subheading}</Body>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 09 — Photo Frame
   ============================================================ */
export function T09_PhotoFrame({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 p-10 flex flex-col gap-6">
        <div className="flex-1 rounded-2xl overflow-hidden relative">
          <Photo src={data.images.main} placeholder="Main image" style={{ borderRadius: 16 }} />
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/70 to-transparent">
            {texts.eyebrow && (
              <span style={{ color: theme.accent, fontWeight: 700, letterSpacing: 2 }}>{texts.eyebrow}</span>
            )}
            <Heading data={data} style={{ fontSize: 52, fontWeight: 800, marginTop: 6 }}>{texts.heading}</Heading>
            {texts.subheading && <Body data={data} style={{ fontSize: 19, marginTop: 6 }}>{texts.subheading}</Body>}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Logo src={data.images.logo} />
          {texts.footer && <span style={{ fontSize: 16, opacity: 0.8 }}>{texts.footer}</span>}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 10 — Geometric Blocks
   ============================================================ */
export function T10_Geometric({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div className="absolute top-0 right-0 w-1/3 h-1/2" style={{ background: theme.accent }} />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2" style={{ background: theme.accent2 }} />
      <div
        className="absolute top-1/4 left-1/4 w-24 h-24 rotate-12"
        style={{ background: theme.accent, opacity: 0.8 }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-16 h-16 rounded-full"
        style={{ background: theme.accent2, opacity: 0.8 }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-4 px-16">
        {texts.eyebrow && <Pill color={theme.accent2}>{texts.eyebrow}</Pill>}
        <Heading data={data} style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.0 }}>{texts.heading}</Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 22, maxWidth: 680 }}>{texts.subheading}</Body>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 11 — Podcast Mic
   ============================================================ */
export function T11_Podcast({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-5 px-14">
        <div
          className="rounded-full flex items-center justify-center"
          style={{ width: 150, height: 150, background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`, fontSize: 60 }}
        >
          🎙️
        </div>
        {texts.eyebrow && <Pill color={theme.accent}>{texts.eyebrow}</Pill>}
        <Heading data={data} style={{ fontSize: 60, fontWeight: 800 }}>{texts.heading}</Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 22, maxWidth: 700 }}>{texts.subheading}</Body>}
        {texts.footer && <div style={{ fontSize: 17, opacity: 0.8 }}>🎧 {texts.footer}</div>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 12 — Course List
   ============================================================ */
export function T12_CourseList({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div
        className="absolute right-0 top-0 bottom-0 w-2/5"
        style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})` }}
      />
      <div className="absolute inset-0 flex flex-col justify-center px-16 gap-5" style={{ maxWidth: 720 }}>
        {texts.eyebrow && <span style={{ color: theme.accent, fontWeight: 700, letterSpacing: 2 }}>{texts.eyebrow}</span>}
        <Heading data={data} style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.05 }}>{texts.heading}</Heading>
        <div className="flex flex-col gap-3 mt-2">
          {[texts.feature1, texts.feature2, texts.feature3].map((f, i) => (
            <div key={i} className="flex items-center gap-3" style={{ fontSize: 20 }}>
              <span
                style={{ width: 28, height: 28, borderRadius: 8, background: theme.accent, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}
              >
                ✓
              </span>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 13 — Quote Poster
   ============================================================ */
export function T13_Quote({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-20 gap-6">
        <div style={{ fontSize: 120, lineHeight: 0.5, color: theme.accent, fontFamily: "Georgia, serif" }}>“</div>
        <Heading
          data={{ ...data, fonts: { ...data.fonts, heading: "Playfair Display" as any } }}
          style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.15, maxWidth: 900, fontStyle: "italic" }}
        >
          {texts.heading}
        </Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 22, opacity: 0.85 }}>— {texts.subheading}</Body>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 14 — Product Showcase
   ============================================================ */
export function T14_Product({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 grid grid-cols-2 items-center px-16 gap-10">
        <div className="flex flex-col gap-4">
          {texts.badge && <Pill color={theme.accent2}>{texts.badge}</Pill>}
          <Heading data={data} style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.05 }}>{texts.heading}</Heading>
          {texts.subheading && <Body data={data} style={{ fontSize: 20 }}>{texts.subheading}</Body>}
          <div className="flex gap-3 mt-2">
            {[texts.feature1, texts.feature2].map((f, i) => (
              <span key={i} style={{ fontSize: 15, padding: "6px 12px", borderRadius: 8, background: "rgba(255,255,255,0.12)" }}>{f}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="rounded-3xl overflow-hidden" style={{ width: 380, height: 380, boxShadow: "0 30px 60px rgba(0,0,0,0.3)" }}>
            <Photo src={data.images.main} placeholder="Product image" style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 15 — Event Ticket
   ============================================================ */
export function T15_Event({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div
        className="absolute inset-0 m-10 rounded-3xl overflow-hidden flex flex-col"
        style={{ border: `2px solid ${theme.accent}` }}
      >
        <div className="h-2" style={{ background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` }} />
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 px-12">
          {texts.eyebrow && <Pill color={theme.accent}>{texts.eyebrow}</Pill>}
          <Heading data={data} style={{ fontSize: 64, fontWeight: 900 }}>{texts.heading}</Heading>
          {texts.subheading && <Body data={data} style={{ fontSize: 22 }}>{texts.subheading}</Body>}
        </div>
        <div className="flex items-center justify-between px-10 py-5" style={{ background: "rgba(255,255,255,0.06)" }}>
          <Logo src={data.images.logo} />
          {texts.footer && <span style={{ fontSize: 16, opacity: 0.85 }}>{texts.footer}</span>}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 16 — Split Color Halves
   ============================================================ */
export function T16_SplitHalves({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0 grid grid-cols-2">
        <div style={{ background: theme.accent }} className="flex flex-col items-center justify-center text-center px-10 gap-4">
          {texts.eyebrow && <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 700, letterSpacing: 2 }}>{texts.eyebrow}</span>}
          <Heading data={data} style={{ fontSize: 60, fontWeight: 800, color: "#fff" }}>{texts.heading}</Heading>
        </div>
        <div style={{ background: theme.bgFrom }} className="flex flex-col items-center justify-center text-center px-10 gap-4">
          {texts.subheading && <Body data={data} style={{ fontSize: 22, color: theme.text }}>{texts.subheading}</Body>}
          {texts.footer && <div style={{ fontSize: 16, opacity: 0.7 }}>{texts.footer}</div>}
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 17 — Magazine Masthead
   ============================================================ */
export function T17_Magazine({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div className="absolute inset-0 flex flex-col">
        <div className="flex items-center justify-between px-12 pt-10">
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3 }}>ISSUE Nº 01</span>
          {texts.eyebrow && <Pill color={theme.accent}>{texts.eyebrow}</Pill>}
        </div>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 px-12">
          <Heading
            data={{ ...data, fonts: { ...data.fonts, heading: "Bebas Neue" as any } }}
            style={{ fontSize: 130, fontWeight: 400, lineHeight: 0.9, letterSpacing: 2 }}
          >
            {texts.heading}
          </Heading>
          {texts.subheading && <Body data={data} style={{ fontSize: 22, maxWidth: 700 }}>{texts.subheading}</Body>}
        </div>
        <div className="px-12 pb-10 flex justify-center">
          <Logo src={data.images.logo} />
        </div>
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 18 — Soft Pastel
   ============================================================ */
export function T18_Pastel({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#fdf2f8,#e0e7ff)" }} />
      <div
        className="absolute -top-16 -left-16 w-72 h-72 rounded-full"
        style={{ background: theme.accent, opacity: 0.25, filter: "blur(10px)" }}
      />
      <div
        className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full"
        style={{ background: theme.accent2, opacity: 0.25, filter: "blur(10px)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-5 px-20" style={{ color: "#1f2937" }}>
        {texts.badge && <Pill color={theme.accent}>{texts.badge}</Pill>}
        <Heading data={data} style={{ fontSize: 72, fontWeight: 800, color: "#111827" }}>{texts.heading}</Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 24, color: "#4b5563", maxWidth: 760 }}>{texts.subheading}</Body>}
        {texts.footer && <div style={{ fontSize: 17, color: "#6b7280" }}>{texts.footer}</div>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 19 — Tech Grid
   ============================================================ */
export function T19_TechGrid({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  // subtle dot grid background
  const dotBg = {
    backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
    backgroundSize: "24px 24px",
  };
  return (
    <CoverSurface data={data}>
      <div className="absolute inset-0" style={{ background: theme.bgFrom }} />
      <div className="absolute inset-0" style={dotBg} />
      <div
        className="absolute top-1/2 left-1/4 w-40 h-40 rounded-2xl rotate-12"
        style={{ background: theme.accent, opacity: 0.25, filter: "blur(8px)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-5 px-16">
        <div
          className="px-4 py-1 rounded-md text-xs font-mono mb-1"
          style={{ background: theme.accent, color: "#fff", letterSpacing: 2 }}
        >
          {texts.eyebrow || "DEV"}
        </div>
        <Heading
          data={{ ...data, fonts: { ...data.fonts, heading: "Space Grotesk" as any } }}
          style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.0 }}
        >
          {texts.heading}
        </Heading>
        {texts.subheading && <Body data={data} style={{ fontSize: 22, maxWidth: 720, fontFamily: "monospace" }}>{texts.subheading}</Body>}
      </div>
    </CoverSurface>
  );
}

/* ============================================================
   TEMPLATE 20 — Creative Collage
   ============================================================ */
export function T20_Collage({ data }: { data: CoverData }) {
  const { theme, texts } = data;
  return (
    <CoverSurface data={data}>
      <GradientBg data={data} />
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-3 p-8">
        <div className="col-span-7 row-span-4 rounded-2xl overflow-hidden">
          <Photo src={data.images.main} placeholder="Main" />
        </div>
        <div className="col-span-5 row-span-2 rounded-2xl overflow-hidden" style={{ background: theme.accent }} />
        <div className="col-span-5 row-span-2 rounded-2xl overflow-hidden">
          <Photo src={data.images.secondary} placeholder="Secondary" />
        </div>
        <div className="col-span-4 row-span-2 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)" }}>
          <Logo src={data.images.logo} />
        </div>
        <div className="col-span-8 row-span-2 flex flex-col justify-center px-6 gap-2">
          <Heading data={data} style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.0 }}>{texts.heading}</Heading>
          {texts.subheading && <Body data={data} style={{ fontSize: 17 }}>{texts.subheading}</Body>}
        </div>
      </div>
      {texts.badge && (
        <div className="absolute top-6 left-6">
          <Pill color={theme.accent2}>{texts.badge}</Pill>
        </div>
      )}
    </CoverSurface>
  );
}
