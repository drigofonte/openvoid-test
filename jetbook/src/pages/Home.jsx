import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, ArrowRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { airports, popularRoutes } from '../data/jets';
import { useBooking } from '../context/BookingContext';
import styles from './Home.module.css';

export default function Home() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const { setSearchParams } = useBooking();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];

  function handleSearch(e) {
    e.preventDefault();
    setSearchParams({ from, to, date, passengers });
    navigate('/search');
  }

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Private Aviation Redefined</p>
          <h1 className={styles.heroTitle}>
            Fly on Your<br />
            <span className={styles.heroGold}>Own Terms</span>
          </h1>
          <p className={styles.heroSub}>
            Book private jets instantly. No queues, no compromise — just pure freedom at 45,000 feet.
          </p>

          {/* Search card */}
          <form className={styles.searchCard} onSubmit={handleSearch}>
            <div className={styles.searchRow}>
              <div className={styles.searchField}>
                <label><MapPin size={14} /> From</label>
                <input
                  list="airports-from"
                  placeholder="Departure city or airport"
                  value={from}
                  onChange={e => setFrom(e.target.value)}
                  required
                />
                <datalist id="airports-from">
                  {airports.map(a => (
                    <option key={a.code} value={`${a.city} (${a.code})`} />
                  ))}
                </datalist>
              </div>

              <div className={styles.searchField}>
                <label><MapPin size={14} /> To</label>
                <input
                  list="airports-to"
                  placeholder="Destination city or airport"
                  value={to}
                  onChange={e => setTo(e.target.value)}
                  required
                />
                <datalist id="airports-to">
                  {airports.map(a => (
                    <option key={a.code} value={`${a.city} (${a.code})`} />
                  ))}
                </datalist>
              </div>

              <div className={styles.searchField}>
                <label><Calendar size={14} /> Date</label>
                <input
                  type="date"
                  min={today}
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  required
                />
              </div>

              <div className={styles.searchField}>
                <label><Users size={14} /> Passengers</label>
                <input
                  type="number"
                  min={1}
                  max={19}
                  value={passengers}
                  onChange={e => setPassengers(Number(e.target.value))}
                />
              </div>
            </div>

            <button type="submit" className={styles.searchBtn}>
              Search Available Jets <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        {[
          { value: '500+', label: 'Aircraft Available' },
          { value: '180+', label: 'Countries Served' },
          { value: '50K+', label: 'Flights Completed' },
          { value: '24/7', label: 'Concierge Support' },
        ].map(s => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Popular Routes */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Popular Routes</h2>
          <Link to="/search" className={styles.seeAll}>View all routes <ChevronRight size={14} /></Link>
        </div>
        <div className={styles.routeGrid}>
          {popularRoutes.map(r => (
            <button
              key={`${r.fromCode}-${r.toCode}`}
              className={styles.routeCard}
              onClick={() => {
                setSearchParams({ from: `${r.from} (${r.fromCode})`, to: `${r.to} (${r.toCode})`, date: '', passengers: 1 });
                navigate('/search');
              }}
            >
              <div className={styles.routeRoute}>
                <span>{r.from}</span>
                <span className={styles.routeArrow}>→</span>
                <span>{r.to}</span>
              </div>
              <div className={styles.routeMeta}>
                <span>{r.duration}</span>
                <span className={styles.routePrice}>from ${r.price.toLocaleString()}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className={styles.section}>
        <h2 className={styles.centerTitle}>Why Choose JetBook</h2>
        <div className={styles.featureGrid}>
          {[
            { icon: '⚡', title: 'Instant Booking', desc: 'Confirm your flight in minutes, not days. Our real-time availability engine has you covered.' },
            { icon: '🛡️', title: 'Verified Fleet', desc: 'Every aircraft is safety-certified, maintained to the highest international standards.' },
            { icon: '🎩', title: 'White-Glove Service', desc: 'Dedicated concierge from booking to landing. We handle every last detail.' },
            { icon: '💎', title: 'Transparent Pricing', desc: 'No hidden fees. See your full trip cost upfront before you commit.' },
            { icon: '🌍', title: 'Global Network', desc: 'Access to over 5,000 private terminals worldwide, including hard-to-reach destinations.' },
            { icon: '🔒', title: 'Total Privacy', desc: 'Your travel details, passenger list, and itinerary are always strictly confidential.' },
          ].map(f => (
            <div key={f.title} className={styles.featureCard}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>Ready to Fly Private?</h2>
        <p>Join thousands of discerning travellers who never settle for less.</p>
        <Link to="/fleet" className={styles.ctaBtn}>Explore Our Fleet</Link>
      </section>
    </div>
  );
}
