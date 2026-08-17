import { cn } from '../../utils/cn'

export default function GlassPanel({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cn(
        'surface-card rounded-2xl',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
