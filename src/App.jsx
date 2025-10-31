import { useState } from 'react'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import './App.css'

function App() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleCall = async () => {
    // Reset messages
    setMessage('')
    setError('')

    // Validate phone number
    if (!phoneNumber) {
      setError('Please enter a valid phone number')
      return
    }

    setLoading(true)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/call`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setMessage('Call initiated successfully! You should receive a call shortly.')
        setPhoneNumber('') // Clear the input
      } else {
        setError(data.error || 'Failed to initiate call')
      }
    } catch (err) {
      setError('Network error. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <div className="logo-container">
          <img src="/scrift-logo.png" alt="Scrift Logo" className="logo" />
        </div>
        <div className="card">
          <h1>Free AI Voice Receptionist Demo!</h1>
          <p className="subtitle">Enter your phone number to receive a call from our AI voice receptionist.</p>
          
          <div className="form">
            <div className="input-group">
              <label htmlFor="phone">Phone Number</label>
              <PhoneInput
                international
                defaultCountry="US"
                value={phoneNumber}
                onChange={setPhoneNumber}
                placeholder="Enter phone number"
                className="phone-input"
              />
            </div>

            <button 
              onClick={handleCall} 
              disabled={loading || !phoneNumber}
              className="call-button"
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Calling...
                </>
              ) : (
                <>
                  📞 Call Me
                </>
              )}
            </button>

            {message && (
              <div className="message success">
                ✓ {message}
              </div>
            )}

            {error && (
              <div className="message error">
                ✗ {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
