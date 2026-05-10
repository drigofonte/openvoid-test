import { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [searchParams, setSearchParams] = useState(null);

  function addBooking(booking) {
    const id = `JB-${Date.now().toString(36).toUpperCase()}`;
    const newBooking = { ...booking, id, createdAt: new Date().toISOString() };
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  }

  return (
    <BookingContext.Provider value={{ bookings, addBooking, searchParams, setSearchParams }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
