import { BASE_URL } from '@/lib/constants'
import NextjsPerformance from '@/content/nextjs-performance.mdx'
import NextjsSeo from '@/content/nextjs-seo.mdx'
import type { Post } from '@/lib/blog-types'
import SeoBestPractices from '@/content/seo-best-practices.mdx'
import { notFound } from 'next/navigation'

const seoBestPracticesFrontmatter = {
  title: 'راهنمای عملی SEO در Next.js',
  description:
    'راهنمای جامع بهینه‌سازی سایت Next.js برای SEO، شامل Metadata، Sitemap و Schema Markup.',
  date: '2026-08-12',
  url: 'seo-best-practices',
  author: 'Masoumeh Ashrafi',
  lang: 'fa',
  tags: ['Next.js', 'SEO'],
  canonical: 'https://www.masoumeh-ashrafi.ir/blog/seo-best-practices',
}

const nextjsPerformanceFrontmatter = {
  title: 'بهینه‌سازی عملکرد در Next.js',
  description:
    'تکنیک‌های عملی برای بهبود LCP، TTFB و CLS در برنامه‌های Next.js.',
  date: '2026-05-10',
  url: 'nextjs-performance',
  author: 'Masoumeh Ashrafi',
  lang: 'fa',
  tags: ['performance', 'nextjs'],
  canonical:
    'https://www.masoumeh-ashrafi.ir/blog/nextjs-performance',
  coverImage: '/images/perf-cover.jpg',
}

const nextjsSeoFrontmatter = {
  title: 'Next.js SEO - بهینه‌سازی موتور جستجو با Next.js',
  description:
    'راهنمای جامع بهینه‌سازی سایت Next.js برای SEO، شامل Meta Tags، Sitemap و Schema Markup.',
  date: '2024-01-01',
  url: 'nextjs-seo',
  author: 'Masoumeh Ashrafi',
  lang: 'fa',
  tags: ['Next.js', 'SEO', 'Technical SEO'],
  keywords: [
    'Next.js SEO',
    'بهینه‌سازی موتور جستجو',
    'Meta Tags',
    'Schema Markup',
  ],
  canonical:
    'https://www.masoumeh-ashrafi.ir/blog/nextjs-seo',
}

interface PostPageProps {
  params: Promise<{ slug: string }>
}

function getPost(slug: string): Post | undefined {
  const frontmatter =
    slug === seoBestPracticesFrontmatter.url
      ? seoBestPracticesFrontmatter
      : slug === nextjsPerformanceFrontmatter.url
        ? nextjsPerformanceFrontmatter
        : slug === nextjsSeoFrontmatter.url
          ? nextjsSeoFrontmatter
          : undefined

  if (!frontmatter) return undefined

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    date: frontmatter.date,
    url: frontmatter.url,
    author: frontmatter.author,
    lang: frontmatter.lang,
    tags: frontmatter.tags,
keywords:
  'keywords' in frontmatter
    ? (frontmatter.keywords as string[])
    : undefined,

canonical: frontmatter.canonical,

coverImage:
  'coverImage' in frontmatter
    ? (frontmatter.coverImage as string)
    : undefined,
  }
}

export function generateStaticParams() {
  return [
    { slug: seoBestPracticesFrontmatter.url },
    { slug: nextjsPerformanceFrontmatter.url },
    { slug: nextjsSeoFrontmatter.url },
  ]
}

export default async function PostPage({
  params,
}: PostPageProps) {
  const { slug } = await params

  const post = getPost(slug)

  if (!post) {
    notFound()
  }

  const isPersian = post.lang === 'fa'

  const url =
    post.canonical || `${BASE_URL}/blog/${post.url}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author || 'Masoumeh Ashrafi',
      url: `${BASE_URL}/about`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
  }

  const ArticleContent =
    slug === 'seo-best-practices'
      ? SeoBestPractices
      : slug === 'nextjs-performance'
        ? NextjsPerformance
        : slug === 'nextjs-seo'
          ? NextjsSeo
          : null

  return (
    <article
      lang={post.lang || 'en'}
      dir={isPersian ? 'rtl' : 'ltr'}
      className="container mx-auto max-w-3xl px-4 py-12 sm:py-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(
            /</g,
            '\\u003c',
          ),
        }}
      />

      <header className="mb-10">
        <p className="text-sm font-medium tracking-wider text-gray-500">
          {isPersian ? 'مقاله' : 'Article'}
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          {post.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
          <span>
            {isPersian ? 'نویسنده: ' : 'By '}
            {post.author || 'Masoumeh Ashrafi'}
          </span>

          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString(
              isPersian ? 'fa-IR' : 'en-US',
              {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              },
            )}
          </time>
        </div>
      </header>
<div
  className="prose prose-lg max-w-none text-start leading-9 text-lg"
  dir={isPersian ? 'rtl' : 'ltr'}
  style={{ unicodeBidi: 'plaintext' }}
>
        {ArticleContent && <ArticleContent />}
      </div>
    </article>
  )
}