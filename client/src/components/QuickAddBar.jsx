import { useState } from 'react'
import { createItem } from '../api/client'

function QuickAddBar({ onItemAdded, onError }) {
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim() || submitting) return
    setSubmitting(true)
    try {
      const newItem = await createItem(text.trim())
      onItemAdded(newItem)
      setText('')
    } catch (err) {
      onError(err.message || 'Failed to add item')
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
    </form>
  )
}

const styles = {
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    padding: '1rem',
    background: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    marginBottom: '1.5rem',
  },
  input: {
    flex: '1 1 200px',
    padding: '0.7rem',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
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
}

export default QuickAddBar