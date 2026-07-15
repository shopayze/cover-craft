"use client";

import React from "react";
import Link from "next/link";
import { TemplateEntry } from "@/lib/templates";
import { makeDefaultData, ensureFonts } from "@/lib/fonts";
import { useEffect, useMemo } from "react";

export function TemplateCard({ template }: { template: TemplateEntry }) {
  const { meta } = template;
  const data = useMemo(
    () => makeDefaultData(meta.texts, meta.images, meta.defaultTheme, meta.defaultFonts),
    [meta]
  );

  useEffect(() => {
    ensureFonts([data.fonts.heading, data.fonts.body]);
  }, [data.fonts.heading, data.fonts.body]);

  const Render = template.render;

  return (
    <Link
      href={`/templates/${meta.id}`}
      className="group block rounded-xl border bg-card overflow-hidden transition hover:shadow-lg hover:-translate-y-0.5"
    >
      <div className="aspect-video overflow-hidden bg-muted">
        <div className="scale-[0.5] origin-top-left w-[200%] h-[200%] pointer-events-none">
          <Render data={data} />
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{meta.name}</h3>
          <span className="text-[11px] uppercase tracking-wide text-muted-foreground bg-muted px-2 py-0.5 rounded">
            {meta.category}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{meta.description}</p>
      </div>
    </Link>
  );
}
