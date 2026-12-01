"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AudienceTab {
  id: string;
  label: string;
  panel: ReactNode;
}

interface AudienceTabsProps {
  tabs: AudienceTab[];
  /** Accessible name of the tab list */
  label: string;
}

/**
 * ARIA tabs styled as an M3 segmented button. Every panel is server-rendered (hidden ones too, so
 * crawlers see them); the selected tab is mirrored in the URL hash so it can be linked.
 */
export default function AudienceTabs({ tabs, label }: AudienceTabsProps) {
  const [selected, setSelected] = useState(tabs[0]?.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (tabs.some((tab) => tab.id === id)) setSelected(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const select = (index: number, focus = false) => {
    const tab = tabs[index];
    if (!tab) return;
    setSelected(tab.id);
    // Keeps Next's router state in history.state
    window.history.replaceState(window.history.state, "", `#${tab.id}`);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const current = tabs.findIndex((tab) => tab.id === selected);
    const last = tabs.length - 1;
    const target = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="border-outline mx-auto grid w-full max-w-md grid-cols-2 rounded-full border"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === selected;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${tab.id}-tab`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                "state-layer touch-target type-label-large flex h-10 cursor-pointer items-center justify-center px-3 not-first:border-l first:rounded-l-full last:rounded-r-full",
                "border-outline outline-primary ease-standard transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 motion-reduce:transition-none",
                isSelected
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-surface",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${tab.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${tab.id}-tab`}
          hidden={tab.id !== selected}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
