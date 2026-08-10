import { cn } from '../../utils/cn'

export default function GlassPanel({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cn(
        'glass-panel elevation-surface rounded-2xl shadow-glass',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
