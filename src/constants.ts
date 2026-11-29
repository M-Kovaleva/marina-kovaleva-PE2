import type { VenueMeta } from './types/venue'

/** Most guests one venue can have (the API limit) */
export const MAX_GUESTS = 100

/** Longest alt text for a photo or an avatar */
export const MAX_ALT = 120

/** The four amenities of a venue, in the order we show them */
export const AMENITIES: { key: keyof VenueMeta; label: string }[] = [
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'parking', label: 'Parking' },
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'pets', label: 'Pets' },
]

/** One way to order the venue list: `value` goes in the URL (?sort=…), the API gets the rest */
export interface SortOption {
  value: string
  label: string
  sort: 'created' | 'price'
  sortOrder: 'asc' | 'desc'
}

/** The first one is the default (no `sort` in the URL) */
export const SORT_OPTIONS: SortOption[] = [
  { value: 'newest', label: 'Newest', sort: 'created', sortOrder: 'desc' },
  { value: 'price-asc', label: 'Price: low to high', sort: 'price', sortOrder: 'asc' },
  { value: 'price-desc', label: 'Price: high to low', sort: 'price', sortOrder: 'desc' },
]

/** The sort from the URL, or the default one when it is missing or unknown */
export function getSortOption(value: string | null): SortOption {
  return SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0]
}
