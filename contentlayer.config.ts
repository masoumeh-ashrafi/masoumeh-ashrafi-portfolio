// contentlayer.config.ts

import { defineDocumentType, makeSource } from 'contentlayer/source-files'

import readingTime from 'reading-time' // حتما این رو نصب کن: pnpm add reading-time
import rehypePrettyCode from 'rehype-pretty-code'
import { visit } from 'unist-util-visit'

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    description: { type: 'string', required: true },
    date: { type: 'date', required: true },
    url: { type: 'string', required: true },
    keywords: { type: 'string', required: false },
    canonical: { type: 'string', required: false },
    author: { type: 'string', required: false },
    lang: { type: 'string', required: false },
    tags: { type: 'list', of: { type: 'string' }, required: false },
    coverImage: { type: 'string', required: false },
    // می‌تونی فیلدهای بیشتری مثل tags یا author رو اینجا اضافه کنی
  },
  computedFields: {
    // تولید خودکارِ اسلاگ از مسیر فایل (دیگه نیاز نیست دستی توی فایل‌ها بزنی)
    slug: {
      type: 'string',
      resolve: doc => doc._raw.flattenedPath,
    },
    // محاسبه زمان مطالعه
    readingTime: {
      type: 'json',
      resolve: doc => readingTime(doc.body.raw),
    },
  },
}))

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Post],
  disableImportAliasWarning: true,
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [
      [
        rehypePrettyCode as any,
        {
          theme: 'github-dark-dimmed',
          onVisitLine(node: any) {
            if (node.children.length === 0)
              node.children = [{ type: 'text', value: ' ' }]
          },
          onVisitHighlightedLine(node: any) {
            node.properties.className.push('highlighted')
          },
        },
      ],
      (() => (tree: any) => {
        visit(tree, (node: any) => {
          if (
            node.type === 'element' &&
            ['h1', 'h2', 'h3'].includes(node.tagName)
          ) {
            // ساخت id برای هدینگ‌ها جهت استفاده در Table of Contents
            const text =
              node.children.find((c: any) => c.type === 'text')?.value || ''
            node.properties.id = text.toLowerCase().replace(/\s+/g, '-')
          }
        })
      }) as any,
    ],
  },
})
