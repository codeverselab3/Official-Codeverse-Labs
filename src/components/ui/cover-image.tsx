import Image, { type ImageProps } from "next/image";
import { env } from "@/lib/env";

function isExternalNonSupabase(src: string): boolean {
  if (!src.startsWith("http")) return false;
  try {
    const srcHost = new URL(src).hostname;
    const sbHost = env.supabaseUrl ? new URL(env.supabaseUrl).hostname : "";
    return srcHost !== sbHost;
  } catch {
    return true;
  }
}

export function CoverImage({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  return <Image src={src} alt={alt} unoptimized={isExternalNonSupabase(src)} {...props} />;
}
