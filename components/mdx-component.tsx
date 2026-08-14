import type { ComponentType } from 'react'
import getMDXDefaults from './mdx/MDXDefaults'
import { useMDXComponent } from 'next-contentlayer/hooks'

type MDXComponents = Record<string, ComponentType<any>>

type Props = {
  code: string
  components?: MDXComponents
  className?: string
}

export function MDXComponent({ code, components, className }: Props) {
  const Component = useMDXComponent(code)
  const defaults = getMDXDefaults()
  const merged = { ...defaults, ...(components || {}) }

  return (
    <div className={className}>
      <Component components={merged} />
    </div>
  )
}

export default MDXComponent
