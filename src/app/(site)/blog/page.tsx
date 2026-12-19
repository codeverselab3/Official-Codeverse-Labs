import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { PageHero } from "@/components/layout/page-hero";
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
    "Practical articles from the Codeverse Labs team on software architecture, Next.js, Supabase, mobile apps, and preparing to build software.",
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
      <PageHero
        eyebrow={copy.blogPage.eyebrow}
        title={copy.blogPage.title}
        description={copy.blogPage.description}
      >
        {tags.length > 0 ? (
          <nav aria-label={copy.blogPage.filterAria} className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/blog"
              aria-current={!tag ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center rounded-full border px-4 text-sm font-semibold transition-all",
                !tag
                  ? "border-brand-600 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_20px_-12px_rgb(107_47_98/0.8)]"
                  : "border-ink-200 bg-white/80 text-ink-700 backdrop-blur hover:border-brand-300 hover:text-brand-700",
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
                  "inline-flex h-9 items-center rounded-full border px-4 text-sm font-semibold transition-all",
                  tag === item
                    ? "border-brand-600 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_20px_-12px_rgb(107_47_98/0.8)]"
                    : "border-ink-200 bg-white/80 text-ink-700 backdrop-blur hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {item}
              </Link>
            ))}
          </nav>
        ) : null}
      </PageHero>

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
