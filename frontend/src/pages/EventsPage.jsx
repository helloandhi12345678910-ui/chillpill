import { useState } from 'react'
import '../App.css'
import './EventsPage.css'

function EventsPage({ onBack }) {
  const [events] = useState([
    { id: 1, name: 'Coffee Meetup', time: 'Today 3PM', location: 'Main St', attending: 8 },
    { id: 2, name: 'Basketball Game', time: 'Tomorrow 6PM', location: 'Park', attending: 12 },
    { id: 3, name: 'Movie Night', time: 'Friday 7PM', location: 'Downtown', attending: 5 },
    { id: 4, name: 'Picnic', time: 'Saturday 11AM', location: 'Beach', attending: 20 }
  ])
  const [attending, setAttending] = useState([])

  const toggleAttending = (id) => {
    if (attending.includes(id)) {
      setAttending(attending.filter(e => e !== id))
    } else {
      setAttending([...attending, id])
    }
  }

  return (
    <div className="events-page">
      <button className="btn btn-back" onClick={onBack}>← Back</button>
      
      <div className="header">
        <h2>🎉 Events</h2>
      </div>
      
      <div className="container">
        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-info">
                <h3>{event.name}</h3>
                <p className="time">⏰ {event.time}</p>
                <p className="location">📍 {event.location}</p>
                <p className="attending">👥 {event.attending} attending</p>
              </div>
              <button
                className={`btn-attend ${attending.includes(event.id) ? 'attending' : ''}`}
                onClick={() => toggleAttending(event.id)}
              >
                {attending.includes(event.id) ? '✓ Going' : 'Attend'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EventsPage
