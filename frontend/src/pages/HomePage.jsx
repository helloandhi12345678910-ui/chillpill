import './HomePage.css'

function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      <div className="header">
        <h1>🔥 Chillpill</h1>
        <p>Connect. Chat. Chill.</p>
      </div>
      
      <div className="container">
        <div className="button-grid">
          <button className="btn btn-chat" onClick={() => onNavigate('chat')}>
            <span>💬</span>
            <span>Chat</span>
          </button>
          
          <button className="btn btn-neighborhood" onClick={() => onNavigate('neighborhood')}>
            <span>🏘️</span>
            <span>Neighborhood</span>
          </button>
          
          <button className="btn btn-events" onClick={() => onNavigate('events')}>
            <span>🎉</span>
            <span>Events</span>
          </button>
          
          <button className="btn btn-games" onClick={() => onNavigate('games')}>
            <span>🎮</span>
            <span>Games</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default HomePage
