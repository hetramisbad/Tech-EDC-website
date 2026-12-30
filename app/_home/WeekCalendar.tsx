"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Icon, SmartLink } from "@/components";
import { site } from "@/content/site";
import { calendarCopy as copy, events } from "@/content/meetings";

const DAY = 24 * 60 * 60 * 1000;
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Week view of content/meetings.ts `events`. Dates fill in on the client, since the page is built ahead of time. */
export function WeekCalendar() {
  const [today, setToday] = useState<Date | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    // Set once after mount: the visitor's date is unknown when the page is built.
    const id = requestAnimationFrame(() => setToday(new Date()));
    return () => cancelAnimationFrame(id);
  }, []);

  const sunday = today && addDays(today, offset * 7 - today.getDay());
  const days = Array.from({ length: 7 }, (_, i) => (sunday ? addDays(sunday, i) : null));
  const inWeek = sunday
    ? events
        .map((e) => ({ ...e, at: new Date(e.start) }))
        .filter((e) => e.at >= sunday && e.at.getTime() < sunday.getTime() + 7 * DAY)
        .sort((a, b) => a.at.getTime() - b.at.getTime())
    : [];

  const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-control text-fg transition-colors duration-150 hover:bg-border";

  return (
    <section aria-label={copy.label} className="rounded-card border border-border-strong bg-bg-plain p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-1 pb-3 sm:gap-2">
        <button
          type="button"
          onClick={() => setOffset(0)}
          className="h-11 cursor-pointer rounded-control border border-border-hover px-5 text-sm font-semibold text-fg transition-colors duration-150 hover:bg-border"
        >
          {copy.today}
        </button>
        <button type="button" aria-label={copy.prev} onClick={() => setOffset((o) => o - 1)} className={arrow}>
          <Icon name="chevron-left" size={18} />
        </button>
        <button type="button" aria-label={copy.next} onClick={() => setOffset((o) => o + 1)} className={arrow}>
          <Icon name="chevron-right" size={18} />
        </button>
        <p aria-live="polite" className="min-h-7 text-lg font-medium text-fg">
          {sunday && range(sunday, addDays(sunday, 6))}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-control bg-bg">
        <ol className="grid grid-cols-7">
          {days.map((d, i) => (
            <li key={i} className={clsx("flex min-h-72 min-w-0 flex-col items-center gap-2 px-0.5 py-4 sm:min-h-96", i > 0 && "border-l border-border")}>
              <span className="text-xs font-semibold text-fg-muted">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i]}</span>
              <span
                className={clsx(
                  "flex size-9 items-center justify-center rounded-control text-lg font-medium sm:size-11 sm:text-lead",
                  d && today && sameDay(d, today) ? "bg-accent-brand text-fg-inverse" : "text-fg",
                )}
              >
                {d?.getDate()}
              </span>
              {inWeek
                .filter((e) => d && sameDay(e.at, d))
                .map((e) => (
                  <span key={e.start + e.title} className="w-full rounded-sm bg-accent-soft p-1.5 text-xs break-words text-fg sm:p-2">
                    <strong className="block font-semibold">{e.title}</strong>
                    {e.at.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                    {e.where && <span className="block text-fg-muted">{e.where}</span>}
                  </span>
                ))}
            </li>
          ))}
        </ol>
        {sunday && inWeek.length === 0 && (
          <p className="absolute inset-x-6 bottom-10 mx-auto max-w-sm rounded-control border border-border bg-bg px-5 py-4 text-center text-base text-fg-muted">
            {copy.empty}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3 text-sm text-fg-muted">
        <p>{copy.footer}</p>
        <SmartLink href={site.links.luma} className="font-medium text-accent underline-offset-4 hover:underline">
          {copy.more}
        </SmartLink>
      </div>
    </section>
  );
}

function range(a: Date, b: Date) {
  const m = (d: Date) => d.toLocaleDateString("en-US", { month: "short" });
  if (a.getFullYear() !== b.getFullYear()) return `${m(a)} ${a.getFullYear()} – ${m(b)} ${b.getFullYear()}`;
  if (a.getMonth() !== b.getMonth()) return `${m(a)} – ${m(b)} ${b.getFullYear()}`;
  return a.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}
