import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SupabaseNotice } from "@/components/sections/supabase-notice";
import { isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/format";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { getPosts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artikel praktis dari tim Codeverse Labs tentang arsitektur website, Next.js, Supabase, aplikasi mobile, dan persiapan membangun software.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const [{ tag }, locale, allPosts] = await Promise.all([searchParams, getServerLocale(), getPosts()]);
  const copy = getSiteCopy(locale);
  const tags = Array.from(new Set(allPosts.flatMap((post) => post.tags))).slice(0, 10);
  const filteredPosts = tag ? allPosts.filter((post) => post.tags.includes(tag)) : allPosts;

  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow">{copy.blogPage.eyebrow}</p>
            <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              {copy.blogPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">{copy.blogPage.description}</p>
          </div>

          {tags.length > 0 ? (
            <nav aria-label={copy.blogPage.filterAria} className="mt-8 flex flex-wrap gap-2">
              <Link
                href="/blog"
                aria-current={!tag ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-semibold transition-colors",
                  !tag
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-ink-200 bg-white text-ink-700 hover:border-ink-300",
                )}
              >
                {copy.blogPage.allLabel}
              </Link>
              {tags.map((item) => (
                <Link
                  key={item}
                  href={`/blog?tag=${encodeURIComponent(item)}`}
                  aria-current={tag === item ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-semibold transition-colors",
                    tag === item
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-ink-200 bg-white text-ink-700 hover:border-ink-300",
                  )}
                >
                  {item}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page">
          {!isSupabaseConfigured ? (
            <SupabaseNotice context={copy.blogPage.eyebrow} locale={locale} />
          ) : filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-ink-200 bg-white p-10 text-center">
              <p className="text-lg font-bold text-ink-900">
                {tag ? copy.blogPage.emptyTag(tag) : copy.blogPage.emptyAll}
              </p>
              <p className="mt-2 text-sm text-ink-600">{copy.blogPage.emptyHint}</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner locale={locale} />
    </>
  );
}
