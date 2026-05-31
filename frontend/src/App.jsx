import { useState, useEffect } from 'react'
import './App.css'
import ChatPage from './pages/ChatPage'
import NeighborhoodPage from './pages/NeighborhoodPage'
import EventsPage from './pages/EventsPage'
import GamesPage from './pages/GamesPage'
import HomePage from './pages/HomePage'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [backendUrl] = useState(import.meta.env.VITE_API_URL || 'http://localhost:5000')

  useEffect(() => {
    fetch(`${backendUrl}/health`)
      .then(res => res.json())
      .catch(err => console.log('Backend unavailable'))
  }, [])

  const renderPage = () => {
    switch(currentPage) {
      case 'chat':
        return <ChatPage onBack={() => setCurrentPage('home')} />
      case 'neighborhood':
        return <NeighborhoodPage onBack={() => setCurrentPage('home')} />
      case 'events':
        return <EventsPage onBack={() => setCurrentPage('home')} />
      case 'games':
        return <GamesPage onBack={() => setCurrentPage('home')} />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="App">
      {renderPage()}
    </div>
  )
}

export default App
