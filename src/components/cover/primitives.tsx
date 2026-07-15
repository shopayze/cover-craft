import React from "react";
import { CoverData } from "@/lib/types";
import { cssFont } from "@/lib/fonts";

/** Standard 1200x675 (16:9) cover surface wrapper. */
export function CoverSurface({
  children,
  data,
  className = "",
  style,
}: {
  children: React.ReactNode;
  data: CoverData;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width: "100%",
        aspectRatio: "16 / 9",
        fontFamily: cssFont(data.fonts.body),
        color: data.theme.text,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Heading({
  data,
  children,
  style,
  className = "",
}: {
  data: CoverData;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        fontFamily: cssFont(data.fonts.heading),
        color: data.theme.text,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Body({
  data,
  children,
  style,
  className = "",
}: {
  data: CoverData;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        fontFamily: cssFont(data.fonts.body),
        color: data.theme.muted,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Gradient background helper. */
export function GradientBg({ data, style }: { data: CoverData; style?: React.CSSProperties }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(135deg, ${data.theme.bgFrom}, ${data.theme.bgTo})`,
        ...style,
      }}
    />
  );
}

/** Photo fills given style box with object-fit cover. */
export function Photo({
  src,
  placeholder,
  style,
  className = "",
}: {
  src: string | null;
  placeholder?: string;
  style?: React.CSSProperties;
  className?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`object-cover ${className}`}
        style={{ width: "100%", height: "100%", ...style }}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        background: "rgba(255,255,255,0.08)",
        border: "1px dashed rgba(255,255,255,0.25)",
        color: "rgba(255,255,255,0.5)",
        fontSize: 13,
        ...style,
      }}
    >
      {placeholder ?? "Image"}
    </div>
  );
}

/** Brand logo placeholder. */
export function Logo({ src, style }: { src: string | null; style?: React.CSSProperties }) {
  if (src) {
    return (
      <img
        src={src}
        alt="logo"
        style={{ objectFit: "contain", ...style }}
        className="rounded-md"
      />
    );
  }
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 10,
        background: "rgba(255,255,255,0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: 18,
        ...style,
      }}
    >
      ★
    </div>
  );
}

/** A pill badge. */
export function Pill({
  children,
  color,
  style,
}: {
  children: React.ReactNode;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 14px",
        borderRadius: 999,
        background: color,
        color: "#fff",
        fontWeight: 700,
        fontSize: 14,
        letterSpacing: 1,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
