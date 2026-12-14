import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { imageUrl, type Post, type PostImage } from "@/lib/blog";

function ArticlePhoto({ value }: { value: PostImage }) {
  const { dimensions, crop } = value;
  const width = Math.round(dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)));
  const height = Math.round(dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)));
  return (
    <figure>
      <Image src={imageUrl(value, 1280)} alt={value.alt} width={width} height={height}
        sizes="(min-width: 768px) 680px, 100vw" className="h-auto w-full rounded-card" />
      {value.caption && <figcaption className="mt-s8 text-eyebrow text-ink-muted">{value.caption}</figcaption>}
    </figure>
  );
}

const components: PortableTextComponents = {
  types: { image: ArticlePhoto },
  marks: {
    link: ({ value, children }) => /^https?:\/\//i.test(value?.href ?? "")
      ? <a href={value.href} className="text-farm underline underline-offset-4">{children}</a> : <>{children}</>,
  },
};

export function PostBody({ body }: Pick<Post, "body">) {
  return (
    <div className="mx-auto max-w-[68ch] space-y-s21 text-body leading-relaxed text-ink [overflow-wrap:anywhere]
      [&_h2]:mt-s55 [&_h2]:font-display [&_h2]:text-h2 [&_h2]:text-forest
      [&_h3]:mt-s34 [&_h3]:font-display [&_h3]:text-h3 [&_h3]:text-forest
      [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-s34 [&_ol]:pl-s34 [&_li]:my-s8 [&_figure]:my-s34">
      <PortableText value={body} components={components} />
    </div>
  );
}
