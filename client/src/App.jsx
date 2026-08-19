import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ArtisanProfile from "./pages/ArtisanProfile";
import BookingForm from "./pages/BookingForm";
import BookingConfirmation from "./pages/BookingConfirmation";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artisan/:id" element={<ArtisanProfile />} />
          <Route path="/artisan/:id/book" element={<BookingForm />} />
          <Route path="/booking/:id" element={<BookingConfirmation />} />
        </Routes>
      </main>
    </>
  );
}
