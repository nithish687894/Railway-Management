const STATION_INDEX = {
  chennai: 1,
  bangalore: 2,
  hyderabad: 3,
  mumbai: 4,
  delhi: 5,
  kolkata: 6,
};

function calculateFare(source, destination, coach) {
  const sourceKey = source.trim().toLowerCase();
  const destinationKey = destination.trim().toLowerCase();

  const sourceIndex = STATION_INDEX[sourceKey] || 1;
  const destinationIndex = STATION_INDEX[destinationKey] || 3;
  const distanceUnits = Math.max(Math.abs(destinationIndex - sourceIndex), 1);

  const baseFare = 120;
  const distanceFare = distanceUnits * 140;

  const coachNumber = Number(String(coach).replace(/[^0-9]/g, "")) || 1;
  const coachMultiplier = coachNumber >= 3 ? 1.25 : coachNumber === 2 ? 1.15 : 1;

  return Number(((baseFare + distanceFare) * coachMultiplier).toFixed(2));
}

module.exports = { calculateFare };
