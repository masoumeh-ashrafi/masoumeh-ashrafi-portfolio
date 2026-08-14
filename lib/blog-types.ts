export type Post = {
  title: string
  description: string
  date: string
  url: string
  author?: string
  lang?: string
  tags?: string[]
 keywords?: string[]
  canonical?: string
  coverImage?: string
  body?: {
    code: string
  }
}