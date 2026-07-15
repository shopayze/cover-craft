"use client";

import React, { useMemo, useState } from "react";
import { TEMPLATES } from "@/lib/templates";
import { TemplateCard } from "@/components/cover/TemplateCard";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", ...Array.from(new Set(TEMPLATES.map((t) => t.meta.category)))];

export default function Home() {
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () => (cat === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.meta.category === cat)),
    [cat]
  );

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 80% at 20% 0%, rgba(99,102,241,0.25), transparent), radial-gradient(50% 70% at 90% 20%, rgba(236,72,153,0.22), transparent)",
          }}
        />
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium mb-5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs">
              ◆
            </span>
            CoverCraft — Cover Image Generator
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight">
            Generate stunning cover images for your projects
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Pick from 20 professionally designed templates, upload your images, set your
            copy &amp; brand colors, then export a crisp 2400×1350 PNG — entirely in your
            browser.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href="#templates">
              <Button size="lg">Browse {TEMPLATES.length} templates</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">All Templates</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium border transition ${
                    cat === c
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((t) => (
              <TemplateCard key={t.meta.id} template={t} />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-muted-foreground">
          Built with Next.js, Tailwind CSS &amp; shadcn/ui. Covers render and export
          client-side — your images never leave the browser.
        </div>
      </footer>
    </main>
  );
}
