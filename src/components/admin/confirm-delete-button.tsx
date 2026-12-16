"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";

export function ConfirmDeleteButton({
  onConfirm,
  label = "Hapus",
}: {
  onConfirm: () => Promise<void>;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await onConfirm();
              setConfirming(false);
            })
          }
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-danger-600 px-2.5 text-xs font-semibold text-white hover:bg-danger-600/90 disabled:opacity-50"
        >
          {isPending ? <LoaderCircle className="size-3.5 animate-spin" aria-hidden /> : null}
          Ya, hapus
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => setConfirming(false)}
          className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-ink-200 bg-white px-2.5 text-xs font-semibold text-ink-700 hover:bg-ink-50"
        >
          Batal
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-2.5 text-xs font-semibold text-danger-600 transition-colors hover:border-danger-600/30 hover:bg-danger-50"
      aria-label={label}
    >
      <Trash2 className="size-3.5" aria-hidden />
      <span>{label}</span>
    </button>
  );
}
