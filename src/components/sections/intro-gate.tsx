"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/format";

const labels = {
  id: {
    company: "Perusahaan Teknologi Independen",
    dialog: "Intro Codeverse Labs. Gulir ke bawah untuk masuk.",
  },
  en: {
    company: "Independent Technology Company",
    dialog: "Codeverse Labs intro. Scroll down to enter.",
  },
} as const;

/**
 * Intro dua langkah saat halaman dimuat: wordmark dulu, lalu hero.
 * Tanpa tombol atau teks petunjuk; scroll tetap milik pengguna.
 */
export function IntroGate() {
  const { locale } = useLocale();
  const copy = labels[locale];
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const cooling = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const finish = useCallback(() => {
    document.documentElement.dataset.intro = "leaving";
    setExiting(true);
    window.setTimeout(() => {
      setDone(true);
      delete document.documentElement.dataset.intro;
      document.getElementById("konten")?.focus();
    }, 1050);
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
      if (event.key === "Escape") {
        finish();
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        overlayRef.current?.focus();
        return;
      }
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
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
    overlayRef.current?.focus();

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [advance, done, finish]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialog}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-canvas px-6 outline-none motion-reduce:hidden"
      style={{
        clipPath: exiting ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
        transition: "clip-path 1050ms cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 bg-mesh transition-opacity duration-700",
          exiting && "opacity-0",
        )}
      />

      <div
        className={cn(
          "relative flex flex-col items-center text-center transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(0.25,1,0.5,1)]",
          step === 1 && "-translate-y-2",
          exiting && "-translate-y-12 scale-105 opacity-0 blur-[3px]",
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
    </div>
  );
}
