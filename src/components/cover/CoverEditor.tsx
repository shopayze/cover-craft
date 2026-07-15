"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CoverData } from "@/lib/types";
import { getTemplate, TemplateEntry } from "@/lib/templates";
import { makeDefaultData, ensureFonts } from "@/lib/fonts";
import { exportCoverToPng } from "@/lib/export";
import { Button } from "@/components/ui/button";
import { ControlPanel } from "./ControlPanel";
import { toast } from "sonner";

export function CoverEditor({ templateId }: { templateId: string }) {
  const template = getTemplate(templateId) as TemplateEntry;
  const { meta } = template;
  const [data, setData] = useState<CoverData>(() =>
    makeDefaultData(meta.texts, meta.images, meta.defaultTheme, meta.defaultFonts)
  );
  const previewRef = useRef<HTMLDivElement>(null);

  // Ensure required Google fonts are loaded whenever fonts change.
  useEffect(() => {
    ensureFonts([data.fonts.heading, data.fonts.body]);
  }, [data.fonts.heading, data.fonts.body]);

  const Render = template.render;
  const preview = useMemo(
    () => <Render data={data} />,
    [Render, data]
  );

  const handleExport = async () => {
    if (!previewRef.current) return;
    try {
      await exportCoverToPng(previewRef.current, `${meta.id}-cover.png`, 2);
      toast.success("Cover exported as PNG");
    } catch (e) {
      console.error(e);
      toast.error("Export failed — see console");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
      {/* Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{meta.name}</h2>
            <p className="text-sm text-muted-foreground">{meta.description}</p>
          </div>
          <Button onClick={handleExport}>⬇ Generate & Download PNG</Button>
        </div>
        <div className="rounded-xl border bg-muted/30 p-4 flex items-center justify-center">
          {/* Fixed 16:9 canvas, scaled responsively */}
          <div ref={previewRef} className="w-full max-w-3xl">
            {preview}
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Export is rendered at 2× resolution (2400×1350px). All processing happens in your browser — no uploads.
        </p>
      </div>

      {/* Controls */}
      <aside className="rounded-xl border bg-card p-5 max-h-[80vh] overflow-y-auto">
        <ControlPanel data={data} onChange={setData} texts={meta.texts} images={meta.images} />
      </aside>
    </div>
  );
}
