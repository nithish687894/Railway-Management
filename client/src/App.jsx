import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BookTicketPage from "./pages/BookTicketPage";
import ViewTicketPage from "./pages/ViewTicketPage";
import AllBookingsPage from "./pages/AllBookingsPage";
import CancelTicketPage from "./pages/CancelTicketPage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-blue-50">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book" element={<BookTicketPage />} />
            <Route path="/ticket/:id" element={<ViewTicketPage />} />
            <Route path="/bookings" element={<AllBookingsPage />} />
            <Route path="/cancel" element={<CancelTicketPage />} />
          </Routes>
        </main>
        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;
