export function tickSimulation(prev) {
  // Deep clone
  const state = JSON.parse(JSON.stringify(prev))
  const rooms = state.rooms

  // Fire spreads to adjacent rooms
  const SPREAD = {
    "104": ["105", "Hallway"],
    "105": ["103", "104"],
    "103": ["102"],
  }

  for (const [src, neighbors] of Object.entries(SPREAD)) {
    if (rooms[src]?.fire) {
      for (const n of neighbors) {
        if (rooms[n]) {
          rooms[n].temp  = Math.min(rooms[n].temp  + 15, 500)
          rooms[n].co    = Math.min(rooms[n].co    + 40, 1200)
          rooms[n].smoke = Math.min(rooms[n].smoke + 5,  100)
          if (rooms[n].co > 700) rooms[n].fire = true
        }
      }
    }
  }

  // All rooms gradually worsen a little
  for (const r of Object.values(rooms)) {
    r.co    = Math.min(r.co    + Math.floor(Math.random() * 8), 1200)
    r.smoke = Math.min(r.smoke + Math.floor(Math.random() * 3), 100)
    r.temp  = Math.min(r.temp  + Math.floor(Math.random() * 5), 500)
  }

  // Teammate oxygen drops
  for (const t of Object.values(state.teammates)) {
    t.oxygen = Math.max(0, t.oxygen - (t.status === 'distress' ? 2 : 0.5))
    if (t.oxygen < 10) t.status = 'distress'
  }

  return state
}