import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";

function AllBookingsPage() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const { data } = await api.get("/tickets");
        setTickets(data);
      } catch {
        toast.error("Unable to fetch bookings");
      }
    };
    fetchTickets();
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-4 text-2xl font-bold text-blue-900">All Bookings</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-blue-200 text-sm">
          <thead className="bg-blue-100 text-blue-900">
            <tr>
              <th className="p-2 text-left">Ticket No</th>
              <th className="p-2 text-left">Passenger</th>
              <th className="p-2 text-left">Route</th>
              <th className="p-2 text-left">Coach/Seat</th>
              <th className="p-2 text-left">Fare</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="border-t border-blue-100">
                <td className="p-2 text-blue-800">
                  <Link to={`/ticket/${ticket.ticketNumber}`}>{ticket.ticketNumber}</Link>
                </td>
                <td className="p-2">{ticket.passengerName}</td>
                <td className="p-2">{ticket.source} to {ticket.destination}</td>
                <td className="p-2">{ticket.coach} / {ticket.seatNumber}</td>
                <td className="p-2">Rs. {ticket.fare}</td>
              </tr>
            ))}
            {tickets.length === 0 && (
              <tr>
                <td className="p-3 text-center text-slate-500" colSpan={5}>
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AllBookingsPage;
