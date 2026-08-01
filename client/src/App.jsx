import { useEffect, useState } from 'react'
   import './App.css'

   function App() {
     const [health, setHealth] = useState(null)

     useEffect(() => {
       fetch('/api/health')
         .then((res) => res.json())
         .then((data) => setHealth(data))
         .catch((err) => setHealth({ status: 'error', message: err.message }))
     }, [])

     return (
       <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
         <h1>PlanWise</h1>
         <p>Backend connection check:</p>
         <pre>{health ? JSON.stringify(health, null, 2) : 'Loading...'}</pre>
       </div>
     )
   }

   export default App