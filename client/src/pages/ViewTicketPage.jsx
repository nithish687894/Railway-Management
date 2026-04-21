import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import toast from "react-hot-toast";
import api from "../api";
import TicketCard from "../components/TicketCard";

function ViewTicketPage() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const ticketRef = useRef(null);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const { data } = await api.get(`/ticket/${id}`);
        setTicket(data);
      } catch {
        toast.error("Unable to fetch ticket");
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id]);

  const downloadPdf = async () => {
    if (!ticketRef.current) return;
    const canvas = await html2canvas(ticketRef.current, { scale: 2 });
    const image = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const width = 190;
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(image, "PNG", 10, 10, width, height);
    pdf.save(`ticket-${ticket.ticketNumber}.pdf`);
  };

  if (loading) return <p className="text-blue-800">Loading ticket...</p>;
  if (!ticket) return <p className="text-red-600">Ticket not found.</p>;

  return (
    <section className="space-y-4">
      <div ref={ticketRef}>
        <TicketCard ticket={ticket} />
      </div>
      <button
        className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
        onClick={downloadPdf}
        type="button"
      >
        Download PDF
      </button>
    </section>
  );
}

export default ViewTicketPage;
