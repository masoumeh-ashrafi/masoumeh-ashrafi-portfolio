// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer/source-files";
import readingTime from "reading-time";
import rehypePrettyCode from "rehype-pretty-code";
import { visit } from "unist-util-visit";
var Post = defineDocumentType(() => ({
  name: "Post",
  filePathPattern: `**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    date: { type: "date", required: true },
    url: { type: "string", required: true },
    keywords: { type: "string", required: false },
    canonical: { type: "string", required: false },
    author: { type: "string", required: false },
    tags: { type: "list", of: { type: "string" }, required: false },
    coverImage: { type: "string", required: false }
    // می‌تونی فیلدهای بیشتری مثل tags یا author رو اینجا اضافه کنی
  },
  computedFields: {
    // تولید خودکارِ اسلاگ از مسیر فایل (دیگه نیاز نیست دستی توی فایل‌ها بزنی)
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath
    },
    // محاسبه زمان مطالعه
    readingTime: {
      type: "json",
      resolve: (doc) => readingTime(doc.body.raw)
    }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "content",
  documentTypes: [Post],
  disableImportAliasWarning: true,
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: "github-dark-dimmed",
          onVisitLine(node) {
            if (node.children.length === 0)
              node.children = [{ type: "text", value: " " }];
          },
          onVisitHighlightedLine(node) {
            node.properties.className.push("highlighted");
          }
        }
      ],
      () => (tree) => {
        visit(tree, (node) => {
          if (node.type === "element" && ["h1", "h2", "h3"].includes(node.tagName)) {
            const text = node.children.find((c) => c.type === "text")?.value || "";
            node.properties.id = text.toLowerCase().replace(/\s+/g, "-");
          }
        });
      }
    ]
  }
});
export {
  Post,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-PC32XK4Q.mjs.map
