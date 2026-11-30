import { Link } from 'react-router-dom'
import { CalendarDays, ChevronRight, CircleCheck, MapPin, Users } from 'lucide-react'
import VenueImage from './VenueImage'
import { countNights } from '../utils/dates'
import { formatDateRange, formatPlace, formatPrice, plural } from '../utils/format'
import type { Booking } from '../types/booking'
import styles from './BookingCard.module.css'
import { getStayBadge, hasStayStarted } from '../utils/bookings'

interface BookingCardProps {
  booking: Booking
  /** The stay has ended: "Completed" badge and a faded photo */
  isPast?: boolean
  /** True for the first card: its photo is on the screen at once, so it loads first */
  isFirst?: boolean
}

/** One stay of the customer. The whole card links to the venue page */
function BookingCard({ booking, isPast = false, isFirst = false }: BookingCardProps) {
  const { venue, guests } = booking
  const from = new Date(booking.dateFrom)
  const to = new Date(booking.dateTo)
  const nights = countNights(from, to)

  return (
    <article className={isPast ? `${styles.card} ${styles.past}` : styles.card}>
      <VenueImage
        media={venue?.media[0]}
        fallbackAlt={venue?.name ?? ''}
        className={styles.image}
        loading={isFirst ? 'eager' : 'lazy'}
      />

      <div className={styles.body}>
        {isPast ? (
          <p className={`${styles.badge} ${styles.completed}`}>
            <CircleCheck size={14} aria-hidden="true" />
            Completed
          </p>
        ) : (
          <p className={hasStayStarted(from) ? `${styles.badge} ${styles.now}` : styles.badge}>
            <CalendarDays size={14} aria-hidden="true" />
            {getStayBadge(from)}
          </p>
        )}
        <h3 className={styles.title}>
          {venue ? (
            <Link to={`/venues/${venue.id}`} className={styles.link}>
              {venue.name}
            </Link>
          ) : (
            'Venue no longer available'
          )}
        </h3>
        {venue && formatPlace(venue.location) && (
          <p className={styles.meta}>
            <MapPin size={16} aria-hidden="true" />
            {formatPlace(venue.location)}
          </p>
        )}
        <p className={styles.meta}>
          {/* Icon and dates stay together when the line wraps on a phone */}
          <span className={styles.dates}>
            <CalendarDays size={16} aria-hidden="true" />
            <strong>
              {formatDateRange(from, to)}, {plural(nights, 'night')}
            </strong>
          </span>
          <span className={styles.guests}>
            <Users size={16} aria-hidden="true" />
            {plural(guests, 'guest')}
          </span>
        </p>
      </div>

      {venue && (
        <p className={styles.total}>
          <strong>{formatPrice(nights * venue.price)}</strong>
          <span>total</span>
        </p>
      )}
      <ChevronRight size={20} aria-hidden="true" className={styles.arrow} />
    </article>
  )
}

export default BookingCard
