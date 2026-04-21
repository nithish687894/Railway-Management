import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 p-8 text-white shadow-lg">
      <h1 className="text-3xl font-bold sm:text-4xl">Welcome to Railway Management System</h1>
      <p className="mt-3 max-w-2xl text-blue-100">
        Book tickets, view booking details, manage cancellations, and monitor all reservations in one place.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-800" to="/book">
          Book Ticket
        </Link>
        <Link className="rounded-lg border border-white px-4 py-2 font-semibold text-white" to="/bookings">
          View All Bookings
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
