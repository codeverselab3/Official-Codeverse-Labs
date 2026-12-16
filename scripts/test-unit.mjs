import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = path.join(rootDir, "src", specifier.slice(2));
      const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")];
      const match = candidates.find((candidate) => existsSync(candidate));
      if (match) {
        return { url: pathToFileURL(match).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});

const { slugify } = await import("../src/lib/format.ts");
const { getSiteCopy, parseLocale } = await import("../src/lib/i18n.ts");
const { buildEmailOrderUrl, buildWhatsappOrderUrl, normalizeWhatsappNumber } = await import(
  "../src/lib/order.ts"
);
const { leadFormSchema, leadUpdateSchema, postFormSchema, projectFormSchema } = await import(
  "../src/lib/validation.ts"
);

test("slugify menormalkan judul Indonesia menjadi slug URL aman", () => {
  assert.equal(slugify("SAHAMZAR Terminal (BEI / IDX)!"), "sahamzar-terminal-bei-idx");
  assert.equal(slugify("  Kenapa Kami Memakai Next.js & Supabase?  "), "kenapa-kami-memakai-next-js-supabase");
  assert.equal(slugify("---Hello World---"), "hello-world");
});

test("leadFormSchema menerima data valid & menormalisasi field opsional kosong menjadi null", () => {
  const parsed = leadFormSchema.safeParse({
    name: "  Nizar Albanli  ",
    email: "nizar@example.com",
    phone: "",
    company: "   ",
    service: "web",
    budget: "25-75",
    timeline: "1-3",
    message: "Kami butuh website resmi perusahaan dengan admin dashboard Supabase.",
  });
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.name, "Nizar Albanli");
    assert.equal(parsed.data.phone, null);
    assert.equal(parsed.data.company, null);
  }
});

test("leadFormSchema menolak email rusak, pesan terlalu pendek, dan opsi tidak dikenal", () => {
  const parsed = leadFormSchema.safeParse({
    name: "A",
    email: "tidak-valid",
    phone: "123",
    company: "",
    service: "unknown",
    budget: "25-75",
    timeline: "1-3",
    message: "Terlalu pendek",
  });
  assert.equal(parsed.success, false);
  if (!parsed.success) {
    const fields = Object.keys(parsed.error.flatten().fieldErrors);
    assert.ok(fields.includes("name"));
    assert.ok(fields.includes("email"));
    assert.ok(fields.includes("phone"));
    assert.ok(fields.includes("service"));
    assert.ok(fields.includes("message"));
  }
});

test("leadUpdateSchema memvalidasi status & UUID", () => {
  const ok = leadUpdateSchema.safeParse({
    id: "11111111-1111-4111-8111-111111111111",
    status: "qualified",
    notes: "Sudah kirim proposal awal.",
  });
  assert.equal(ok.success, true);

  const bad = leadUpdateSchema.safeParse({
    id: "bukan-uuid",
    status: "invalid",
    notes: "",
  });
  assert.equal(bad.success, false);
});

test("projectFormSchema memvalidasi slug, kategori, dan URL", () => {
  const ok = projectFormSchema.safeParse({
    slug: "icon-invent",
    title: "ICON Invent",
    client: "PT PLN Icon Plus",
    category: "system",
    summary: "Sistem inventaris gudang multi-role dengan transaksi PostgreSQL atomik.",
    challenge: null,
    solution: null,
    results: [{ label: "Tabel", value: "9" }],
    stack: ["TypeScript", "PostgreSQL"],
    cover_url: "",
    live_url: "https://example.com",
    year: 2026,
    featured: true,
    published: true,
    sort_order: 1,
  });
  assert.equal(ok.success, true);

  const badUrl = projectFormSchema.safeParse({
    slug: "Slug Salah",
    title: "X",
    client: "",
    category: "system",
    summary: "Ringkasan yang cukup panjang.",
    challenge: "",
    solution: "",
    results: [],
    stack: [],
    cover_url: "javascript:alert(1)",
    live_url: "ftp://files.example.com",
    year: 1990,
    featured: false,
    published: false,
    sort_order: 0,
  });
  assert.equal(badUrl.success, false);
});

test("postFormSchema menolak javascript: URL pada cover_url dan konten kosong", () => {
  const bad = postFormSchema.safeParse({
    slug: "artikel-pertama",
    title: "Artikel Pertama Kami",
    excerpt: "Ringkasan artikel pertama kami yang cukup panjang.",
    content: "",
    cover_url: "javascript:alert(1)",
    tags: ["nextjs"],
    author_name: "Tim Codeverse Labs",
    published: true,
    published_at: new Date().toISOString(),
  });
  assert.equal(bad.success, false);
});

test("order helpers menormalkan nomor WA lokal dan membentuk link WA & Email terisi", () => {
  assert.equal(normalizeWhatsappNumber("0812-3456-7890"), "6281234567890");
  assert.equal(normalizeWhatsappNumber("+62 812 9999 0000"), "6281299990000");

  const waUrl = buildWhatsappOrderUrl("081234567890", {
    name: "Nizar",
    service: "web",
    budget: "25-75",
    message: "Butuh company profile.",
  });
  assert.ok(waUrl.startsWith("https://wa.me/6281234567890?text="));
  assert.ok(decodeURIComponent(waUrl).includes("Website / Web App"));

  const mailUrl = buildEmailOrderUrl("halo@codeverselabs.id", {
    name: "Nizar",
    service: "mobile",
  });
  assert.ok(mailUrl.startsWith("mailto:halo@codeverselabs.id?subject="));
  assert.ok(decodeURIComponent(mailUrl).includes("Aplikasi Mobile"));

  const mailUrlEn = buildEmailOrderUrl(
    "codeverselab3@gmail.com",
    { name: "Nizar", service: "mobile" },
    "en",
  );
  assert.ok(decodeURIComponent(mailUrlEn).includes("Mobile Application"));
});

test("i18n parseLocale dan kamus ID/EN konsisten", () => {
  assert.equal(parseLocale("en"), "en");
  assert.equal(parseLocale("id"), "id");
  assert.equal(parseLocale(undefined), "id");
  assert.equal(parseLocale("jp"), "id");

  const idCopy = getSiteCopy("id");
  const enCopy = getSiteCopy("en");
  assert.equal(idCopy.services.length, enCopy.services.length);
  assert.equal(idCopy.faqs.length, enCopy.faqs.length);
  assert.notEqual(idCopy.home.heroTitle, enCopy.home.heroTitle);
});
