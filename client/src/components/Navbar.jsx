import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-blue-700 text-white" : "text-blue-900 hover:bg-blue-100"
  }`;

function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-blue-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-blue-900">
          Railway Management
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <NavLink className={navLinkClass} to="/">
            Home
          </NavLink>
          <NavLink className={navLinkClass} to="/book">
            Book Ticket
          </NavLink>
          <NavLink className={navLinkClass} to="/bookings">
            All Bookings
          </NavLink>
          <NavLink className={navLinkClass} to="/cancel">
            Cancel Ticket
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
