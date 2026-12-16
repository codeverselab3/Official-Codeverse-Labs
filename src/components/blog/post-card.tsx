import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CoverImage } from "@/components/ui/cover-image";
import { formatDate } from "@/lib/format";
import { DEFAULT_LOCALE, getSiteCopy, type Locale } from "@/lib/i18n";
import type { PostSummary } from "@/lib/types";

export function PostCard({ post, locale = DEFAULT_LOCALE }: { post: PostSummary; locale?: Locale }) {
  const copy = getSiteCopy(locale).blogPage;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-[border-color,box-shadow] duration-200 hover:border-ink-300 hover:shadow-[0_10px_30px_rgb(10_26_58/0.06)]">
      {post.cover_url ? (
        <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] w-full overflow-hidden bg-ink-100">
          <CoverImage
            src={post.cover_url}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
          <time dateTime={post.published_at ?? undefined} className="font-mono">
            {formatDate(post.published_at, locale)}
          </time>
          <span aria-hidden className="text-ink-300">
            ·
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="size-3.5" aria-hidden />
            {post.reading_minutes} {copy.minReadShort}
          </span>
        </div>

        <h3 className="mt-3 text-xl leading-snug font-bold tracking-tight text-ink-900">
          <Link href={`/blog/${post.slug}`} className="transition-colors group-hover:text-brand-600">
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-600">{post.excerpt}</p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink-100 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} tone="neutral">
                {tag}
              </Badge>
            ))}
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            {copy.readShort}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
