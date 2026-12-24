import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react'

type GlassPanelProps = HTMLAttributes<HTMLElement> &
  Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel' | 'download'> & {
    as?: ElementType
    /** brighten on hover and focus, for links and buttons */
    interactive?: boolean
    children?: ReactNode
  }

/** Square liquid-glass surface. */
export default function GlassPanel({ as: Tag = 'div', interactive, className = '', children, ...rest }: GlassPanelProps) {
  return (
    <Tag className={`glass ${interactive ? 'glass--interactive' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
