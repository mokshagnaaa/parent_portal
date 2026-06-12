import { useState } from 'react';
import { teachers, textSymbols } from '../../data/dashboardData';

export default function Communication() {
  const [chatData, setChatData] = useState(teachers);
  const [selected, setSelected] = useState(teachers[0].name);
  const [typedMessage, setTypedMessage] = useState('');

  const activeTeacher = chatData.find((teacher) => teacher.name === selected) ?? chatData[0];

  const handleSendMessage = () => {
    if (!typedMessage.trim()) return;
    
    setChatData((prev) =>
      prev.map((teacher) => {
        if (teacher.name === selected) {
          return {
            ...teacher,
            unread: undefined, // Clear unread on interaction
            messages: [
              ...teacher.messages,
              { from: 'parent', text: typedMessage.trim(), time: 'Just now' },
            ],
          };
        }
        return teacher;
      })
    );
    setTypedMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <section className="page-card">
      <div className="page-title">
        <h1>Teacher Communication</h1>
        <p>Connect with subject teachers and review recent conversations.</p>
      </div>
      <div className="communication-page-grid">
        <aside className="teacher-directory">
          {chatData.map((teacher) => (
            <button
              className={teacher.name === selected ? 'active' : ''}
              type="button"
              onClick={() => {
                setSelected(teacher.name);
                // Clear unread badge for the newly selected teacher
                setChatData(prev => prev.map(t => t.name === teacher.name ? { ...t, unread: undefined } : t));
              }}
              key={teacher.name}
            >
              <img src={teacher.image} alt={teacher.name} />
              <span>
                <strong>{teacher.name}</strong>
                <small>{teacher.subject}</small>
              </span>
              {teacher.unread && <em>{teacher.unread}</em>}
            </button>
          ))}
        </aside>
        <section className="chat-window">
          <div className="conversation-head large">
            <img src={activeTeacher.image} alt={activeTeacher.name} />
            <div>
              <strong>{activeTeacher.name}</strong>
              <small>{activeTeacher.subject}</small>
            </div>
            <button type="button" aria-label="Conversation options">...</button>
          </div>
          <div className="chat-stream">
            {activeTeacher.messages.map((message, i) => (
              <p
                className={`bubble ${message.from === 'parent' ? 'outgoing' : 'incoming'}`}
                key={`${message.text}-${message.time}-${i}`}
              >
                {message.text}
                <small>{message.time}</small>
              </p>
            ))}
          </div>
          <div className="chat-compose">
            <input
              type="text"
              placeholder="Type a message..."
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button type="button" onClick={handleSendMessage}>
              Send {textSymbols.arrow}
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
