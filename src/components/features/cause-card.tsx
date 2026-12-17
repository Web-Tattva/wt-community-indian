import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Icon, Image } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { causePath } from "@/lib/routes";
import type { Cause, UiStrings } from "@/lib/schema";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

type CauseCardProps = {
  cause: Cause;
  copy: UiStrings["causes"];
  learnMoreLabel: string;
};

export function CauseCard({ cause, copy, learnMoreLabel }: CauseCardProps) {
  const pct = Math.min(100, Math.round((cause.raisedInr / cause.goalInr) * 100));

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
        <Image
          image={cause.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover"
        />
        <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background/90">
          {cause.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-primary">
          <Icon name={cause.icon} className="size-4 shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-wider text-highlight">
            {cause.supporters} {copy.supportersLabel}
          </span>
        </div>

        <h3 className="mt-2 font-heading text-xl font-semibold text-card-foreground">
          <Link href={causePath(cause.slug)} className="hover:text-primary transition-colors">
            {cause.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cause.summary}</p>

        {/* Donation progress bar */}
        <div className="mt-5 space-y-2">
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold text-card-foreground tabular-nums">
              ₹{inr.format(cause.raisedInr)}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {copy.raisedOf} ₹{inr.format(cause.goalInr)} ({pct}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${cause.title}: ${pct}%`}
            className="h-2.5 w-full overflow-hidden rounded-full bg-secondary"
          >
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <Button asChild className="h-10 flex-1">
            <Link href={`/donate?cause=${cause.slug}`}>{copy.donateCta}</Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <Link href={causePath(cause.slug)} className="inline-flex items-center gap-1.5">
              {learnMoreLabel}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
