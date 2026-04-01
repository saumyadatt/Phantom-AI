const GRID = [
  ["101", "102", "103"],
  ["104", "Hallway", "105"],
  ["106", "Stairs", "107"],
  ["108", "Exit", null],
]

function getRoomStyle(room) {
  if (!room) return { bg: 'transparent', border: 'transparent', badgeBg: '', badgeText: '' }

  if (room.fire) return {
    bg: 'var(--danger)',
    border: 'var(--danger-border)',
    badgeBg: '#a83530',
    badgeText: '#ffd5d1'
  }

  if (room.co > 300 || room.smoke > 60 || room.temp > 140) return {
    bg: 'var(--caution)',
    border: 'var(--caution-border)',
    badgeBg: '#c48a20',
    badgeText: '#2a1f08'
  }

  return {
    bg: 'var(--safe)',
    border: 'var(--safe-border)',
    badgeBg: '#3f7a28',
    badgeText: '#d4f0c4'
  }
}

export default function FloorMap({ buildingState }) {
  if (!buildingState) return null

  const { rooms, firefighter, teammates } = buildingState

  function getOccupants(roomId) {
    const out = []
    if (firefighter.room === roomId) {
      out.push({ symbol: '●', color: 'var(--blue)', name: 'You' })
    }
    for (const [name, t] of Object.entries(teammates)) {
      if (t.room === roomId) {
        out.push({
          symbol: '▲',
          color: t.status === 'distress' ? 'var(--danger-border)' : 'var(--orange)',
          name
        })
      }
    }
    return out
  }

  return (
    <div
      className="card"
      style={{
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        overflow: 'hidden',
        height: '100%',
        minHeight: 0
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <p className="section-title" style={{ marginBottom: 3 }}>Building Overview</p>
          <h2 style={{ fontSize: 20, fontWeight: 800 }}>Floor 1 Live Map</h2>
        </div>
        <div style={{
          fontSize: 12,
          color: 'var(--text-muted)',
          background: 'var(--panel-2)',
          padding: '7px 12px',
          borderRadius: 999,
          border: '1px solid var(--border-soft)'
        }}>
          Sensor Feed Active
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateRows: `repeat(${GRID.length}, minmax(0, 1fr))`,
          gap: 8,
          flex: 1,
          minHeight: 0,
          overflow: 'hidden'
        }}
      >
        {GRID.map((row, ri) => (
          <div
            key={ri}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 8,
              minHeight: 0
            }}
          >
            {row.map((roomId, ci) => {
              if (!roomId) return <div key={ci} />

              const room = rooms[roomId]
              const style = getRoomStyle(room)
              const occupants = getOccupants(roomId)
              const isSpecial = roomId === 'Hallway' || roomId === 'Stairs' || roomId === 'Exit'

              return (
                <div
                  key={ci}
                  style={{
                    background: style.bg,
                    border: `1.5px solid ${style.border}`,
                    borderRadius: 14,
                    padding: '8px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: 0,
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{roomId}</div>
                    {room?.fire && (
                      <div style={{
                        background: style.badgeBg,
                        color: style.badgeText,
                        padding: '2px 7px',
                        borderRadius: 999,
                        fontSize: 10,
                        fontWeight: 800
                      }}>FIRE</div>
                    )}
                    {!room?.fire && room && (room.co > 300 || room.smoke > 60 || room.temp > 140) && (
                      <div style={{
                        background: style.badgeBg,
                        color: style.badgeText,
                        padding: '2px 7px',
                        borderRadius: 999,
                        fontSize: 10,
                        fontWeight: 800
                      }}>CAUTION</div>
                    )}
                  </div>

                  {room && (
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.88)', lineHeight: 1.55, flexShrink: 0 }}>
                      <div>{room.temp}°C · {room.co} ppm CO · {room.smoke}% smoke</div>
                    </div>
                  )}

                  {occupants.length > 0 && (
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 5 }}>
                      {occupants.map((o, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: 11,
                            color: '#fff',
                            background: o.color,
                            padding: '3px 8px',
                            borderRadius: 999,
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                            animation: o.color === 'var(--danger-border)' ? 'pulseSoft 1.3s infinite' : 'none'
                          }}
                        >
                          {o.symbol} {o.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: 14,
        flexWrap: 'wrap',
        fontSize: 12,
        color: 'var(--text-soft)',
        paddingTop: 8,
        borderTop: '1px solid var(--border)',
        flexShrink: 0
      }}>
        <span>🔵 You</span>
        <span>🟢 Safe</span>
        <span>🟡 Caution</span>
        <span>🔴 Fire / Critical</span>
        <span>🟠 Active Teammate</span>
      </div>
    </div>
  )
}