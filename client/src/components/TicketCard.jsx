function TicketCard({ ticket }) {
  if (!ticket) return null;

  return (
    <div className="rounded-xl border-2 border-blue-300 bg-white p-6 shadow-md">
      <div className="mb-4 border-b border-dashed border-blue-300 pb-3">
        <h2 className="text-2xl font-bold text-blue-900">Indian Railways e-Ticket</h2>
        <p className="text-sm text-blue-700">Railway Management System</p>
      </div>
      <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
        <p><span className="font-semibold text-blue-900">Ticket No:</span> {ticket.ticketNumber}</p>
        <p><span className="font-semibold text-blue-900">Train Name:</span> {ticket.trainName}</p>
        <p><span className="font-semibold text-blue-900">From:</span> {ticket.source}</p>
        <p><span className="font-semibold text-blue-900">To:</span> {ticket.destination}</p>
        <p><span className="font-semibold text-blue-900">Passenger:</span> {ticket.passengerName || ticket.passenger?.name}</p>
        <p><span className="font-semibold text-blue-900">Passenger ID:</span> {ticket.passengerID || ticket.passenger?.passengerID}</p>
        <p><span className="font-semibold text-blue-900">Age:</span> {ticket.age || ticket.passenger?.age}</p>
        <p><span className="font-semibold text-blue-900">Coach:</span> {ticket.coach}</p>
        <p><span className="font-semibold text-blue-900">Seat No:</span> {ticket.seatNumber}</p>
        <p><span className="font-semibold text-blue-900">Fare:</span> Rs. {ticket.fare}</p>
      </div>
    </div>
  );
}

export default TicketCard;
