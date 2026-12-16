import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { MarkdownContent } from "@/components/markdown/markdown-content";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { formatDate } from "@/lib/format";
import { getPostBySlug } from "@/lib/queries";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.published_at ?? undefined,
      ...(post.cover_url ? { images: [{ url: post.cover_url }] } : {}),
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="py-12 sm:py-16">
      <div className="container-page max-w-[780px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Kembali ke blog
        </Link>

        <header className="mt-8 border-b border-ink-200 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-500">
            <time dateTime={post.published_at ?? undefined} className="font-mono">
              {formatDate(post.published_at)}
            </time>
            <span aria-hidden className="text-ink-300">
              ·
            </span>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="size-4" aria-hidden />
              {post.reading_minutes} menit baca
            </span>
            <span aria-hidden className="text-ink-300">
              ·
            </span>
            <span>{post.author_name}</span>
          </div>

          <h1 className="mt-4 text-3xl leading-[1.15] font-extrabold tracking-tight text-ink-900 sm:text-[2.5rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">{post.excerpt}</p>

          {post.tags.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                  <Badge tone="brand">{tag}</Badge>
                </Link>
              ))}
            </div>
          ) : null}
        </header>

        {post.cover_url ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-ink-200 bg-ink-100">
            <CoverImage src={post.cover_url} alt={post.title} fill priority className="object-cover" />
          </div>
        ) : null}

        <div className="mt-10">
          <MarkdownContent content={post.content} />
        </div>

        <aside className="mt-14 rounded-2xl border border-ink-200 bg-white p-7 sm:p-8">
          <p className="eyebrow">Diskusi Project</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-900">
            Ingin mendiskusikan kebutuhan bisnis Anda?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
            Ceritakan konteksnya lewat formulir kontak. Kami akan membantu memetakan langkah paling masuk akal untuk
            tim Anda.
          </p>
          <div className="mt-5">
            <ButtonLink href="/kontak">
              Hubungi Codeverse Labs
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </aside>
      </div>
    </article>
  );
}
