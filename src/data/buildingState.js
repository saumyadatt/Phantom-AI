export function generateBuildingState() {
  const rooms = {
    "101": { temp: 42,  co: 40,  fire: false, smoke: 10 },
    "102": { temp: 55,  co: 120, fire: false, smoke: 35 },
    "103": { temp: 80,  co: 210, fire: false, smoke: 60 },
    "104": { temp: 320, co: 860, fire: true,  smoke: 95 },
    "105": { temp: 160, co: 420, fire: false, smoke: 75 },
    "106": { temp: 60,  co: 140, fire: false, smoke: 30 },
    "107": { temp: 48,  co: 60,  fire: false, smoke: 20 },
    "108": { temp: 70,  co: 300, fire: false, smoke: 55 },
    "Hallway": { temp: 50, co: 90, fire: false, smoke: 25 },
    "Stairs":  { temp: 45, co: 70, fire: false, smoke: 15 },
    "Exit":    { temp: 30, co: 20, fire: false, smoke: 5  },
  }

  return {
    firefighter: {
      name: "Unit A1",
      room: "106",
      floor: 1,
      orientation: "north"
    },
    teammates: {
      Martinez: { room: "108", floor: 1, oxygen: 18, status: "distress" },
      Lee:      { room: "102", floor: 1, oxygen: 72, status: "active"   },
    },
    rooms
  }
}