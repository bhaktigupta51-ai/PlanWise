import { useEffect, useState } from 'react'
import { getItems, getFocus, completeItem, deleteItem, logout } from '../api/client'
import QuickAddBar from '../components/QuickAddBar'
import TodaysFocus from '../components/TodaysFocus'
import ItemList from '../components/ItemList'

function Dashboard({ onLogout }) {
  const [items, setItems] = useState([])
  const [focusData, setFocusData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [focusLoading, setFocusLoading] = useState(false)

  useEffect(() => {
    loadAll()
  }, [])

  async function loadAll() {
    setLoading(true)
    try {
      const [itemsData, focus] = await Promise.all([getItems(), getFocus()])
      setItems(itemsData)
      setFocusData(focus)
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  async function refreshFocus() {
    setFocusLoading(true)
    try {
      const focus = await getFocus()
      setFocusData(focus)
    } catch (err) {
      console.error('Failed to refresh focus:', err)
    } finally {
      setFocusLoading(false)
    }
  }

  function handleItemAdded(newItem) {
    setItems((prev) => [newItem, ...prev])
    refreshFocus()
  }

  async function handleComplete(id) {
    try {
      await completeItem(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
      refreshFocus()
    } catch (err) {
      console.error('Failed to complete item:', err)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteItem(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
      refreshFocus()
    } catch (err) {
      console.error('Failed to delete item:', err)
    }
  }

  async function handleLogout() {
    try {
      await logout()
    } catch (err) {
      console.error('Logout failed:', err)
    }
    onLogout()
  }

  const itemsById = {}
  for (const item of items) itemsById[item.id] = item

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.topBar}>
          <h1 style={styles.logo}>PlanWise</h1>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>

        <QuickAddBar onItemAdded={handleItemAdded} />

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <TodaysFocus
              focusData={focusData}
              itemsById={itemsById}
              loading={focusLoading}
              onRefresh={refreshFocus}
            />
            <ItemList items={items} onComplete={handleComplete} onDelete={handleDelete} />
          </>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#F2F5FB', fontFamily: 'sans-serif', padding: '2rem 1rem' },
  container: { maxWidth: '900px', margin: '0 auto' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  logo: { color: '#1E2761', margin: 0 },
  logoutBtn: {
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    border: '1px solid #1E2761',
    background: '#fff',
    color: '#1E2761',
    cursor: 'pointer',
  },
}

export default Dashboard