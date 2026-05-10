import { Link, useLocation } from 'react-router-dom';
import { Plane, BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { bookings } = useBooking();
  const location = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/fleet', label: 'Our Fleet' },
    { to: '/search', label: 'Book a Jet' },
    { to: '/bookings', label: `My Bookings${bookings.length ? ` (${bookings.length})` : ''}` },
  ];

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <Plane size={22} />
        <span>JetBook</span>
      </Link>

      <ul className={`${styles.links} ${open ? styles.mobileOpen : ''}`}>
        {links.map(l => (
          <li key={l.to}>
            <Link
              to={l.to}
              className={`${styles.link} ${location.pathname === l.to ? styles.active : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/search" className={styles.cta} onClick={() => setOpen(false)}>
            Request Quote
          </Link>
        </li>
      </ul>

      <button className={styles.hamburger} onClick={() => setOpen(o => !o)} aria-label="Menu">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
