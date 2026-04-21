class Train {
  constructor(trainName, source, destination) {
    this.trainName = trainName;
    this.source = source;
    this.destination = destination;
  }
}

class Passenger {
  constructor(name, passengerID, age) {
    this.name = name;
    this.passengerID = passengerID;
    this.age = age;
  }
}

class Ticket extends Train {
  constructor({
    trainName,
    source,
    destination,
    passengerName,
    passengerID,
    age,
    ticketNumber,
    seatNumber,
    coach,
    fare,
  }) {
    super(trainName, source, destination);
    this.passenger = new Passenger(passengerName, passengerID, age);
    this.ticketNumber = ticketNumber;
    this.seatNumber = seatNumber;
    this.coach = coach;
    this.fare = fare;
  }
}

module.exports = { Train, Passenger, Ticket };
