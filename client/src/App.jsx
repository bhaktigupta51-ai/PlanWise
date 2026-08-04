import { useEffect, useState } from 'react'
import { getSession } from './api/client'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import Footer from './components/Footer'

function App() {
  const [loggedIn, setLoggedIn] = useState(null)

  useEffect(() => {
    getSession()
      .then((data) => setLoggedIn(data.loggedIn))
      .catch(() => setLoggedIn(false))
  }, [])

  let content
  if (loggedIn === null) {
    content = <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>Loading...</div>
  } else if (!loggedIn) {
    content = <LoginPage onLoginSuccess={() => setLoggedIn(true)} />
  } else {
    content = <Dashboard onLogout={() => setLoggedIn(false)} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ flex: 1 }}>{content}</div>
      <Footer />
    </div>
  )
}

export default App