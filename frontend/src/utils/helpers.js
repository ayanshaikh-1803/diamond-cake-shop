export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export const getInitials = (name = '') =>
  name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

export const truncate = (str, n = 80) => str?.length > n ? str.slice(0, n) + '...' : str

export const getRatingColor = (r) =>
  r >= 4 ? 'text-green-600' : r >= 3 ? 'text-yellow-500' : 'text-red-500'

export const ORDER_STATUSES = [
  'Order Placed', 'Preparing', 'Baking', 'Out for Delivery', 'Delivered', 'Cancelled'
]

export const STATUS_COLOR = {
  'Order Placed':     'bg-blue-100 text-blue-700',
  'Preparing':        'bg-yellow-100 text-yellow-700',
  'Baking':           'bg-orange-100 text-orange-700',
  'Out for Delivery': 'bg-purple-100 text-purple-700',
  'Delivered':        'bg-green-100 text-green-700',
  'Cancelled':        'bg-red-100 text-red-700',
}

export const CATEGORIES = [
  { name: 'Bread',      icon: '🍞', slug: 'bread' },
  { name: 'Cakes',      icon: '🎂', slug: 'cakes' },
  { name: 'Cupcakes',   icon: '🧁', slug: 'cupcakes' },
  { name: 'Pastries',   icon: '🥐', slug: 'pastries' },
  { name: 'Cookies',    icon: '🍪', slug: 'cookies' },
  { name: 'Donuts',     icon: '🍩', slug: 'donuts' },
  { name: 'Brownies',   icon: '🍫', slug: 'brownies' },
  { name: 'Puffs',      icon: '🥧', slug: 'puffs' },
  { name: 'Pizza Base', icon: '🍕', slug: 'pizza-base' },
  { name: 'Baguette',   icon: '🥖', slug: 'baguette' },
]
