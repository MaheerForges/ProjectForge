
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Connecting to backend...')
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend request failed')
        }
        return response.text()
      })
      .then((data) => setMessage(data))
      .catch(() => {
        setError(true)
        setMessage('Could not connect to backend.')
      })
  }, [])

  return (
    <main>
      <h1>PROJECT FORGE</h1>
      <p>Frontend + Backend Connection Test</p>

      <h2>{message}</h2>

      <p>{error ? 'Connection failed' : 'Connection status: Check above'}</p>
    </main>
  )
}

export default App
