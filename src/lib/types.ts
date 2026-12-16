export type ProjectCategory = "web" | "mobile" | "system" | "ai";

export type ProjectResult = { label: string; value: string };

export type Project = {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  category: ProjectCategory;
  summary: string;
  challenge: string | null;
  solution: string | null;
  results: ProjectResult[];
  stack: string[];
  cover_url: string | null;
  live_url: string | null;
  year: number | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type ProjectSummary = Pick<
  Project,
  "id" | "slug" | "title" | "client" | "category" | "summary" | "stack" | "cover_url" | "year" | "featured"
>;

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  reading_minutes: number;
  cover_url: string | null;
  tags: string[];
  author_name: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PostSummary = Pick<
  Post,
  "id" | "slug" | "title" | "excerpt" | "tags" | "cover_url" | "published_at" | "reading_minutes"
>;

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  status: LeadStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  emailNotified?: boolean;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };
