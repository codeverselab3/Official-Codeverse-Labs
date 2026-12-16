"use client";

import { useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { submitLeadAction } from "@/app/(site)/kontak/actions";
import { useLocale } from "@/components/providers/locale-provider";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { getSiteCopy } from "@/lib/i18n";
import { buildEmailOrderUrl, buildWhatsappOrderUrl, type OrderDetails } from "@/lib/order";
import { initialFormState } from "@/lib/types";

export function ContactForm({
  defaultService = "web",
  supabaseReady,
  contactEmail = "",
  contactWhatsapp = "",
}: {
  defaultService?: string;
  supabaseReady: boolean;
  contactEmail?: string;
  contactWhatsapp?: string;
}) {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const f = copy.kontakPage.form;

  const [state, action] = useActionState(submitLeadAction, initialFormState);
  const v = state.values ?? {};

  const [draft, setDraft] = useState<OrderDetails>({
    name: v.name ?? "",
    company: v.company ?? "",
    phone: v.phone ?? "",
    service: v.service ?? defaultService,
    budget: v.budget ?? "25-75",
    timeline: v.timeline ?? "1-3",
    message: v.message ?? "",
  });

  const waOrderUrl = contactWhatsapp ? buildWhatsappOrderUrl(contactWhatsapp, draft, locale) : "";
  const emailOrderUrl = contactEmail ? buildEmailOrderUrl(contactEmail, draft, locale) : "";

  if (state.status === "success") {
    const submittedWa = contactWhatsapp ? buildWhatsappOrderUrl(contactWhatsapp, state.values ?? draft, locale) : "";
    const submittedEmail = contactEmail ? buildEmailOrderUrl(contactEmail, state.values ?? draft, locale) : "";

    return (
      <div
        role="status"
        className="rounded-2xl border border-success-600/25 bg-success-50 p-7 text-ink-900 sm:p-9"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-success-600" aria-hidden />
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-ink-900">{f.successTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{state.message}</p>
            </div>

            {submittedWa || submittedEmail ? (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {submittedWa ? (
                  <a
                    href={submittedWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    {f.continueWhatsapp}
                  </a>
                ) : null}
                {submittedEmail ? (
                  <a
                    href={submittedEmail}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-900 hover:bg-ink-50"
                  >
                    <Mail className="size-4 text-brand-600" aria-hidden />
                    {f.sendEmailCopy}
                  </a>
                ) : null}
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="block text-sm font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
            >
              {f.submitAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};

  return (
    <form
      id="form-order"
      action={action}
      noValidate
      className="space-y-6 rounded-2xl border border-ink-200 bg-white p-6 sm:p-8"
    >
      <input type="hidden" name="locale" value={locale} />

      {!supabaseReady ? (
        <div className="flex items-start gap-3 rounded-xl border border-warning-600/25 bg-warning-50 p-4 text-sm text-ink-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-warning-600" aria-hidden />
          <p>
            {f.supabaseNoticeBefore}
            <code className="font-mono text-xs">.env.local</code>
            {f.supabaseNoticeMiddle}
            <code className="font-mono text-xs">leads</code>
            {f.supabaseNoticeAfter}
          </p>
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-danger-600/25 bg-danger-50 p-4 text-sm font-medium text-danger-600"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>{state.message}</p>
        </div>
      ) : null}

      {/* Honeypot anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input id="website_url" name="website_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.nameLabel} htmlFor="name" required error={err.name?.[0]}>
          <Input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={f.namePlaceholder}
            defaultValue={v.name ?? ""}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            hasError={Boolean(err.name?.[0])}
          />
        </Field>

        <Field label={f.emailLabel} htmlFor="email" required error={err.email?.[0]}>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            defaultValue={v.email ?? ""}
            hasError={Boolean(err.email?.[0])}
          />
        </Field>

        <Field label={f.phoneLabel} htmlFor="phone" hint={f.phoneHint} error={err.phone?.[0]}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={f.phonePlaceholder}
            defaultValue={v.phone ?? ""}
            onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
            hasError={Boolean(err.phone?.[0])}
          />
        </Field>

        <Field label={f.companyLabel} htmlFor="company" hint={f.companyHint} error={err.company?.[0]}>
          <Input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={f.companyPlaceholder}
            defaultValue={v.company ?? ""}
            onChange={(e) => setDraft((d) => ({ ...d, company: e.target.value }))}
            hasError={Boolean(err.company?.[0])}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Field
          label={f.serviceLabel}
          htmlFor="service"
          required
          error={err.service?.[0]}
          className="sm:col-span-2 xl:col-span-1"
        >
          <Select
            id="service"
            name="service"
            required
            defaultValue={v.service ?? defaultService}
            onChange={(e) => setDraft((d) => ({ ...d, service: e.target.value }))}
            hasError={Boolean(err.service?.[0])}
          >
            {copy.leadOptions.service.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={f.budgetLabel} htmlFor="budget" required error={err.budget?.[0]}>
          <Select
            id="budget"
            name="budget"
            required
            defaultValue={v.budget ?? "25-75"}
            onChange={(e) => setDraft((d) => ({ ...d, budget: e.target.value }))}
            hasError={Boolean(err.budget?.[0])}
          >
            {copy.leadOptions.budget.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={f.timelineLabel} htmlFor="timeline" required error={err.timeline?.[0]}>
          <Select
            id="timeline"
            name="timeline"
            required
            defaultValue={v.timeline ?? "1-3"}
            onChange={(e) => setDraft((d) => ({ ...d, timeline: e.target.value }))}
            hasError={Boolean(err.timeline?.[0])}
          >
            {copy.leadOptions.timeline.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label={f.messageLabel} htmlFor="message" required hint={f.messageHint} error={err.message?.[0]}>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={f.messagePlaceholder}
          defaultValue={v.message ?? ""}
          onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
          hasError={Boolean(err.message?.[0])}
        />
      </Field>

      <div className="flex flex-col gap-4 border-t border-ink-100 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-500">{f.privacyNote}</p>
          <SubmitButton size="lg" pendingLabel={f.submittingLabel}>
            {f.submitLabel}
          </SubmitButton>
        </div>

        {waOrderUrl || emailOrderUrl ? (
          <div className="flex flex-wrap items-center gap-2.5 border-t border-ink-100 pt-4">
            <span className="text-xs font-medium text-ink-500">{f.directOrderPrompt}</span>
            {waOrderUrl ? (
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink-200 bg-canvas px-3.5 text-xs font-semibold text-ink-900 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                <MessageCircle className="size-3.5 text-brand-600" aria-hidden />
                {copy.kontakPage.orderWhatsapp}
              </a>
            ) : null}
            {emailOrderUrl ? (
              <a
                href={emailOrderUrl}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink-200 bg-canvas px-3.5 text-xs font-semibold text-ink-900 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                <Mail className="size-3.5 text-brand-600" aria-hidden />
                {copy.kontakPage.orderEmail}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  );
}
