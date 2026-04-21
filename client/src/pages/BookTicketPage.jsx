import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";

const initialForm = {
  trainName: "",
  source: "",
  destination: "",
  passengerName: "",
  passengerID: "",
  age: "",
  coach: "S1",
  seatNumber: "",
};

function BookTicketPage() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const estimatedFare = useMemo(() => {
    const source = formData.source.trim().toLowerCase();
    const destination = formData.destination.trim().toLowerCase();
    if (!source || !destination || source === destination) return 260;
    return 320;
  }, [formData.source, formData.destination]);

  const onChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/book", formData);
      toast.success("Ticket booked successfully");
      setFormData(initialForm);
      navigate(`/ticket/${data.ticket.ticketNumber}`);
    } catch (error) {
      const message = error?.response?.data?.message || "Failed to book ticket";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-6 text-2xl font-bold text-blue-900">Book Ticket</h1>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
        {Object.entries(formData).map(([name, value]) => (
          <label key={name} className="flex flex-col gap-1 text-sm text-slate-700">
            <span className="font-medium">{name.replace(/([A-Z])/g, " $1")}</span>
            <input
              className="rounded-lg border border-blue-200 px-3 py-2 outline-none focus:border-blue-500"
              name={name}
              value={value}
              onChange={onChange}
              placeholder={`Enter ${name}`}
              required
            />
          </label>
        ))}
        <div className="sm:col-span-2 rounded-lg bg-blue-50 p-3 text-blue-900">
          Estimated Fare: <span className="font-bold">Rs. {estimatedFare}</span>
        </div>
        <button
          className="sm:col-span-2 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </section>
  );
}

export default BookTicketPage;
