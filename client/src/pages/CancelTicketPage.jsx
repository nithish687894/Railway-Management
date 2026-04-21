import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api";

function CancelTicketPage() {
  const [ticketNumber, setTicketNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const onCancel = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await api.delete(`/ticket/${ticketNumber}`);
      toast.success("Ticket cancelled successfully");
      setTicketNumber("");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to cancel ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-xl rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-4 text-2xl font-bold text-blue-900">Cancel Ticket</h1>
      <form className="space-y-4" onSubmit={onCancel}>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Ticket Number</span>
          <input
            className="rounded-lg border border-blue-200 px-3 py-2 outline-none focus:border-blue-500"
            value={ticketNumber}
            onChange={(event) => setTicketNumber(event.target.value)}
            placeholder="Enter ticket number"
            required
          />
        </label>
        <button
          className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Cancelling..." : "Cancel Booking"}
        </button>
      </form>
    </section>
  );
}

export default CancelTicketPage;
