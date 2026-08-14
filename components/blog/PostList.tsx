import type { Post } from '@/lib/blog-types'
import PostCard from './PostCard'
import { posts as allPosts } from '@/lib/blog-posts'

// import { allPosts } from '@/contentlayer/generated'

type Props = {
  posts?: Post[]
}

export default function PostList({ posts = allPosts }: Props) {
  const sortedPosts = [...posts].sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  if (sortedPosts.length === 0) {
    return <p>No articles published yet.</p>
  }

  return (
    <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
      {sortedPosts.map(post => (
        <PostCard key={post.url} post={post} />
      ))}
    </div>
  )
}