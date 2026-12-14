import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { SplitText } from "@/components/bits/SplitText";
import { ScrollReveal } from "@/components/bits/ScrollReveal";
import { PostCard } from "@/components/sections/blog/PostCard";
import { SectionHeader, container } from "@/components/ui";
import { getPosts } from "@/lib/blog";

const description = "Read the latest posts from the team at Abhishta Agri Farm Stay.";
export const metadata: Metadata = {
  title: "Farm blog | Abhishta Agri Farm Stay",
  description,
  alternates: { canonical: "/blog/" },
  openGraph: { title: "Farm blog | Abhishta Agri Farm Stay", description, url: "/blog/", type: "website", images: ["/images/og.jpg"] },
};

export const dynamic = "force-static";

export default async function BlogPage() {
  const [latest, ...more] = await getPosts();
  return (
    <SiteShell free>
      <div data-nav="light" className={`${container} pt-s144 pb-s89`}>
        <header className="mb-s34 max-w-prose">
          <SplitText as="h1" trigger="load" text="Farm blog" className="font-display text-h1 text-forest md:text-display" />
          <ScrollReveal className="mt-s13 text-ink-muted">Notes from the team at Abhishta.</ScrollReveal>
        </header>
        {latest ? <PostCard post={latest} feature /> : (
          <section className="rounded-card border border-line bg-paper-deep p-s34 md:p-s55">
            <SectionHeader title="Our first post is on its way" lead="Check back here for news from the farm." />
          </section>
        )}
        {more.length > 0 && (
          <section className="mt-s55">
            <SectionHeader title="More from the farm" />
            <div className="mt-s34 grid gap-s21 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((post) => <PostCard key={post._id} post={post} />)}
            </div>
          </section>
        )}
      </div>
    </SiteShell>
  );
}
