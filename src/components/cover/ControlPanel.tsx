"use client";

import React from "react";
import { CoverData, TextSlot, ImageSlot, FontChoice, FONT_CHOICES } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TEXT_LABELS: Record<TextSlot, string> = {
  eyebrow: "Eyebrow / Label",
  heading: "Heading",
  subheading: "Subheading",
  feature1: "Feature 1",
  feature2: "Feature 2",
  feature3: "Feature 3",
  badge: "Badge",
  footer: "Footer",
};

const IMAGE_LABELS: Record<ImageSlot, string> = {
  main: "Main Image",
  logo: "Logo",
  secondary: "Secondary Image",
};

const COLOR_FIELDS: { key: keyof CoverData["theme"]; label: string }[] = [
  { key: "bgFrom", label: "Background (from)" },
  { key: "bgTo", label: "Background (to)" },
  { key: "accent", label: "Accent" },
  { key: "accent2", label: "Accent 2" },
  { key: "text", label: "Text" },
  { key: "muted", label: "Muted Text" },
];

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ControlPanel({
  data,
  onChange,
  texts,
  images,
}: {
  data: CoverData;
  onChange: (next: CoverData) => void;
  texts: TextSlot[];
  images: ImageSlot[];
}) {
  const setText = (slot: TextSlot, value: string) =>
    onChange({ ...data, texts: { ...data.texts, [slot]: value } });

  const setImage = async (slot: ImageSlot, file: File | null) => {
    if (!file) {
      onChange({ ...data, images: { ...data.images, [slot]: null } });
      return;
    }
    const url = await readFileAsDataURL(file);
    onChange({ ...data, images: { ...data.images, [slot]: url } });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Text controls */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Text
        </h3>
        {texts.map((slot) => (
          <div key={slot} className="space-y-1.5">
            <Label htmlFor={`text-${slot}`}>{TEXT_LABELS[slot]}</Label>
            <Input
              id={`text-${slot}`}
              value={data.texts[slot]}
              onChange={(e) => setText(slot, e.target.value)}
              placeholder={TEXT_LABELS[slot]}
            />
          </div>
        ))}
      </section>

      {/* Image controls */}
      {images.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Images
          </h3>
          {images.map((slot) => (
            <div key={slot} className="space-y-1.5">
              <Label htmlFor={`img-${slot}`}>{IMAGE_LABELS[slot]}</Label>
              <Input
                id={`img-${slot}`}
                type="file"
                accept="image/*"
                onChange={(e) => setImage(slot, e.target.files?.[0] ?? null)}
              />
              {data.images[slot] && (
                <img
                  src={data.images[slot] as string}
                  alt=""
                  className="mt-1 h-16 w-16 rounded-md object-cover border"
                />
              )}
            </div>
          ))}
        </section>
      )}

      {/* Theme colors */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Theme Colors
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {COLOR_FIELDS.map(({ key, label }) => (
            <div key={key} className="space-y-1.5">
              <Label>{label}</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={data.theme[key]}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      theme: { ...data.theme, [key]: e.target.value },
                    })
                  }
                  className="h-9 w-9 rounded border cursor-pointer bg-transparent"
                />
                <Input
                  value={data.theme[key]}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      theme: { ...data.theme, [key]: e.target.value },
                    })
                  }
                  className="font-mono text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fonts */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Fonts (Google Fonts)
        </h3>
        <div className="space-y-1.5">
          <Label>Heading Font</Label>
          <Select
            value={data.fonts.heading}
            onValueChange={(v) =>
              onChange({ ...data, fonts: { ...data.fonts, heading: v as FontChoice } })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_CHOICES.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Body Font</Label>
          <Select
            value={data.fonts.body}
            onValueChange={(v) =>
              onChange({ ...data, fonts: { ...data.fonts, body: v as FontChoice } })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_CHOICES.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>
    </div>
  );
}
