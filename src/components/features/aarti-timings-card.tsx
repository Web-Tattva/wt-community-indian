import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

import { Icon } from "@/components/primitives";
import type { Link as LinkType, TimingsData } from "@/lib/schema";

type AartiTimingsCardProps = {
  title: string;
  items: TimingsData["daily"];
  link: LinkType;
};

export function AartiTimingsCard({ title, items, link }: AartiTimingsCardProps) {
  const highlighted = items.filter((item) => item.highlight).slice(0, 4);
  const shown = highlighted.length > 0 ? highlighted : items.slice(0, 4);

  return (
    <div className="rounded-2xl border bg-card/95 p-6 shadow-md">
      <div className="flex items-center justify-between gap-3 border-b pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Clock className="size-4" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-lg font-semibold text-card-foreground">{title}</h2>
        </div>
      </div>

      <ul className="mt-4 divide-y">
        {shown.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3 min-w-0">
              <Icon name={item.icon} className="size-4 shrink-0 text-highlight" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-card-foreground">{item.name}</p>
                {item.sanskritName ? (
                  <p className="text-xs text-muted-foreground">{item.sanskritName}</p>
                ) : null}
              </div>
            </div>
            <span className="shrink-0 rounded-md bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground tabular-nums">
              {item.time}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t pt-4">
        <Link
          href={link.href}
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          {link.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
