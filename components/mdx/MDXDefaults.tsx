import Image from 'next/image'
import Link from 'next/link'

export const LinkWrapper = ({ href, children, ...props }: any) => {
  const isInternal = typeof href === 'string' && href.startsWith('/')
  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' {...props}>
      {children}
    </a>
  )
}

export const Img = (props: any) => {
  // Use next/image when possible, fallback to img
  try {
    const { src, alt, width, height } = props
    if (src) {
      return (
        <Image
          src={src}
          alt={alt || ''}
          width={width || 800}
          height={height || 400}
        />
      )
    }
  } catch (e) {
    /* ignore */
  }
  return <img {...props} loading='lazy' />
}

export const Pre = (props: any) => (
  <pre className='rounded-md bg-gray-900 p-4' {...props} />
)
export const Code = (props: any) => (
  <code className='font-mono text-sm' {...props} />
)

export function getMDXDefaults() {
  return {
    a: LinkWrapper,
    img: Img,
    pre: Pre,
    code: Code,
  }
}

export default getMDXDefaults
