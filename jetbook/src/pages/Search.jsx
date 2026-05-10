import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, SlidersHorizontal, X } from 'lucide-react';
import { jets, airports } from '../data/jets';
import { useBooking } from '../context/BookingContext';
import styles from './Search.module.css';

const categories = ['All', 'Light Jet', 'Super Midsize', 'Large Cabin', 'Ultra Long Range'];

export default function Search() {
  const { searchParams, setSearchParams } = useBooking();
  const navigate = useNavigate();

  const [from, setFrom] = useState(searchParams?.from || '');
  const [to, setTo] = useState(searchParams?.to || '');
  const [date, setDate] = useState(searchParams?.date || '');
  const [passengers, setPassengers] = useState(searchParams?.passengers || 1);
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(20000);
  const [showFilters, setShowFilters] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const filtered = jets.filter(j => {
    if (category !== 'All' && j.category !== category) return false;
    if (j.pricePerHour > maxPrice) return false;
    if (passengers > j.seats) return false;
    return true;
  });

  function handleSearch(e) {
    e.preventDefault();
    setSearchParams({ from, to, date, passengers });
  }

  return (
    <div className={styles.page}>
      {/* Top search bar */}
      <div className={styles.topBar}>
        <form className={styles.searchForm} onSubmit={handleSearch}>
          <div className={styles.field}>
            <label><MapPin size={12} /> From</label>
            <input list="sf-from" placeholder="Departure" value={from} onChange={e => setFrom(e.target.value)} />
            <datalist id="sf-from">{airports.map(a => <option key={a.code} value={`${a.city} (${a.code})`} />)}</datalist>
          </div>
          <div className={styles.field}>
            <label><MapPin size={12} /> To</label>
            <input list="sf-to" placeholder="Destination" value={to} onChange={e => setTo(e.target.value)} />
            <datalist id="sf-to">{airports.map(a => <option key={a.code} value={`${a.city} (${a.code})`} />)}</datalist>
          </div>
          <div className={styles.field}>
            <label><Calendar size={12} /> Date</label>
            <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label><Users size={12} /> Pax</label>
            <input type="number" min={1} max={19} value={passengers} onChange={e => setPassengers(Number(e.target.value))} />
          </div>
          <button type="submit" className={styles.updateBtn}>Update</button>
        </form>
      </div>

      <div className={styles.layout}>
        {/* Filters sidebar */}
        <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarHeader}>
            <h3><SlidersHorizontal size={16} /> Filters</h3>
            <button className={styles.closeFilters} onClick={() => setShowFilters(false)}><X size={18} /></button>
          </div>

          <div className={styles.filterGroup}>
            <label>Aircraft Category</label>
            {categories.map(c => (
              <button
                key={c}
                className={`${styles.catBtn} ${category === c ? styles.catActive : ''}`}
                onClick={() => setCategory(c)}
              >{c}</button>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <label>Max Price / Hour: <strong>${maxPrice.toLocaleString()}</strong></label>
            <input
              type="range"
              min={3000}
              max={20000}
              step={500}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className={styles.range}
            />
            <div className={styles.rangeLabels}>
              <span>$3,000</span>
              <span>$20,000</span>
            </div>
          </div>
        </aside>

        {/* Results */}
        <main className={styles.results}>
          <div className={styles.resultsHeader}>
            <span>{filtered.length} aircraft available{from && to ? ` · ${from} → ${to}` : ''}</span>
            <button className={styles.filterToggle} onClick={() => setShowFilters(s => !s)}>
              <SlidersHorizontal size={15} /> Filters
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <p>No jets match your criteria.</p>
              <button onClick={() => { setCategory('All'); setMaxPrice(20000); }}>Clear filters</button>
            </div>
          ) : (
            <div className={styles.list}>
              {filtered.map(jet => (
                <JetListCard key={jet.id} jet={jet} date={date} from={from} to={to} passengers={passengers} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function JetListCard({ jet, date, from, to, passengers }) {
  return (
    <div className={styles.jetCard}>
      <img src={jet.image} alt={jet.name} className={styles.jetImg} />
      <div className={styles.jetInfo}>
        <div className={styles.jetTop}>
          <div>
            <span className={styles.jetCat}>{jet.category}</span>
            <h2>{jet.name}</h2>
          </div>
          <div className={styles.jetPriceBlock}>
            <span className={styles.jetPrice}>${jet.pricePerHour.toLocaleString()}<span>/hr</span></span>
          </div>
        </div>
        <p className={styles.jetDesc}>{jet.description}</p>
        <div className={styles.jetMeta}>
          <span>👥 {jet.seats} seats</span>
          <span>🌐 {jet.range.toLocaleString()} nm</span>
          <span>⚡ {jet.speed} km/h</span>
          {jet.features.slice(0, 3).map(f => <span key={f}>✓ {f}</span>)}
        </div>
        <div className={styles.jetActions}>
          <Link
            to={`/book/${jet.id}`}
            state={{ from, to, date, passengers }}
            className={styles.bookBtn}
          >
            Book This Jet
          </Link>
        </div>
      </div>
    </div>
  );
}
