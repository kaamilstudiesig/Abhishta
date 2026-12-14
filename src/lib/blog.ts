import "server-only";

import { cache } from "react";
import { createClient } from "@sanity/client";
import { createImageUrlBuilder, type SanityImageObject } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/types";

export interface PostImage extends SanityImageObject {
  _type: "image";
  _key?: string;
  alt: string;
  caption?: string;
  dimensions: { width: number; height: number };
}

export interface PostCardData {
  _id: string;
  _updatedAt: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  coverImage: PostImage;
}

export interface Post extends PostCardData {
  body: (PortableTextBlock | PostImage)[];
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const client = projectId && projectId !== "your-project-id" ? createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
  perspective: "published",
  useCdn: false,
}) : null;

const published = `_type == "post" && !(_id in path("drafts.**")) && defined(slug.current) && defined(publishedAt)`;
const imageFields = `..., "dimensions": asset->metadata.dimensions`;
const cardFields = `_id, _updatedAt, title, "slug": slug.current, excerpt, publishedAt,
  "tags": coalesce(tags, []), coverImage{${imageFields}}`;

export async function getPosts(): Promise<PostCardData[]> {
  if (!client) return [];
  return client.fetch<PostCardData[]>(`*[${published}] | order(publishedAt desc, _id asc){${cardFields}}`);
}

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  if (!client) return null;
  return client.fetch<Post | null>(
    `*[${published} && slug.current == $slug][0]{${cardFields}, body[]{
      ..., _type == "image" => {"dimensions": asset->metadata.dimensions}
    }}`, { slug },
  );
});

export async function getRelatedPosts(post: Post): Promise<PostCardData[]> {
  if (!client) return [];
  // Prefer shared topics, then fill the remaining places with the newest other posts.
  return client.fetch<PostCardData[]>(
    `*[${published} && _id != $id] | order(count(tags[@ in $tags]) desc, publishedAt desc, _id asc)[0...3]{${cardFields}}`,
    { id: post._id, tags: post.tags },
  );
}

export function imageUrl(image: PostImage, width: number, height?: number) {
  if (!client) throw new Error("A Sanity project ID is required to render a post image.");
  const builder = createImageUrlBuilder(client).image(image).width(width).auto("format");
  return (height ? builder.height(height) : builder).url();
}

export const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}/`;

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(date));
}
