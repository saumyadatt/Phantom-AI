export default function VoiceConsole() {
  return (
    <div
      className="card"
      style={{
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        height: '100%'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 160, flexShrink: 0 }}>
        <div style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: 'var(--green-dot)',
          animation: 'pulseSoft 1.6s infinite'
        }} />
        <span style={{ color: 'var(--text)', fontSize: 14, fontWeight: 800 }}>Voice Ready</span>
      </div>

      <div style={{
        flex: 1,
        background: 'var(--panel-2)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '12px 16px',
        fontSize: 13,
        color: 'var(--text-muted)'
      }}>
        Awaiting voice command...
      </div>

      <div style={{
        fontSize: 12,
        color: 'var(--text-muted)',
        textAlign: 'right',
        lineHeight: 2,
        flexShrink: 0
      }}>
        <div>"Where am I?" · "Locate Martinez"</div>
        <div>"Is room 105 safe?" · "Nearest exit?"</div>
      </div>
    </div>
  )
}