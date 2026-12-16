import "server-only";
import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { Post, PostSummary, Project, ProjectCategory, ProjectSummary } from "@/lib/types";

const PROJECT_SUMMARY_COLUMNS = "id, slug, title, client, category, summary, stack, cover_url, year, featured";
const POST_SUMMARY_COLUMNS = "id, slug, title, excerpt, tags, cover_url, published_at, reading_minutes";

function logQueryError(scope: string, error: { message: string } | null) {
  if (error) console.error(`[supabase] ${scope}: ${error.message}`);
}

export async function getProjects(category?: ProjectCategory): Promise<ProjectSummary[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  let query = supabase
    .from("projects")
    .select(PROJECT_SUMMARY_COLUMNS)
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (category) query = query.eq("category", category);

  const { data, error } = await query;
  logQueryError("getProjects", error);
  return (data as ProjectSummary[] | null) ?? [];
}

export async function getFeaturedProjects(limit = 4): Promise<ProjectSummary[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_SUMMARY_COLUMNS)
    .eq("published", true)
    .eq("featured", true)
    .order("sort_order", { ascending: true })
    .limit(limit);
  logQueryError("getFeaturedProjects", error);
  return (data as ProjectSummary[] | null) ?? [];
}

export const getProjectBySlug = cache(async (slug: string): Promise<Project | null> => {
  const supabase = createPublicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  logQueryError("getProjectBySlug", error);
  return (data as Project | null) ?? null;
});

export async function getAdjacentProjects(currentSlug: string, limit = 2): Promise<ProjectSummary[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_SUMMARY_COLUMNS)
    .eq("published", true)
    .neq("slug", currentSlug)
    .order("sort_order", { ascending: true })
    .limit(limit);
  logQueryError("getAdjacentProjects", error);
  return (data as ProjectSummary[] | null) ?? [];
}

export async function getPosts(limit?: number): Promise<PostSummary[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  let query = supabase
    .from("posts")
    .select(POST_SUMMARY_COLUMNS)
    .eq("published", true)
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  logQueryError("getPosts", error);
  return (data as PostSummary[] | null) ?? [];
}

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  const supabase = createPublicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  logQueryError("getPostBySlug", error);
  return (data as Post | null) ?? null;
});

export async function getPublishedSlugs(): Promise<{
  projects: { slug: string; updated_at: string }[];
  posts: { slug: string; updated_at: string }[];
}> {
  const supabase = createPublicClient();
  if (!supabase) return { projects: [], posts: [] };

  const [projects, posts] = await Promise.all([
    supabase.from("projects").select("slug, updated_at").eq("published", true),
    supabase.from("posts").select("slug, updated_at").eq("published", true).lte("published_at", new Date().toISOString()),
  ]);
  logQueryError("getPublishedSlugs.projects", projects.error);
  logQueryError("getPublishedSlugs.posts", posts.error);
  return { projects: projects.data ?? [], posts: posts.data ?? [] };
}
