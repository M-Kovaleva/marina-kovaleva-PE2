import { useSearchParams } from 'react-router-dom'
import Hero from '../components/Hero'
import SearchForm from '../components/SearchForm'
import VenueResults from '../components/VenueResults'
import styles from './HomePage.module.css'
import CategoryChips from '../components/CategoryChips'
import { hasFilter } from '../utils/availability'
import { getSortOption } from '../constants'
import SortSelect from '../components/SortSelect'

function HomePage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() ?? ''
  const filter = {
    from: searchParams.get('from') ?? '',
    to: searchParams.get('to') ?? '',
    guests: Number(searchParams.get('guests')) || 1,
  }
  const order = getSortOption(searchParams.get('sort'))

  return (
    <div>
      <Hero>
        <SearchForm key={`search-${searchParams}`} />
      </Hero>
      <div className={styles.page}>
        <div className={styles.toolbar}>
          <CategoryChips />
          <SortSelect />
        </div>
        <VenueResults
          key={`results-${query}-${hasFilter(filter)}-${order.value}`}
          query={query}
          filter={filter}
          order={order}
        />
      </div>
    </div>
  )
}

export default HomePage
