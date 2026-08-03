import { useState } from 'react'
import { createItem } from '../api/client'

function QuickAddBar({ onItemAdded }) {
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim() || submitting) return
    setSubmitting(true)
    setError('')
    try {
      const newItem = await createItem(text.trim())
      onItemAdded(newItem)
      setText('')
    } catch (err) {
      setError(err.message || 'Failed to add item')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        style={styles.input}
        type="text"
        placeholder="Type a task, note, or link and hit Enter..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={submitting}
      />
      <button style={styles.button} type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add'}
      </button>
      {error && <p style={styles.error}>{error}</p>}
    </form>
  )
}

const styles = {
  form: {
    display: 'flex',
    gap: '0.5rem',
    padding: '1rem',
    background: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    marginBottom: '1.5rem',
  },
  input: {
    flex: 1,
    padding: '0.7rem',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '1rem',
  },
  button: {
    padding: '0.7rem 1.4rem',
    borderRadius: '6px',
    border: 'none',
    background: '#1E2761',
    color: '#fff',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  error: { color: '#c0392b', fontSize: '0.85rem', margin: 0, alignSelf: 'center' },
}

export default QuickAddBar