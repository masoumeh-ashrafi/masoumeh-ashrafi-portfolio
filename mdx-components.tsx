import type { MDXComponents } from 'mdx/types'

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-12 mb-5 text-3xl font-bold tracking-tight text-white">
      {children}
    </h2>
  ),

  h3: ({ children }) => (
    <h3 className="mt-10 mb-4 text-2xl font-semibold text-white">
      {children}
    </h3>
  ),

  p: ({ children }) => (
    <p className="my-5 leading-9 text-gray-300">
      {children}
    </p>
  ),

  ul: ({ children }) => (
    <ul className="my-6 list-disc space-y-3 pr-6 text-gray-300">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="my-6 list-decimal space-y-3 pr-6 text-gray-300">
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="leading-8">
      {children}
    </li>
  ),

  strong: ({ children }) => (
    <strong className="font-bold text-white">
      {children}
    </strong>
  ),

  code: ({ children }) => (
    <code className="rounded bg-zinc-800 px-1.5 py-1 text-sm text-gray-200">
      {children}
    </code>
  ),

  pre: ({ children }) => (
    <pre className="my-8 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-5 text-sm leading-7">
      {children}
    </pre>
  ),

  blockquote: ({ children }) => (
    <blockquote className="my-8 border-r-4 border-zinc-600 pr-5 text-gray-400">
      {children}
    </blockquote>
  ),
}

export function useMDXComponents(): MDXComponents {
  return components
}