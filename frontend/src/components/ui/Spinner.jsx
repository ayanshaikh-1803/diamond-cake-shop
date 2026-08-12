export default function Spinner({ size = 'md', className = '' }) {
  const s = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div className={`${s[size]} border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin`} />
    </div>
  )
}
