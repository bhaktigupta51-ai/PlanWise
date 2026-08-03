const TYPE_LABELS = { task: 'Tasks', note: 'Notes', link: 'Links' }
function formatDeadline(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function ItemList({ items, onComplete, onDelete }) {
  if (items.length === 0) {
    return <p style={styles.empty}>No items yet. Add your first task, note, or link above.</p>
  }

  const grouped = { task: [], note: [], link: [] }
  for (const item of items) {
    if (grouped[item.type]) grouped[item.type].push(item)
  }

  return (
    <div style={styles.columns}>
      {Object.entries(grouped).map(([type, groupItems]) => {
        if (groupItems.length === 0) return null
        return (
          <div key={type} style={styles.column}>
            <h3 style={styles.columnTitle}>{TYPE_LABELS[type]}</h3>
            {groupItems.map((item) => (
              <div key={item.id} style={styles.itemRow}>
                <div>
                  <div>{item.raw_text}</div>
                  {item.deadline && <div style={styles.deadline}>Due {formatDeadline(item.deadline)}</div>}
                </div>
                <div style={styles.actions}>
                  <button style={styles.iconBtn} onClick={() => onComplete(item.id)} title="Mark complete">✓</button>
                  <button style={styles.iconBtn} onClick={() => onDelete(item.id)} title="Delete">🗑</button>
                </div>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

const styles = {
  empty: { color: '#6B7280', textAlign: 'center', marginTop: '2rem' },
  columns: { display: 'flex', gap: '1.5rem', flexWrap: 'wrap' },
  column: { flex: '1', minWidth: '220px' },
  columnTitle: { color: '#1E2761', fontSize: '1rem', borderBottom: '2px solid #CADCFC', paddingBottom: '0.4rem' },
  itemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fff',
    padding: '0.7rem',
    borderRadius: '6px',
    marginBottom: '0.5rem',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  deadline: { color: '#c0392b', fontSize: '0.8rem', marginTop: '0.2rem' },
  actions: { display: 'flex', gap: '0.4rem' },
  iconBtn: {
    border: '1px solid #ddd',
    background: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    padding: '0.3rem 0.5rem',
  },
}

export default ItemList