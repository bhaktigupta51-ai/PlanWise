function ErrorBanner({ message, onDismiss }) {
  if (!message) return null

  return (
    <div style={styles.banner}>
      <span>{message}</span>
      <button style={styles.closeBtn} onClick={onDismiss}>✕</button>
    </div>
  )
}

const styles = {
  banner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#FDECEA',
    border: '1px solid #F5B7B1',
    color: '#922B21',
    padding: '0.7rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#922B21',
    cursor: 'pointer',
    fontSize: '1rem',
    marginLeft: '1rem',
  },
}

export default ErrorBanner