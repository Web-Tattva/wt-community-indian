"use client";

import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, List, MapPin } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Image } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { eventPath } from "@/lib/routes";
import type { ImageData, UiStrings } from "@/lib/schema";

export type EventSummaryItem = {
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  summary: string;
  image: ImageData;
  entryType: "Free RSVP" | "Seva Pass";
  passPriceInr: number;
  capacity: number;
  registered: number;
};

type EventsExplorerProps = {
  events: EventSummaryItem[];
  copy: UiStrings["events"];
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDateDisplay(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function EventsExplorer({ events, copy }: EventsExplorerProps) {
  const [view, setView] = useState<"list" | "calendar">("list");
  const [category, setCategory] = useState<string>(copy.allCategories);

  // Start calendar on the month of the first upcoming event
  const initialDate = events[0] ? new Date(`${events[0].date}T00:00:00`) : new Date();
  const [monthCursor, setMonthCursor] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );
  const [selectedDay, setSelectedDay] = useState<string | null>(events[0]?.date ?? null);

  const categories = useMemo(
    () => [copy.allCategories, ...Array.from(new Set(events.map((e) => e.category)))],
    [events, copy.allCategories],
  );

  const filtered = useMemo(
    () =>
      category === copy.allCategories ? events : events.filter((e) => e.category === category),
    [events, category, copy.allCategories],
  );

  const year = monthCursor.getFullYear();
  const month = monthCursor.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventsByDate = useMemo(() => {
    const map = new Map<string, EventSummaryItem[]>();
    for (const ev of filtered) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [filtered]);

  const monthLabel = monthCursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const selectedDayEvents = selectedDay ? eventsByDate.get(selectedDay) ?? [] : [];

  return (
    <div className="space-y-8">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by category">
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

        <div className="inline-flex rounded-xl border bg-card p-1" role="group" aria-label="Switch view">
          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium ${
              view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            <List className="size-4" aria-hidden="true" />
            {copy.listView}
          </button>
          <button
            type="button"
            onClick={() => setView("calendar")}
            aria-pressed={view === "calendar"}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium ${
              view === "calendar" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            <CalendarIcon className="size-4" aria-hidden="true" />
            {copy.calendarView}
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((ev) => {
            const spots = Math.max(0, ev.capacity - ev.registered);
            return (
              <article
                key={ev.slug}
                className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-16/9 w-full overflow-hidden bg-muted">
                  <Image
                    image={ev.image}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background/90">
                    {ev.category}
                  </Badge>
                  <Badge variant="secondary" className="absolute top-3 right-3">
                    {ev.passPriceInr > 0 ? `${copy.sevaPassLabel} ₹${ev.passPriceInr}` : copy.freeEntry}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                    {formatDateDisplay(ev.date)} • {ev.time}
                  </p>
                  <h3 className="mt-1.5 font-heading text-xl font-semibold text-card-foreground">
                    <Link href={eventPath(ev.slug)} className="hover:text-primary transition-colors">
                      {ev.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{ev.summary}</p>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{ev.venue}</span>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      {spots} {copy.spotsLeft}
                    </span>
                    <Button asChild className="h-10">
                      <Link href={eventPath(ev.slug)}>{copy.rsvpCta}</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border bg-card p-5 shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-heading text-lg font-semibold">{monthLabel}</h3>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Previous month"
                  onClick={() => setMonthCursor(new Date(year, month - 1, 1))}
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next month"
                  onClick={() => setMonthCursor(new Date(year, month + 1, 1))}
                >
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground pb-2">
              {WEEKDAYS.map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <div key={`empty-${i}`} className="h-11" />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const dayEvents = eventsByDate.get(iso) ?? [];
                const hasEvents = dayEvents.length > 0;
                const isSelected = selectedDay === iso;

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDay(iso)}
                    aria-pressed={isSelected}
                    className={`relative flex h-11 flex-col items-center justify-center rounded-lg text-sm transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground font-semibold"
                        : hasEvents
                          ? "bg-accent text-accent-foreground font-semibold hover:bg-primary/15"
                          : "hover:bg-muted"
                    }`}
                  >
                    <span>{day}</span>
                    {hasEvents ? (
                      <span
                        className={`mt-0.5 size-1.5 rounded-full ${
                          isSelected ? "bg-primary-foreground" : "bg-primary"
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm lg:col-span-5">
            <h3 className="font-heading text-lg font-semibold">
              {selectedDay ? formatDateDisplay(selectedDay) : copy.calendarView}
            </h3>
            {selectedDayEvents.length > 0 ? (
              <div className="mt-4 space-y-4">
                {selectedDayEvents.map((ev) => (
                  <div key={ev.slug} className="rounded-xl border bg-surface/60 p-4 space-y-2">
                    <Badge variant="secondary">{ev.category}</Badge>
                    <h4 className="font-heading text-base font-semibold">{ev.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {ev.time} • {ev.venue}
                    </p>
                    <p className="text-sm text-muted-foreground">{ev.summary}</p>
                    <Button asChild size="sm" className="mt-2 h-10 w-full">
                      <Link href={eventPath(ev.slug)}>{copy.rsvpCta}</Link>
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">{copy.noEventsDay}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
