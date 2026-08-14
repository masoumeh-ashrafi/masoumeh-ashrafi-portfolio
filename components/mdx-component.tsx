import type { ReactNode } from 'react'
import getMDXDefaults from './mdx/MDXDefaults'

type MDXComponents = Record<string, unknown>

type Props = {
  children: ReactNode
  components?: MDXComponents
  className?: string
}

export function MDXComponent({
  children,
  components,
  className,
}: Props) {
  const defaults = getMDXDefaults()

  void defaults
  void components

  return (
    <div className={className}>
      {children}
    </div>
  )
}

export default MDXComponent