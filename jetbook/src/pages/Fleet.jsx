import { Link } from 'react-router-dom';
import { Wifi, Users, Zap, Globe } from 'lucide-react';
import { jets } from '../data/jets';
import styles from './Fleet.module.css';

const categoryColors = {
  'Light Jet': '#4a9eff',
  'Super Midsize': '#a855f7',
  'Large Cabin': '#22c55e',
  'Ultra Long Range': '#c9a84c',
};

export default function Fleet() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>World-Class Aircraft</p>
        <h1>Our Fleet</h1>
        <p className={styles.sub}>
          From agile light jets to ultra-long-range flagships — every aircraft is
          meticulously maintained and fully crewed.
        </p>
      </div>

      <div className={styles.grid}>
        {jets.map(jet => (
          <div key={jet.id} className={styles.card}>
            <div className={styles.imgWrap}>
              <img src={jet.image} alt={jet.name} />
              <span
                className={styles.badge}
                style={{ background: categoryColors[jet.category] + '22', color: categoryColors[jet.category], borderColor: categoryColors[jet.category] + '44' }}
              >
                {jet.category}
              </span>
            </div>
            <div className={styles.body}>
              <h2>{jet.name}</h2>
              <p className={styles.desc}>{jet.description}</p>

              <div className={styles.specs}>
                <div className={styles.spec}>
                  <Users size={14} />
                  <span>{jet.seats} seats</span>
                </div>
                <div className={styles.spec}>
                  <Globe size={14} />
                  <span>{jet.range.toLocaleString()} nm range</span>
                </div>
                <div className={styles.spec}>
                  <Zap size={14} />
                  <span>{jet.speed} km/h</span>
                </div>
                <div className={styles.spec}>
                  <Wifi size={14} />
                  <span>{jet.features.includes('Wi-Fi') ? 'Wi-Fi' : 'No Wi-Fi'}</span>
                </div>
              </div>

              <div className={styles.features}>
                {jet.features.map(f => (
                  <span key={f} className={styles.featureTag}>{f}</span>
                ))}
              </div>

              <div className={styles.footer}>
                <div>
                  <span className={styles.priceLabel}>From</span>
                  <span className={styles.price}>${jet.pricePerHour.toLocaleString()}<span className={styles.perHr}>/hr</span></span>
                </div>
                <Link to={`/book/${jet.id}`} className={styles.bookBtn}>Book Now</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
