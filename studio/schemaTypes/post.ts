import { defineArrayMember, defineField, defineType } from "sanity";

const alt = defineField({
  name: "alt",
  title: "Photo description",
  type: "string",
  description: "Describe what the photo shows for readers who cannot see it.",
  validation: (rule) => rule.required(),
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Post title",
      type: "string",
      description: "The headline readers will see on the blog.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "Choose Generate to use the title. Keep this address after publishing so shared links still work.",
      options: { source: "title" },
      validation: (rule) => rule.required().custom((slug) =>
        !slug?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
          || "Use lowercase letters, numbers and single hyphens."),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 3,
      description: "Up to 160 characters for the blog listing and search results.",
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "coverImage",
      title: "Cover photo",
      type: "image",
      description: "Choose the main photo. Move the hotspot over the subject to keep it visible when cropped.",
      options: { hotspot: true },
      fields: [alt],
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "datetime",
      description: "Date shown to readers. The newest post appears first.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Topics",
      type: "array",
      description: "Optional short labels that help readers find related posts.",
      options: { layout: "tags" },
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "body",
      title: "Article body",
      type: "array",
      description: "Write your story. Use headings for sections and insert photos where they belong.",
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
          ],
          lists: [{ title: "Bullets", value: "bullet" }, { title: "Numbers", value: "number" }],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }],
            annotations: [defineArrayMember({
              name: "link", title: "Link", type: "object",
              fields: [defineField({
                name: "href", title: "Web address", type: "url",
                description: "Paste the full web address, including https://.",
                validation: (rule) => rule.required().uri({ scheme: ["https", "http"] }),
              })],
            })],
          },
        }),
        defineArrayMember({
          type: "image", title: "Article photo", options: { hotspot: true },
          validation: (rule) => rule.assetRequired(),
          fields: [alt, defineField({
            name: "caption", title: "Caption", type: "string",
            description: "Optional text shown beneath the photo.",
          })],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", date: "publishedAt", media: "coverImage" },
    prepare({ title, date, media }) {
      return { title, subtitle: date && new Date(date).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }), media };
    },
  },
});
