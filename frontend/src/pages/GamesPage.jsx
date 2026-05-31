import { useState } from 'react'
import '../App.css'
import './GamesPage.css'

function GamesPage({ onBack }) {
  const [games] = useState([
    { id: 1, name: '🎮 Quick Trivia', players: 24, status: 'Playing' },
    { id: 2, name: '🎯 2048', players: 15, status: 'Playing' },
    { id: 3, name: '🎲 Dice Roller', players: 8, status: 'Waiting' },
    { id: 4, name: '🃏 Card Battle', players: 32, status: 'Playing' }
  ])
  const [playingGame, setPlayingGame] = useState(null)
  const [score, setScore] = useState(0)

  return (
    <div className="games-page">
      <button className="btn btn-back" onClick={onBack}>← Back</button>
      
      {!playingGame ? (
        <>
          <div className="header">
            <h2>🎮 Games</h2>
          </div>
          
          <div className="container">
            <div className="games-list">
              {games.map(game => (
                <div key={game.id} className="game-card" onClick={() => setPlayingGame(game)}>
                  <div className="game-info">
                    <h3>{game.name}</h3>
                    <p>👥 {game.players} playing • {game.status}</p>
                  </div>
                  <button className="btn-play">Play →</button>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="game-header">
            <button className="btn-back" onClick={() => setPlayingGame(null)}>←</button>
            <h2>{playingGame.name}</h2>
            <span className="score-display">{score}</span>
          </div>
          
          <div className="game-container">
            <div className="game-area">
              <h3>Quick Trivia Game</h3>
              <p className="question">What is the capital of France?</p>
              <div className="options">
                <button className="option">Berlin</button>
                <button className="option" onClick={() => setScore(score + 10)}>Paris</button>
                <button className="option">London</button>
                <button className="option">Rome</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default GamesPage
