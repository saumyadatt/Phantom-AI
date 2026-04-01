function StatRow({ label, value, valueColor }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      fontSize: 13
    }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ color: valueColor || 'var(--text)', fontWeight: 700 }}>{value}</span>
    </div>
  )
}

export default function TacticalPanel({ buildingState }) {
  if (!buildingState) return null

  const { firefighter, teammates, rooms } = buildingState

  const criticalRooms = Object.entries(rooms)
    .filter(([, r]) => r.fire || r.co > 400)
    .map(([id, r]) => ({ id, ...r }))

  return (
    <div
      className="card"
      style={{
        padding: '14px 16px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        height: '100%',
        minHeight: 0
      }}
    >
      <div>
        <p className="section-title" style={{ marginBottom: 4 }}>Tactical Status</p>
        <h2 style={{ fontSize: 20, fontWeight: 800 }}>Incident Summary</h2>
      </div>

      {/* Unit Position */}
      <div>
        <div className="section-title" style={{ marginBottom: 8 }}>Unit Position</div>
        <div style={{
          background: 'var(--panel-2)',
          borderRadius: 14,
          padding: 14,
          border: '1px solid var(--border)'
        }}>
          <StatRow label="Unit" value={firefighter.name} />
          <StatRow label="Room" value={`Room ${firefighter.room}`} valueColor="var(--blue)" />
          <StatRow label="Floor" value={firefighter.floor} />
        </div>
      </div>

      {/* Teammates */}
      <div>
        <div className="section-title" style={{ marginBottom: 8 }}>Teammates</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Object.entries(teammates).map(([name, t]) => {
            const isDistress = t.status === 'distress'
            const o2Color =
              t.oxygen < 20 ? 'var(--danger-border)' :
              t.oxygen < 40 ? 'var(--caution-border)' :
              'var(--safe-border)'

            return (
              <div key={name} style={{
                background: isDistress ? '#3d1c1c' : 'var(--panel-2)',
                border: `1px solid ${isDistress ? 'var(--danger-border)' : 'var(--border)'}`,
                borderRadius: 14,
                padding: 14
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: isDistress ? '#ffb3ae' : '#fff' }}>
                    {name}
                  </span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: '#fff',
                    background: isDistress ? '#9b3330' : '#8a4c1c',
                    padding: '4px 10px',
                    borderRadius: 999,
                    animation: isDistress ? 'pulseSoft 1.2s infinite' : 'none'
                  }}>
                    {isDistress ? 'DISTRESS' : 'ACTIVE'}
                  </span>
                </div>
                <StatRow label="Room" value={`Room ${t.room}`} />
                <StatRow label="Oxygen" value={`${t.oxygen.toFixed(1)}%`} valueColor={o2Color} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Critical Zones */}
      <div>
        <div className="section-title" style={{ marginBottom: 8 }}>Critical Zones</div>
        {criticalRooms.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No critical zones detected</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {criticalRooms.map(r => (
              <div key={r.id} style={{
                background: '#3d1c1c',
                border: '1px solid #a03c38',
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#ffd5d1' }}>
                  Room {r.id} {r.fire ? '🔥' : ''}
                </span>
                <span style={{ fontSize: 11, color: '#ffb3ae' }}>
                  {r.temp}°C · {r.co} ppm
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}