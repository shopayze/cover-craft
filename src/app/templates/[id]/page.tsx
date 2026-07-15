import { notFound } from "next/navigation";
import Link from "next/link";
import { getTemplate, TEMPLATES } from "@/lib/templates";
import { CoverEditor } from "@/components/cover/CoverEditor";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ id: t.meta.id }));
}

export default async function TemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const template = getTemplate(id);
  if (!template) notFound();

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              ◆
            </span>
            CoverCraft
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              ← All templates
            </Button>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <CoverEditor templateId={id} />
      </div>
    </main>
  );
}
