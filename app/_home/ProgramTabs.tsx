"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import clsx from "clsx";
import { Icon, SmartLink, type IconName } from "@/components";

export type ProgramTab = { slug: string; name: string; summary: string; href: string; icon: IconName; art: ReactNode };

/** Three tabs over a sliding underline; the panel is a drawing beside a short description. Arrow keys move between tabs. */
export function ProgramTabs({ tabs, label, cta }: { tabs: ProgramTab[]; label: string; cta: string }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const n = tabs.length;
    const next =
      e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="relative">
        <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="grid grid-cols-3">
          {tabs.map((t, i) => (
            <button
              key={t.slug}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="flex cursor-pointer flex-col items-center justify-center gap-2 px-1 py-4 text-sm font-bold text-fg-muted transition-colors duration-150 hover:text-fg aria-selected:text-fg sm:flex-row sm:gap-3 sm:text-lead"
            >
              <Icon name={t.icon} size={24} className={clsx("transition-colors", i === active && "text-accent")} />
              {t.name}
            </button>
          ))}
        </div>
        <div aria-hidden className="h-1 overflow-hidden rounded-full bg-border">
          <div
            className="h-full w-1/3 rounded-full bg-(image:--brand-gradient) transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
        </div>
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.slug}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="mt-8 overflow-hidden rounded-card border border-border shadow-[var(--shadow-card)]"
        >
          <div className="grid lg:min-h-120 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <div aria-hidden className="dot-grid flex items-center justify-center px-6 py-10 text-fg-secondary">
              <div className="w-full max-w-md">{t.art}</div>
            </div>
            <div className="flex flex-col justify-between gap-10 border-t border-border bg-bg-plain p-7 sm:p-8 lg:border-t-0 lg:border-l">
              <p className="text-lg text-fg sm:text-lead">{t.summary}</p>
              <SmartLink
                href={t.href}
                className="inline-flex min-h-11 items-center gap-2 self-start text-lg font-medium text-accent underline-offset-4 hover:underline"
              >
                {cta}
                <span className="visually-hidden"> about {t.name}</span>
                <Icon name="arrow-right" size={18} />
              </SmartLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
