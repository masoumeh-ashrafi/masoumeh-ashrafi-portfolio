import Link from 'next/link'
import type { Post } from '@/lib/blog-types'

type Props = {
  post: Post
  className?: string
}

export default function PostCard({ post, className = '' }: Props) {
  const href = `/blog/${post.url}`
  const isPersian = post.lang === 'fa'

  return (
   <article
  lang={post.lang || 'en'}
  dir={isPersian ? 'rtl' : 'ltr'}
  className={`rounded-2xl border border-gray-200 p-6 ${className}`}
>
  
      {post.tags && post.tags.length > 0 && (
        <div className='mb-4 flex flex-wrap gap-2'>
          <span className='text-xs font-medium text-gray-500'>
  {isPersian ? 'فارسی' : 'English'}
</span>
          {post.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className='text-xs font-medium text-gray-500'
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <header>
        <h2 className='text-xl font-semibold tracking-tight'>
          <Link href={href}>
            {post.title}
          </Link>
        </h2>

        <time
          dateTime={post.date}
          className='mt-3 block text-sm text-gray-500'
        >
          {new Date(post.date).toLocaleDateString(
  isPersian ? 'fa-IR' : 'en-US',
  {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
)}
        </time>
      </header>

      <p className='mt-4 leading-7 text-gray-600'>
        {post.description}
      </p>

      <div className='mt-5'>
        <Link
          href={href}
          className='font-medium underline underline-offset-4'
        >
          {isPersian ? 'مطالعه مقاله' : 'Read article'}
          <span className='sr-only'>: {post.title}</span>
        </Link>
      </div>
    </article>
  )
}