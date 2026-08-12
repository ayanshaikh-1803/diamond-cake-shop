import { cn } from '../../utils/cn'
import { forwardRef } from 'react'

const Input = forwardRef(({ label, error, className, icon, ...props }, ref) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>}
      <input
        ref={ref}
        {...props}
        className={cn(
          'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all',
          'focus:border-amber-500 focus:ring-2 focus:ring-amber-100',
          'placeholder:text-gray-400',
          icon && 'pl-10',
          error && 'border-red-400 focus:border-red-400 focus:ring-red-100',
          className
        )}
      />
    </div>
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
))
Input.displayName = 'Input'
export default Input
