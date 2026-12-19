"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/format";

const labels = {
  id: {
    enter: "Gulir untuk masuk",
    again: "Sekali lagi",
    skip: "Lewati",
    company: "Perusahaan Teknologi Independen",
  },
  en: {
    enter: "Scroll to enter",
    again: "Once more",
    skip: "Skip",
    company: "Independent Technology Company",
  },
} as const;

/**
 * Intro dua langkah saat halaman dimuat: wordmark dulu, lalu hero.
 * Scroll tetap milik pengguna (tanpa scroll-jacking) dan bisa dilewati.
 */
export function IntroGate() {
  const { locale } = useLocale();
  const copy = labels[locale];
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const cooling = useRef(false);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    setExiting(true);
    window.setTimeout(() => {
      setDone(true);
      document.getElementById("konten")?.focus();
    }, 900);
  }, []);

  const advance = useCallback(() => {
    if (cooling.current || exiting) return;
    cooling.current = true;
    window.setTimeout(() => {
      cooling.current = false;
    }, 750);

    if (step >= 1) finish();
    else setStep((value) => value + 1);
  }, [exiting, finish, step]);

  // Kunci scroll hanya selama intro berjalan.
  useEffect(() => {
    if (done || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  // Input scroll, sentuh, dan keyboard untuk maju satu langkah.
  useEffect(() => {
    if (done || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY > 0) advance();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        advance();
      }
    };
    let touchY = 0;
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      const y = event.touches[0]?.clientY ?? 0;
      if (touchY - y > 42) {
        advance();
        touchY = y;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    const focusTimer = window.setTimeout(() => skipRef.current?.focus(), 120);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.clearTimeout(focusTimer);
    };
  }, [advance, done]);

  if (done) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Codeverse Labs"
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-canvas px-6 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:hidden",
        exiting && "pointer-events-none -translate-y-full opacity-0",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-mesh opacity-80" />

      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className="absolute top-6 right-6 z-10 font-mono text-[11px] tracking-[0.18em] text-ink-500 uppercase transition-colors hover:text-ink-950"
      >
        {copy.skip}
      </button>

      <div
        className={cn(
          "relative flex flex-col items-center text-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
          step === 1 && "-translate-y-2",
        )}
      >
        <LogoMark className="size-14 sm:size-16" />
        <p className="mt-8 font-serif text-[clamp(2.8rem,9vw,7rem)] leading-none font-light tracking-[-0.04em] text-ink-950">
          Codeverse <span className="text-ink-500">Labs</span>
        </p>
        <p
          className={cn(
            "mt-6 font-mono text-[11px] tracking-[0.26em] text-ink-500 uppercase transition-all duration-700",
            step === 0 ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100",
          )}
        >
          {copy.company}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2" aria-hidden>
          {[0, 1].map((index) => (
            <span
              key={index}
              className={cn(
                "h-px w-9 transition-colors duration-500",
                index <= step ? "bg-ink-900" : "bg-ink-200",
              )}
            />
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] text-ink-500 uppercase">
          {step === 0 ? copy.enter : copy.again}
        </p>
      </div>
    </div>
  );
}
