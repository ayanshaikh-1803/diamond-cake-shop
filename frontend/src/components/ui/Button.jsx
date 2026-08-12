import { cn } from '../../utils/cn'

const variants = {
  primary:   'bg-amber-600 hover:bg-amber-700 text-white shadow-md hover:shadow-lg',
  secondary: 'bg-white hover:bg-amber-50 text-amber-700 border border-amber-600',
  danger:    'bg-red-600 hover:bg-red-700 text-white',
  ghost:     'hover:bg-amber-50 text-amber-700',
  dark:      'bg-gray-900 hover:bg-gray-800 text-white',
}
const sizes = {
  sm:  'px-3 py-1.5 text-sm',
  md:  'px-5 py-2.5 text-sm',
  lg:  'px-7 py-3 text-base',
  xl:  'px-8 py-4 text-lg',
  icon:'p-2',
}

export default function Button({ variant='primary', size='md', className, children, loading, ...props }) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed',
        variants[variant], sizes[size], className
      )}
    >
      {loading && <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  )
}
