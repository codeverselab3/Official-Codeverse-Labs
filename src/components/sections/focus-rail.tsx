"use client";

import { useEffect, useRef } from "react";

/**
 * Memberi fokus visual pada satu section pada satu waktu: section yang paling
 * dekat dengan tengah viewport tampil penuh, sisanya meredup dan bergeser.
 * Tidak mengunci scroll; pengguna tetap bebas menggulir.
 */
export function FocusRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;

    const sections = Array.from(rail.querySelectorAll<HTMLElement>(":scope > section"));
    if (sections.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const section of sections) section.dataset.focused = "true";
      rail.dataset.focusReady = "true";
      return;
    }

    let frame = 0;

    const update = () => {
      const middle = window.innerHeight * 0.5;
      let active: HTMLElement | null = null;
      let closest = Number.POSITIVE_INFINITY;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - middle);
        if (distance < closest) {
          closest = distance;
          active = section;
        }
      }

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        section.dataset.focused = section === active ? "true" : "false";
        section.dataset.position =
          section === active ? "active" : rect.top > middle ? "before" : "after";
      }

      rail.dataset.focusReady = "true";
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} data-focus-rail>
      {children}
    </div>
  );
}
