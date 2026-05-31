import { useState } from 'react'
import '../App.css'
import './NeighborhoodPage.css'

function NeighborhoodPage({ onBack }) {
  const [neighbors] = useState([
    { id: 1, name: 'John', location: '3 blocks away', status: '🟢 Online' },
    { id: 2, name: 'Sarah', location: '5 blocks away', status: '🟢 Online' },
    { id: 3, name: 'Mike', location: '2 blocks away', status: '⚪ Idle' },
    { id: 4, name: 'Emma', location: '1 block away', status: '🔴 Offline' }
  ])
  const [posts] = useState([
    { id: 1, author: 'John', text: 'Anyone want to grab coffee later?', likes: 3 },
    { id: 2, author: 'Sarah', text: 'Lost my cat, please help!', likes: 12 },
    { id: 3, author: 'Mike', text: 'New coffee shop opened nearby!', likes: 7 }
  ])

  return (
    <div className="neighborhood-page">
      <button className="btn btn-back" onClick={onBack}>← Back</button>
      
      <div className="header">
        <h2>🏘️ Neighborhood</h2>
      </div>
      
      <div className="container">
        <div className="section">
          <h3>👥 Nearby People</h3>
          <div className="neighbors-list">
            {neighbors.map(neighbor => (
              <div key={neighbor.id} className="neighbor-card">
                <div className="neighbor-info">
                  <h4>{neighbor.name}</h4>
                  <p className="location">{neighbor.location}</p>
                  <p className="status">{neighbor.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <h3>📢 Community Posts</h3>
          <div className="posts-list">
            {posts.map(post => (
              <div key={post.id} className="post">
                <strong>{post.author}</strong>
                <p>{post.text}</p>
                <div className="post-footer">
                  <span>❤️ {post.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NeighborhoodPage
