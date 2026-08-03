function TodaysFocus({ focusData, itemsById, loading, onRefresh }) {
  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h2 style={styles.title}>★ Today's Focus</h2>
        <button style={styles.refreshBtn} onClick={onRefresh} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Focus'}
        </button>
      </div>
      {!focusData || focusData.empty ? (
        <p style={styles.empty}>Add your first task, note, or link above to see your focus.</p>
      ) : (
        <ol style={styles.list}>
          {focusData.focus.map((f) => {
            const item = itemsById[f.itemId]
            if (!item) return null
            return (
              <li key={f.itemId} style={styles.listItem}>
                <strong>{item.raw_text}</strong>
                <div style={styles.reason}>{f.reason}</div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

const styles = {
  panel: {
    background: '#EEF2FB',
    border: '1px solid #CADCFC',
    borderRadius: '10px',
    padding: '1.2rem 1.5rem',
    marginBottom: '1.5rem',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { margin: 0, color: '#1E2761', fontSize: '1.2rem' },
  refreshBtn: {
    padding: '0.4rem 0.9rem',
    borderRadius: '6px',
    border: '1px solid #1E2761',
    background: '#fff',
    color: '#1E2761',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  empty: { color: '#6B7280', margin: '0.8rem 0 0 0' },
  list: { margin: '0.8rem 0 0 0', paddingLeft: '1.2rem' },
  listItem: { marginBottom: '0.7rem' },
  reason: { color: '#6B7280', fontSize: '0.85rem' },
}

export default TodaysFocus