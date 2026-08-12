import { cn } from '../../utils/cn'

const variants = {
  amber:  'bg-amber-100 text-amber-800',
  green:  'bg-green-100 text-green-800',
  red:    'bg-red-100 text-red-800',
  blue:   'bg-blue-100 text-blue-800',
  gray:   'bg-gray-100 text-gray-700',
  orange: 'bg-orange-100 text-orange-800',
}

export default function Badge({ variant = 'gray', className, children }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}
