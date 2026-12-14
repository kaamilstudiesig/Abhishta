import type { MetadataRoute } from "next";
import { getPosts, postPath } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/our-nests/", "/the-living-farm/", "/group-enquiries/", "/farm-to-table/",
    "/virtualtour/", "/gallery/", "/gau-seva/", "/blog/"];
  const posts = await getPosts();
  return [
    ...pages.map((path) => ({
      url: SITE_URL + path,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...posts.map((post) => ({ url: SITE_URL + postPath(post.slug), lastModified: post._updatedAt })),
  ];
}
