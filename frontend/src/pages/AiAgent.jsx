import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { sendMessage } from '../api/agent';
import './AiAgent.css';

export default function AiAgent() {
  const [messages, setMessages] = useState([
    { role: 'agent', text: "Hi! I'm your AI agent. Ask me anything or say hello." },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  }, [messages]);

  async function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setLoading(true);

    try {
      const reply = await sendMessage(text);
      setMessages((prev) => [...prev, { role: 'agent', text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'agent', text: 'Sorry, I could not get a reply. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-agent-page">
      <header className="ai-agent-header">
        <Link to="/" className="ai-agent-back">
          ← Home
        </Link>
        <h1>AI Agent</h1>
      </header>

      <div className="ai-agent-chat">
        <div className="ai-agent-messages" ref={listRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`ai-agent-msg ai-agent-msg--${msg.role}`}>
              <span className="ai-agent-msg-label">
                {msg.role === 'user' ? 'You' : 'Agent'}
              </span>
              <p className="ai-agent-msg-text">{msg.text}</p>
            </div>
          ))}
          {loading && (
            <div className="ai-agent-msg ai-agent-msg--agent">
              <span className="ai-agent-msg-label">Agent</span>
              <p className="ai-agent-msg-text ai-agent-typing">...</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="ai-agent-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={loading}
            autoComplete="off"
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
