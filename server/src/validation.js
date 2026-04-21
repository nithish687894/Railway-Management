const { z } = require("zod");

const bookingSchema = z.object({
  trainName: z.string().trim().min(2),
  source: z.string().trim().min(2),
  destination: z.string().trim().min(2),
  passengerName: z.string().trim().min(2),
  passengerID: z.string().trim().min(3),
  age: z.coerce.number().int().min(1).max(120),
  coach: z.string().trim().regex(/^S\d+$/i, "Coach must be in S1 format"),
  seatNumber: z.string().trim().min(1),
});

module.exports = { bookingSchema };
