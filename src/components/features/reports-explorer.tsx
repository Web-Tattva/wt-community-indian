"use client";

import { Check, Download, FileText } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ReportItem } from "@/lib/schema";

type ReportsExplorerProps = {
  reports: ReportItem[];
  allLabel: string;
  downloadLabel: string;
  previewLabel: string;
  downloadedNote: string;
};

export function ReportsExplorer({
  reports,
  allLabel,
  downloadLabel,
  previewLabel,
  downloadedNote,
}: ReportsExplorerProps) {
  const [category, setCategory] = useState(allLabel);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const categories = useMemo(
    () => [allLabel, ...Array.from(new Set(reports.map((r) => r.category)))],
    [reports, allLabel],
  );

  const filtered = useMemo(
    () => (category === allLabel ? reports : reports.filter((r) => r.category === category)),
    [reports, category, allLabel],
  );

  function triggerDownload(item: ReportItem) {
    const content = [
      item.title,
      `Category: ${item.category} | Year: ${item.year}`,
      "",
      item.summary,
      "",
      `${previewLabel}:`,
      ...item.highlights.map((h) => `- ${h}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.id}-summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedId(item.id);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter reports by category">
        {categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={`min-h-10 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:border-primary/60"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => {
          const isDone = downloadedId === item.id;
          return (
            <article key={item.id} className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="secondary">{item.category}</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {item.fileType} • {item.fileSize} • {item.year}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.summary}</p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border bg-surface/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                    {previewLabel}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button type="button" onClick={() => triggerDownload(item)} className="h-10">
                  {isDone ? (
                    <Check className="mr-2 size-4" aria-hidden="true" />
                  ) : (
                    <Download className="mr-2 size-4" aria-hidden="true" />
                  )}
                  {downloadLabel}
                </Button>
                {isDone ? (
                  <span role="status" className="text-xs font-medium text-success">
                    {downloadedNote}
                  </span>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
