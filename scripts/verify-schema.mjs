// Verifikasi skema Supabase secara lokal memakai PGlite (PostgreSQL di WASM).
// Menyimulasikan role anon/authenticated, auth.uid() dan storage milik Supabase,
// lalu menguji migrasi, seed, constraint, trigger anti-spam, dan seluruh kebijakan RLS.
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { PGlite } from "@electric-sql/pglite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const migrationFiles = (await readdir(join(root, "supabase/migrations"))).filter((f) => f.endsWith(".sql")).sort();
const migrations = await Promise.all(
  migrationFiles.map((file) => readFile(join(root, "supabase/migrations", file), "utf8")),
);
const seed = await readFile(join(root, "supabase/seed.sql"), "utf8");

const ADMIN_ID = "11111111-1111-4111-8111-111111111111";
const MEMBER_ID = "22222222-2222-4222-8222-222222222222";

const db = new PGlite();
let passed = 0;
const failures = [];

async function check(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  ok   ${name}`);
  } catch (error) {
    failures.push(name);
    console.log(`  FAIL ${name}\n       ${error.message}`);
  } finally {
    await db.exec("reset role; select set_config('request.jwt.claim.sub', '', false);");
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function as(role, userId) {
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [userId ?? ""]);
  await db.exec(`set role ${role};`);
}

async function expectError(promise, pattern) {
  try {
    await promise;
  } catch (error) {
    assert(pattern.test(error.message), `error tak terduga: ${error.message}`);
    return;
  }
  throw new Error(`seharusnya gagal (${pattern})`);
}

const lead = (overrides = {}) => ({
  name: "Rina Kartika",
  email: "rina@example.com",
  service: "web",
  budget: "25-75",
  timeline: "1-3",
  message: "Kami butuh website company profile dengan dashboard konten.",
  ...overrides,
});

async function insertLead(values) {
  const cols = Object.keys(values);
  const params = cols.map((_, i) => `$${i + 1}`).join(", ");
  return db.query(`insert into public.leads (${cols.join(", ")}) values (${params})`, Object.values(values));
}

console.log("Menyiapkan lingkungan mirip Supabase…");
await db.exec(`
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;

  create schema storage;
  create table storage.buckets (
    id text primary key, name text not null, public boolean default false,
    file_size_limit bigint, allowed_mime_types text[]
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets(id),
    name text, owner uuid default auth.uid()
  );
  alter table storage.objects enable row level security;
  grant usage on schema storage to anon, authenticated;
  grant all on storage.objects to anon, authenticated;

  grant usage on schema public to anon, authenticated;
  alter default privileges in schema public grant all on functions to anon, authenticated;

  insert into auth.users (id, email) values
    ('${ADMIN_ID}', 'admin@codeverselabs.id'),
    ('${MEMBER_ID}', 'member@example.com');
`);

console.log("Menjalankan migrasi & seed…");
for (const sql of migrations) {
  await db.exec(sql);
}
await db.exec(seed);
await db.exec(seed); // idempoten
await db.exec(`insert into public.admin_users (user_id) values ('${ADMIN_ID}');`);
await db.exec(`
  insert into public.projects (slug, title, category, summary, published)
  values ('draft-rahasia', 'Draft Rahasia', 'web', 'Project yang belum dipublikasikan.', false);
  insert into public.posts (slug, title, excerpt, content, published, published_at)
  values ('artikel-terjadwal', 'Artikel Terjadwal', 'Belum waktunya tayang ke publik.', 'Isi', true, now() + interval '7 days');
`);

console.log("\nPengunjung (anon)");
await check("seed idempoten: 7 project & 3 artikel", async () => {
  const p = await db.query("select count(*)::int as n from public.projects where published");
  const a = await db.query("select count(*)::int as n from public.posts where published_at <= now()");
  assert(p.rows[0].n === 7 && a.rows[0].n === 3, `project=${p.rows[0].n} artikel=${a.rows[0].n}`);
});
await check("hanya melihat project terpublikasi", async () => {
  await as("anon");
  const { rows } = await db.query("select slug from public.projects");
  assert(rows.length === 7, `terlihat ${rows.length}`);
  assert(!rows.some((r) => r.slug === "draft-rahasia"), "draft bocor ke publik");
});
await check("artikel terjadwal belum terlihat", async () => {
  await as("anon");
  const { rows } = await db.query("select slug from public.posts");
  assert(rows.length === 3 && !rows.some((r) => r.slug === "artikel-terjadwal"), `terlihat ${rows.length}`);
});
await check("dapat mengirim lead valid", async () => {
  await as("anon");
  await insertLead(lead());
});
await check("tidak dapat membaca lead", async () => {
  await as("anon");
  await expectError(db.query("select * from public.leads"), /permission denied/);
});
await check("tidak dapat mengisi status/catatan internal", async () => {
  await as("anon");
  await expectError(insertLead(lead({ email: "x@example.com", status: "won" })), /row-level security/);
  await expectError(insertLead(lead({ email: "y@example.com", notes: "vip" })), /row-level security/);
});
await check("constraint menolak email & pesan tidak valid", async () => {
  await as("anon");
  await expectError(insertLead(lead({ email: "bukan-email" })), /leads_email_check/);
  await expectError(insertLead(lead({ email: "z@example.com", message: "pendek" })), /leads_message_check/);
  await expectError(insertLead(lead({ email: "z@example.com", service: "hack" })), /leads_service_check/);
});
await check("anti-spam: lead ke-4 dari email sama dalam 10 menit ditolak", async () => {
  await as("anon");
  await insertLead(lead({ email: "spam@example.com" }));
  await insertLead(lead({ email: "SPAM@example.com" }));
  await insertLead(lead({ email: "spam@example.com" }));
  await expectError(insertLead(lead({ email: "spam@example.com" })), /rate_limited/);
});
await check("tidak dapat menambah/mengubah/menghapus project", async () => {
  await as("anon");
  await expectError(
    db.query("insert into public.projects (slug, title, category, summary) values ('x-y', 'Hack', 'web', 'Tidak boleh masuk')"),
    /permission denied|row-level security/,
  );
  await expectError(db.query("update public.projects set title = 'Diretas'"), /permission denied/);
  await expectError(db.query("delete from public.posts"), /permission denied/);
});
await check("tidak dapat mengunggah ke storage", async () => {
  await as("anon");
  await expectError(
    db.query("insert into storage.objects (bucket_id, name) values ('media', 'x.png')"),
    /row-level security/,
  );
});

console.log("\nUser login bukan admin");
await check("tidak dapat membaca lead maupun draft", async () => {
  await as("authenticated", MEMBER_ID);
  const leads = await db.query("select * from public.leads");
  const drafts = await db.query("select * from public.projects where not published");
  assert(leads.rows.length === 0 && drafts.rows.length === 0, "data internal bocor");
});
await check("is_admin() bernilai false", async () => {
  await as("authenticated", MEMBER_ID);
  const { rows } = await db.query("select public.is_admin() as ok");
  assert(rows[0].ok === false, "member dianggap admin");
});

console.log("\nAdmin");
await check("membaca semua lead & draft", async () => {
  await as("authenticated", ADMIN_ID);
  const leads = await db.query("select count(*)::int as n from public.leads");
  const projects = await db.query("select count(*)::int as n from public.projects");
  const posts = await db.query("select count(*)::int as n from public.posts");
  assert(leads.rows[0].n === 4, `lead=${leads.rows[0].n}`);
  assert(projects.rows[0].n === 8 && posts.rows[0].n === 4, "draft tidak terlihat admin");
});
await check("memperbarui status lead & updated_at berubah", async () => {
  await as("authenticated", ADMIN_ID);
  const { rows } = await db.query(
    "update public.leads set status = 'contacted', notes = 'Dihubungi via WA' where email = 'rina@example.com' returning status, updated_at >= created_at as touched",
  );
  assert(rows.length === 1 && rows[0].status === "contacted" && rows[0].touched, "update gagal");
});
await check("CRUD project & artikel", async () => {
  await as("authenticated", ADMIN_ID);
  await db.query(
    "insert into public.projects (slug, title, category, summary, results, stack) values ('baru', 'Project Baru', 'mobile', 'Ringkasan project baru.', '[]', '{Kotlin}')",
  );
  const upd = await db.query("update public.projects set published = true where slug = 'baru'");
  const del = await db.query("delete from public.projects where slug = 'baru'");
  assert(upd.affectedRows === 1 && del.affectedRows === 1, "CRUD project gagal");
  await expectError(
    db.query("insert into public.posts (slug, title, excerpt, content, published) values ('tanpa-tanggal', 'Tanpa Tanggal', 'Artikel tanpa tanggal terbit.', 'x', true)"),
    /posts_published_has_date/,
  );
});
await check("slug tidak valid ditolak", async () => {
  await as("authenticated", ADMIN_ID);
  await expectError(
    db.query("insert into public.projects (slug, title, category, summary) values ('Slug Salah!', 'X Y', 'web', 'Ringkasan project.')"),
    /projects_slug_check/,
  );
});
await check("mengunggah media ke bucket 'media'", async () => {
  await as("authenticated", ADMIN_ID);
  await db.query("insert into storage.objects (bucket_id, name) values ('media', 'projects/cover.webp')");
});

await db.close();
console.log(`\n${passed} lulus, ${failures.length} gagal`);
if (failures.length > 0) process.exit(1);
