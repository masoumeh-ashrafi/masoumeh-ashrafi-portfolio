import type { Post } from '@/lib/blog-types'

const seoBestPracticesFrontmatter = {
  title: 'Next.js SEO - بهینه‌سازی موتور جستجو با Next.js',
  description:
    'راهنمای جامع بهینه‌سازی سایت Next.js برای SEO، شامل Meta Tags، Sitemap و Schema Markup',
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
  canonical: 'https://www.masoumeh-ashrafi.ir/blog/nextjs-seo',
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

export const posts: Post[] = [
  {
    title: seoBestPracticesFrontmatter.title,
    description: seoBestPracticesFrontmatter.description,
    date: seoBestPracticesFrontmatter.date,
    url: seoBestPracticesFrontmatter.url,
    author: seoBestPracticesFrontmatter.author,
    lang: seoBestPracticesFrontmatter.lang,
    tags: seoBestPracticesFrontmatter.tags,
    keywords: seoBestPracticesFrontmatter.keywords,
    canonical: seoBestPracticesFrontmatter.canonical,
  },
  {
    title: nextjsPerformanceFrontmatter.title,
    description: nextjsPerformanceFrontmatter.description,
    date: nextjsPerformanceFrontmatter.date,
    url: nextjsPerformanceFrontmatter.url,
    author: nextjsPerformanceFrontmatter.author,
    lang: nextjsPerformanceFrontmatter.lang,
    tags: nextjsPerformanceFrontmatter.tags,
    canonical: nextjsPerformanceFrontmatter.canonical,
    coverImage: nextjsPerformanceFrontmatter.coverImage,
  },
]