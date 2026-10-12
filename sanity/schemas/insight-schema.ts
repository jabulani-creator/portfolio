const insight = {
  name: "insight",
  title: "Insight",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    { name: "summary", title: "Summary", type: "text", rows: 3 },
    { name: "category", title: "Category", type: "string" },
    {
      name: "serviceSlug",
      title: "Related service slug",
      type: "string",
      description:
        "digital-diagnostics, brand-and-identity, digital-experience, business-software, or automation-and-ai",
    },
    {
      name: "body",
      title: "Body",
      type: "text",
      rows: 12,
      description: "Paragraphs separated by a blank line.",
    },
    {
      name: "isPublished",
      title: "Published",
      type: "boolean",
      initialValue: false,
    },
  ],
};

export default insight;
