import { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Clock, CheckCircle } from 'lucide-react';
import { jets } from '../data/jets';
import { useBooking } from '../context/BookingContext';
import styles from './Book.module.css';

export default function Book() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addBooking } = useBooking();

  const jet = jets.find(j => j.id === id);
  const state = location.state || {};

  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    from: state.from || '',
    to: state.to || '',
    date: state.date || '',
    returnDate: '',
    passengers: state.passengers || 1,
    tripType: 'one-way',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [step, setStep] = useState(1); // 1: details, 2: contact, 3: confirm
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState(null);

  if (!jet) {
    return (
      <div className={styles.notFound}>
        <h2>Aircraft not found</h2>
        <button onClick={() => navigate('/fleet')}>Back to Fleet</button>
      </div>
    );
  }

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }));
  }

  // Estimate flight hours based on random factor (demo purposes)
  const estimatedHours = Math.max(1, Math.round(2 + Math.random() * 3));
  const total = jet.pricePerHour * estimatedHours;

  function handleSubmit() {
    const b = addBooking({ jet, ...form, estimatedHours, total });
    setBooking(b);
    setSubmitted(true);
  }

  if (submitted && booking) {
    return <Confirmation booking={booking} jet={jet} />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        {/* Left: booking form */}
        <div className={styles.formSection}>
          {/* Steps */}
          <div className={styles.steps}>
            {['Flight Details', 'Contact Info', 'Confirm'].map((s, i) => (
              <div key={s} className={`${styles.step} ${step === i + 1 ? styles.stepActive : ''} ${step > i + 1 ? styles.stepDone : ''}`}>
                <span className={styles.stepNum}>{step > i + 1 ? '✓' : i + 1}</span>
                <span>{s}</span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className={styles.formCard}>
              <h2>Flight Details</h2>

              <div className={styles.radioGroup}>
                {['one-way', 'round-trip'].map(t => (
                  <label key={t} className={`${styles.radioLabel} ${form.tripType === t ? styles.radioActive : ''}`}>
                    <input type="radio" name="tripType" value={t} checked={form.tripType === t} onChange={() => set('tripType', t)} />
                    {t === 'one-way' ? 'One Way' : 'Round Trip'}
                  </label>
                ))}
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label><MapPin size={13} /> Departure</label>
                  <input placeholder="City or airport code" value={form.from} onChange={e => set('from', e.target.value)} required />
                </div>
                <div className={styles.field}>
                  <label><MapPin size={13} /> Destination</label>
                  <input placeholder="City or airport code" value={form.to} onChange={e => set('to', e.target.value)} required />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label><Calendar size={13} /> Departure Date</label>
                  <input type="date" min={today} value={form.date} onChange={e => set('date', e.target.value)} required />
                </div>
                {form.tripType === 'round-trip' && (
                  <div className={styles.field}>
                    <label><Calendar size={13} /> Return Date</label>
                    <input type="date" min={form.date || today} value={form.returnDate} onChange={e => set('returnDate', e.target.value)} />
                  </div>
                )}
              </div>

              <div className={styles.field} style={{ maxWidth: 200 }}>
                <label><Users size={13} /> Passengers (max {jet.seats})</label>
                <input
                  type="number"
                  min={1}
                  max={jet.seats}
                  value={form.passengers}
                  onChange={e => set('passengers', Math.min(jet.seats, Number(e.target.value)))}
                />
              </div>

              <div className={styles.field}>
                <label>Special Requests / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Dietary requirements, ground transport, catering preferences..."
                  value={form.notes}
                  onChange={e => set('notes', e.target.value)}
                />
              </div>

              <button className={styles.nextBtn} onClick={() => setStep(2)} disabled={!form.from || !form.to || !form.date}>
                Continue to Contact Info →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className={styles.formCard}>
              <h2>Contact Information</h2>

              <div className={styles.field}>
                <label>Full Name</label>
                <input placeholder="As on passport" value={form.name} onChange={e => set('name', e.target.value)} required />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Email Address</label>
                  <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                </div>
                <div className={styles.field}>
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+1 (000) 000-0000" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
              </div>

              <div className={styles.btnRow}>
                <button className={styles.backBtn} onClick={() => setStep(1)}>← Back</button>
                <button className={styles.nextBtn} onClick={() => setStep(3)} disabled={!form.name || !form.email}>
                  Review Booking →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.formCard}>
              <h2>Confirm Your Booking</h2>
              <div className={styles.summary}>
                <Row label="Aircraft" value={jet.name} />
                <Row label="Category" value={jet.category} />
                <Row label="Route" value={`${form.from} → ${form.to}`} />
                <Row label="Date" value={form.date} />
                {form.tripType === 'round-trip' && <Row label="Return" value={form.returnDate} />}
                <Row label="Passengers" value={form.passengers} />
                <Row label="Est. Flight Time" value={`~${estimatedHours}h`} />
                <Row label="Contact" value={form.name} />
                <Row label="Email" value={form.email} />
                {form.notes && <Row label="Notes" value={form.notes} />}
                <div className={styles.totalRow}>
                  <span>Estimated Total</span>
                  <span className={styles.totalPrice}>${total.toLocaleString()}</span>
                </div>
              </div>
              <p className={styles.disclaimer}>
                * Final pricing may vary based on fuel surcharges, handling fees, and routing. Our team will confirm within 2 hours.
              </p>
              <div className={styles.btnRow}>
                <button className={styles.backBtn} onClick={() => setStep(2)}>← Back</button>
                <button className={styles.confirmBtn} onClick={handleSubmit}>
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: aircraft summary */}
        <aside className={styles.aircraftPanel}>
          <img src={jet.image} alt={jet.name} className={styles.aircraftImg} />
          <div className={styles.aircraftInfo}>
            <span className={styles.aircraftCat}>{jet.category}</span>
            <h3>{jet.name}</h3>
            <div className={styles.aircraftSpecs}>
              <span>👥 Up to {jet.seats} passengers</span>
              <span>🌐 {jet.range.toLocaleString()} nm range</span>
              <span>⚡ {jet.speed} km/h</span>
            </div>
            <div className={styles.aircraftFeatures}>
              {jet.features.map(f => (
                <span key={f} className={styles.featTag}>✓ {f}</span>
              ))}
            </div>
            <div className={styles.rateBox}>
              <span className={styles.rateLabel}>Charter Rate</span>
              <span className={styles.rateValue}>${jet.pricePerHour.toLocaleString()}<small>/hour</small></span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.88rem' }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function Confirmation({ booking, jet }) {
  const navigate = useNavigate();
  return (
    <div className={styles.confirmation}>
      <div className={styles.confirmCard}>
        <CheckCircle size={52} color="#c9a84c" />
        <h2>Booking Confirmed!</h2>
        <p>Your booking reference is</p>
        <div className={styles.bookingRef}>{booking.id}</div>
        <p className={styles.confirmMsg}>
          We've received your request for the <strong>{jet.name}</strong>.<br />
          Our aviation team will contact <strong>{booking.email}</strong> within 2 hours to finalize your journey.
        </p>
        <div className={styles.confirmActions}>
          <button onClick={() => navigate('/bookings')} className={styles.confirmBtn}>View My Bookings</button>
          <button onClick={() => navigate('/')} className={styles.backBtn}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}
