import { useState } from 'react'
import '../App.css'
import './ChatPage.css'

function ChatPage({ onBack }) {
  const [chats, setChats] = useState([
    { id: 1, name: 'Friends', lastMessage: 'Hey whats up?', unread: 2 },
    { id: 2, name: 'Gaming Squad', lastMessage: 'Want to play?', unread: 1 },
    { id: 3, name: 'General', lastMessage: 'See you tomorrow', unread: 0 }
  ])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Alex', text: 'Hey! How are you?', time: '10:30' },
    { id: 2, sender: 'You', text: 'Good! You?', time: '10:31' }
  ])
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setNewMessage('')
    }
  }

  return (
    <div className="chat-page">
      <button className="btn btn-back" onClick={onBack}>← Back</button>
      
      {!selectedChat ? (
        <>
          <div className="header">
            <h2>💬 Chats</h2>
          </div>
          <div className="container">
            <div className="item-list">
              {chats.map(chat => (
                <div key={chat.id} className="chat-item" onClick={() => setSelectedChat(chat)}>
                  <div className="chat-info">
                    <h3>{chat.name}</h3>
                    <p>{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && <span className="badge">{chat.unread}</span>}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="chat-header">
            <button className="btn-back" onClick={() => setSelectedChat(null)}>←</button>
            <h2>{selectedChat.name}</h2>
          </div>
          
          <div className="messages-container">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.sender === 'You' ? 'own' : 'other'}`}>
                <strong>{msg.sender}</strong>
                <p>{msg.text}</p>
                <small>{msg.time}</small>
              </div>
            ))}
          </div>
          
          <div className="message-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </>
      )}
    </div>
  )
}

export default ChatPage
