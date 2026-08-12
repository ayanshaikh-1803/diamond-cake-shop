import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

export default function StarRating({ rating = 0, size = 'sm', showCount, count }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i + 1 <= rating) return 'full'
    if (i + 0.5 <= rating) return 'half'
    return 'empty'
  })
  const sz = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'
  return (
    <span className={`flex items-center gap-0.5 ${sz} text-amber-400`}>
      {stars.map((s, i) =>
        s === 'full' ? <FaStar key={i} /> :
        s === 'half' ? <FaStarHalfAlt key={i} /> :
        <FaRegStar key={i} className="text-gray-300" />
      )}
      {showCount && <span className="ml-1 text-gray-500 text-sm">({count})</span>}
    </span>
  )
}
