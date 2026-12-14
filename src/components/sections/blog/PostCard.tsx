import Image from "next/image";
import Link from "next/link";
import { GlassFill } from "@/components/bits/LiquidGlass";
import { glass } from "@/components/bits/glass";
import { IconArrow } from "@/components/icons";
import { formatPostDate, imageUrl, postPath, type PostCardData } from "@/lib/blog";

export function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul aria-label="Topics" className="flex flex-wrap gap-s8 text-eyebrow text-farm">
      {tags.map((tag) => <li key={tag} className="max-w-full rounded-btn bg-paper-deep px-s13 py-1">{tag}</li>)}
    </ul>
  );
}

export function PostCard({ post, feature = false }: { post: PostCardData; feature?: boolean }) {
  const Heading = feature ? "h2" : "h3";
  return (
    <article className={`group relative isolate grid min-w-0 rounded-card border border-line bg-card shadow-card [overflow-wrap:anywhere] ${feature ? "md:grid-cols-[1.25fr_1fr]" : ""}`}>
      <div className={`relative overflow-hidden rounded-t-card bg-paper-deep ${feature ? "aspect-[3/2] md:aspect-auto md:min-h-s89 md:rounded-l-card md:rounded-tr-none" : "aspect-[3/2]"}`}>
        <Image src={imageUrl(post.coverImage, 1080, 720)} alt={post.coverImage.alt} fill
          sizes={feature ? "(min-width: 1280px) 650px, (min-width: 768px) 56vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          loading={feature ? "eager" : "lazy"} className="object-cover" />
        <span aria-hidden="true" className={`absolute right-s13 bottom-s13 grid size-11 place-items-center rounded-full text-forest ${glass()}`}>
          <GlassFill fill="bg-paper/85" /><IconArrow size={20} />
        </span>
      </div>
      <div className={`flex flex-col items-start justify-center gap-s13 p-s21 ${feature ? "md:min-h-[22rem] md:p-s34 lg:p-s55" : ""}`}>
        <time dateTime={post.publishedAt} className="text-eyebrow font-medium text-ink-muted">{formatPostDate(post.publishedAt)}</time>
        <Heading className={`font-display text-balance text-forest ${feature ? "text-h2 lg:text-h1" : "text-h3"}`}>
          <Link href={postPath(post.slug)} className="after:absolute after:inset-0 after:rounded-card hover:underline focus-visible:after:outline">
            {post.title}
          </Link>
        </Heading>
        <p className="text-body text-ink-muted">{post.excerpt}</p>
        <Tags tags={post.tags} />
      </div>
    </article>
  );
}
