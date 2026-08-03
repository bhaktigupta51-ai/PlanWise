import { useEffect, useState } from 'react'
import { getSession } from './api/client'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'

function App() {
  const [loggedIn, setLoggedIn] = useState(null)

  useEffect(() => {
    getSession()
      .then((data) => setLoggedIn(data.loggedIn))
      .catch(() => setLoggedIn(false))
  }, [])

  if (loggedIn === null) {
    return <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>Loading...</div>
  }

  if (!loggedIn) {
    return <LoginPage onLoginSuccess={() => setLoggedIn(true)} />
  }

  return <Dashboard onLogout={() => setLoggedIn(false)} />
}

export default App