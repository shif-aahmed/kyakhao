import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ReservationHeroBanner from '../components/ReservationHeroBanner/ReservationHeroBanner'
import FilterBar from '../components/FilterBar/FilterBar'
import AllReservation from '../components/AllReservation/AllReservation'
import ReservationCTA from '../components/ReservationCTA/ReservationCTA'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import { getReservationDetails } from '../api'

function Reservation() {
  const location = useLocation()
  const [showTasteSurvey, setShowTasteSurvey] = useState(false)
  const [activeFilters, setActiveFilters] = useState({})
  const [sortBy, setSortBy] = useState('Top Rated')
  const [reservationId, setReservationId] = useState('')
  const [trackerResult, setTrackerResult] = useState(null)
  const [trackerLoading, setTrackerLoading] = useState(false)
  const [trackerError, setTrackerError] = useState('')
  
  console.log('Reservation page loaded')

  // Show taste survey modal if requested via navigation state
  useEffect(() => {
    if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
      // clear state so it doesn't persist on refresh
      window.history.replaceState({}, document.title)
    }
  }, [location.state])
  
  return (
    <div>
      <ReservationHeroBanner />
      <FilterBar 
        onFiltersChange={setActiveFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <AllReservation filters={activeFilters} sortBy={sortBy} />
      <ReservationCTA />
      <section
        style={{
          margin: '3rem auto 4rem',
          padding: '2rem',
          maxWidth: '960px',
          background: '#FFF',
          borderRadius: '20px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)'
        }}
      >
        <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>Track Your Reservation</h3>
        <p style={{ margin: '0.4rem 0 1.5rem', color: '#4b5563' }}>
          Enter the reservation ID you received, and we’ll show the latest status from the kitchen.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Reservation ID (UUID)"
            value={reservationId}
            onChange={(e) => setReservationId(e.target.value)}
            style={{
              flex: 1,
              minWidth: '240px',
              padding: '0.8rem 1rem',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '1rem'
            }}
          />
          <button
            onClick={async () => {
              if (!reservationId.trim()) {
                setTrackerError('Please provide a reservation ID.')
                setTrackerResult(null)
                return
              }
              try {
                setTrackerLoading(true)
                setTrackerError('')
                const data = await getReservationDetails(reservationId.trim())
                setTrackerResult(data)
              } catch (err) {
                setTrackerError(err.message || 'Unable to find that reservation.')
                setTrackerResult(null)
              } finally {
                setTrackerLoading(false)
              }
            }}
            disabled={trackerLoading}
            style={{
              background: '#111827',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '0 1.5rem',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: trackerLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {trackerLoading ? 'Checking…' : 'Track Reservation'}
          </button>
        </div>
        {trackerError && (
          <p style={{ color: '#dc2626', marginTop: '1rem' }}>{trackerError}</p>
        )}
        {trackerResult && (
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1rem',
              borderRadius: '10px',
              border: '1px solid #d1d5db',
              background: '#f8fafc',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            <pre
              style={{
                margin: 0,
                fontSize: '0.95rem',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}
            >
              {typeof trackerResult === 'string'
                ? trackerResult
                : JSON.stringify(trackerResult, null, 2)}
            </pre>
          </div>
        )}
      </section>
      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={() => setShowTasteSurvey(false)}
        onStartSurvey={() => setShowTasteSurvey(false)}
      />
    </div>
  )
}

export default Reservation
