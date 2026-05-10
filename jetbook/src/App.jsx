import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Fleet from './pages/Fleet';
import Search from './pages/Search';
import Book from './pages/Book';
import Bookings from './pages/Bookings';

export default function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/search" element={<Search />} />
          <Route path="/book/:id" element={<Book />} />
          <Route path="/bookings" element={<Bookings />} />
        </Routes>
      </BookingProvider>
    </BrowserRouter>
  );
}
