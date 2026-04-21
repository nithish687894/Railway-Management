require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");
const { bookingSchema } = require("./validation");
const { calculateFare } = require("./fare");
const { Ticket } = require("./models");

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());

const getNextTicketNumber = () =>
  new Promise((resolve, reject) => {
    db.get("SELECT MAX(ticketNumber) AS maxTicketNumber FROM tickets", [], (error, row) => {
      if (error) return reject(error);
      const next = row?.maxTicketNumber ? row.maxTicketNumber + 1 : 1001;
      resolve(next);
    });
  });

app.post("/api/book", async (req, res) => {
  const parsed = bookingSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid booking data",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    const data = parsed.data;
    const ticketNumber = await getNextTicketNumber();
    const fare = calculateFare(data.source, data.destination, data.coach);
    const ticket = new Ticket({ ...data, fare, ticketNumber });

    db.run(
      `INSERT INTO tickets 
      (ticketNumber, trainName, source, destination, passengerName, passengerID, age, coach, seatNumber, fare) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        ticket.ticketNumber,
        ticket.trainName,
        ticket.source,
        ticket.destination,
        ticket.passenger.name,
        ticket.passenger.passengerID,
        ticket.passenger.age,
        ticket.coach.toUpperCase(),
        ticket.seatNumber,
        ticket.fare,
      ],
      function onInsert(error) {
        if (error) {
          return res.status(500).json({ message: "Failed to create ticket", error: error.message });
        }
        return res.status(201).json({
          message: "Ticket booked successfully",
          ticket: {
            id: this.lastID,
            ...ticket,
            coach: ticket.coach.toUpperCase(),
          },
        });
      }
    );
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
});

app.get("/api/tickets", (_, res) => {
  db.all("SELECT * FROM tickets ORDER BY id DESC", [], (error, rows) => {
    if (error) return res.status(500).json({ message: "Failed to fetch tickets", error: error.message });
    return res.json(rows);
  });
});

app.get("/api/ticket/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM tickets WHERE ticketNumber = ? OR id = ?", [id, id], (error, row) => {
    if (error) return res.status(500).json({ message: "Failed to fetch ticket", error: error.message });
    if (!row) return res.status(404).json({ message: "Ticket not found" });
    return res.json(row);
  });
});

app.delete("/api/ticket/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM tickets WHERE ticketNumber = ? OR id = ?", [id, id], function onDelete(error) {
    if (error) return res.status(500).json({ message: "Failed to cancel ticket", error: error.message });
    if (this.changes === 0) return res.status(404).json({ message: "Ticket not found" });
    return res.json({ message: "Ticket cancelled successfully" });
  });
});

app.get("/api/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
