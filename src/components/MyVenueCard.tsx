import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Moon, Pencil, Trash2, Users } from 'lucide-react'
import Avatar from './Avatar'
import VenueImage from './VenueImage'
import { getStayBadge, getUpcoming, hasStayStarted } from '../utils/bookings'
import { countNights } from '../utils/dates'
import { formatDateRange, formatPlace, formatPrice, plural } from '../utils/format'
import type { Venue } from '../types/venue'
import buttons from '../styles/buttons.module.css'
import styles from './MyVenueCard.module.css'

interface MyVenueCardProps {
  venue: Venue
  onEdit: () => void
  onDelete: () => void
  /** True for the first card: its photo is on the screen at once, so it loads first */
  isFirst?: boolean
}

/** One venue of the manager with its upcoming bookings: dates, guests and who booked */
function MyVenueCard({ venue, onEdit, onDelete, isFirst = false }: MyVenueCardProps) {
  const upcoming = getUpcoming(venue.bookings ?? [])
  const place = formatPlace(venue.location)

  return (
    <article className={styles.card}>
      <div className={styles.venue}>
        <VenueImage
          media={venue.media[0]}
          fallbackAlt={venue.name}
          className={styles.image}
          loading={isFirst ? 'eager' : 'lazy'}
        />
        <div className={styles.info}>
          <h3 className={styles.title}>
            <Link to={`/venues/${venue.id}`} className={styles.link}>
              {venue.name}
            </Link>
          </h3>
          {place && (
            <p className={`${styles.meta} ${styles.icon}`}>
              <MapPin size={16} aria-hidden="true" />
              {place}
            </p>
          )}
          <p className={styles.meta}>
            <span>
              <strong className={styles.price}>{formatPrice(venue.price)}</strong> / night
            </span>
            <span className={styles.icon}>
              <Users size={16} aria-hidden="true" />
              Up to {plural(venue.maxGuests, 'guest')}
            </span>
          </p>
          <div className={styles.actions}>
            <button type="button" className={buttons.secondary} onClick={onEdit}>
              <Pencil size={18} aria-hidden="true" />
              Edit
            </button>
            <button type="button" className={buttons.dangerOutline} onClick={onDelete}>
              <Trash2 size={18} aria-hidden="true" />
              Delete
            </button>
          </div>
        </div>
      </div>

      <h4 className={styles.subheading}>Upcoming bookings ({upcoming.length})</h4>

      {upcoming.length === 0 ? (
        <p className={styles.none}>
          <Moon size={18} aria-hidden="true" />
          No upcoming bookings
        </p>
      ) : (
        <ul className={styles.bookings}>
          {upcoming.map((booking) => {
            const from = new Date(booking.dateFrom)
            const to = new Date(booking.dateTo)
            const nights = countNights(from, to)
            return (
              <li key={booking.id} className={styles.booking}>
                <p className={styles.dates}>
                  <CalendarDays size={18} aria-hidden="true" />
                  {formatDateRange(from, to)}, {plural(nights, 'night')}
                </p>
                <p className={styles.guests}>
                  <Users size={16} aria-hidden="true" />
                  {plural(booking.guests, 'guest')}
                </p>
                {booking.customer && (
                  <p className={styles.customer}>
                    <Avatar name={booking.customer.name} url={booking.customer.avatar?.url} />
                    {booking.customer.name}
                  </p>
                )}
                <p
                  className={hasStayStarted(from) ? `${styles.badge} ${styles.now}` : styles.badge}
                >
                  <CalendarDays size={14} aria-hidden="true" />
                  {getStayBadge(from)}
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}

export default MyVenueCard
