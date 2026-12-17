"use client";

import { Calendar } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type FestivalCountdownProps = {
  targetDate: string;
  labels: {
    days: string;
    hours: string;
    mins: string;
    secs: string;
  };
  eventHref: string;
  ctaLabel: string;
  eventDateFormatted: string;
};

type TimeLeft = { days: number; hours: number; mins: number; secs: number };

function calcTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(`${targetIso}T17:30:00+05:30`).getTime();
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export function FestivalCountdown({
  targetDate,
  labels,
  eventHref,
  ctaLabel,
  eventDateFormatted,
}: FestivalCountdownProps) {
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const tick = () => {
      setMounted(true);
      setTime(calcTimeLeft(targetDate));
    };
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [targetDate]);

  const boxes = [
    { value: mounted ? String(time.days).padStart(2, "0") : "--", label: labels.days },
    { value: mounted ? String(time.hours).padStart(2, "0") : "--", label: labels.hours },
    { value: mounted ? String(time.mins).padStart(2, "0") : "--", label: labels.mins },
    { value: mounted ? String(time.secs).padStart(2, "0") : "--", label: labels.secs },
  ];

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {boxes.map((b) => (
          <div
            key={b.label}
            className="flex min-w-16 flex-col items-center rounded-xl border bg-background px-3 py-3 text-center shadow-sm"
          >
            <span className="font-heading text-2xl font-bold text-primary tabular-nums sm:text-3xl">
              {b.value}
            </span>
            <span className="mt-0.5 text-xs font-medium text-muted-foreground">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start gap-2 sm:items-end">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Calendar className="size-3.5 text-highlight" aria-hidden="true" />
          <span>{eventDateFormatted}</span>
        </div>
        <Button asChild size="lg" className="h-11">
          <Link href={eventHref}>{ctaLabel}</Link>
        </Button>
      </div>
    </div>
  );
}
