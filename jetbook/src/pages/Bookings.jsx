import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import styles from './Bookings.module.css';

export default function Bookings() {
  const { bookings } = useBooking();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>My Bookings</h1>
        <p>{bookings.length === 0 ? 'No bookings yet.' : `${bookings.length} booking${bookings.length > 1 ? 's' : ''}`}</p>
      </div>

      {bookings.length === 0 ? (
        <div className={styles.empty}>
          <span>✈️</span>
          <h2>No bookings yet</h2>
          <p>Your confirmed flights will appear here.</p>
          <Link to="/search" className={styles.cta}>Book a Jet</Link>
        </div>
      ) : (
        <div className={styles.list}>
          {bookings.map(b => (
            <div key={b.id} className={styles.card}>
              <img src={b.jet.image} alt={b.jet.name} className={styles.img} />
              <div className={styles.info}>
                <div className={styles.topRow}>
                  <div>
                    <span className={styles.cat}>{b.jet.category}</span>
                    <h2>{b.jet.name}</h2>
                  </div>
                  <span className={styles.status}>Confirmed</span>
                </div>

                <div className={styles.route}>
                  <span>{b.from}</span>
                  <span className={styles.arrow}>→</span>
                  <span>{b.to}</span>
                </div>

                <div className={styles.meta}>
                  <span>📅 {b.date}</span>
                  <span>👥 {b.passengers} passenger{b.passengers > 1 ? 's' : ''}</span>
                  <span>⏱ ~{b.estimatedHours}h flight</span>
                </div>

                <div className={styles.footer}>
                  <div>
                    <span className={styles.refLabel}>Ref</span>
                    <span className={styles.ref}>{b.id}</span>
                  </div>
                  <span className={styles.total}>${b.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
