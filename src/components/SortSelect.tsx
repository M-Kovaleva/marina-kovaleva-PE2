import type { ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpDown, ChevronDown } from 'lucide-react'
import { SORT_OPTIONS, getSortOption } from '../constants'
import forms from '../styles/forms.module.css'
import styles from './SortSelect.module.css'

/**
 * Order of the venue list. The choice goes in the URL (?sort=…), like the search,
 * and the default (Newest) leaves the URL clean. No visible label: the sort icon shows
 * what it is, and screen readers read "Sort by" from aria-label
 */
function SortSelect() {
  const [searchParams, setSearchParams] = useSearchParams()
  const current = getSortOption(searchParams.get('sort'))

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(searchParams)
    if (event.target.value === SORT_OPTIONS[0].value) params.delete('sort')
    else params.set('sort', event.target.value)
    setSearchParams(params)
  }

  return (
    // Icons on both sides like the other fields: sort icon on the left, our own arrow on the right
    <div className={styles.control}>
      <ArrowUpDown size={20} aria-hidden="true" className={styles.icon} />
      <select
        className={`${forms.input} ${styles.select}`}
        aria-label="Sort by"
        value={current.value}
        onChange={handleChange}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={20} aria-hidden="true" className={styles.arrow} />
    </div>
  )
}

export default SortSelect
