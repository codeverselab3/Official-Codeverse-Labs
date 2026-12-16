"use client";

import { useActionState } from "react";
import { AlertCircle } from "lucide-react";
import { signInAction } from "@/app/admin/login/actions";
import { Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { initialFormState } from "@/lib/types";

export function LoginForm({ initialBanner }: { initialBanner?: string | null }) {
  const [state, action] = useActionState(signInAction, initialFormState);
  const err = state.fieldErrors ?? {};
  const banner = state.status === "error" ? state.message : initialBanner;

  return (
    <form action={action} noValidate className="space-y-5">
      {banner ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-danger-600/25 bg-danger-50 p-3.5 text-sm font-medium text-danger-600"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>{banner}</p>
        </div>
      ) : null}

      <Field label="Email Admin" htmlFor="email" required error={err.email?.[0]}>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="codeverselab3@gmail.com"
          defaultValue={state.values?.email ?? ""}
          hasError={Boolean(err.email?.[0])}
        />
      </Field>

      <Field label="Password" htmlFor="password" required error={err.password?.[0]}>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          hasError={Boolean(err.password?.[0])}
        />
      </Field>

      <SubmitButton size="lg" className="w-full" pendingLabel="Memeriksa kredensial…">
        Masuk ke Admin Dashboard
      </SubmitButton>
    </form>
  );
}
