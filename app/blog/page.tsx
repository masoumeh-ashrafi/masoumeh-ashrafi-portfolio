import type { Metadata } from 'next'
import PostList from '@/components/blog/PostList'

export const metadata: Metadata = {
  title: 'Frontend Architecture, Performance & SEO | Masoumeh Ashrafi',
  description:
    'Technical articles by Masoumeh Ashrafi on frontend architecture, Next.js, TypeScript, web performance, technical SEO, accessibility, and RTL/i18n.',
  alternates: {
    canonical: '/blog',
  },
}

export default function BlogPage() {
  return (
    <div className='container mx-auto px-4 py-12 sm:py-16'>
      <header className='max-w-3xl'>
        <p className='text-sm font-medium uppercase tracking-wider text-gray-500'>
          Writing
        </p>

        <h1 className='mt-3 text-4xl font-bold tracking-tight sm:text-5xl'>
          Frontend Architecture, Performance & Inclusive Web Engineering
        </h1>

        <p className='mt-5 text-lg leading-8 text-gray-600'>
          Practical articles on frontend architecture, Next.js, TypeScript,
          web performance, technical SEO, accessibility, and RTL/i18n —
          focused on the engineering decisions behind reliable digital
          experiences.
        </p>
      </header>

      <section
        className='mt-14'
        aria-labelledby='latest-articles'
      >
        <h2
          id='latest-articles'
          className='text-2xl font-semibold tracking-tight'
        >
          Latest Articles
        </h2>

        <div className='mt-6'>
          <PostList />
        </div>
      </section>
    </div>
  )
}